import {
    pgTable,
    uuid,
    text,
    varchar,
    timestamp,
    integer,
    real,
    jsonb,
    pgEnum,
    index,
    uniqueIndex,
} from 'drizzle-orm/pg-core';
import { relations, sql } from 'drizzle-orm';

// ============================================================================
// ENUMS
// ============================================================================

/**
 * User roles for RBAC
 */
export const userRoleEnum = pgEnum('user_role', ['ADMIN', 'STAFF']);

/**
 * Available workspaces (fixed list)
 */
export const workspaceEnum = pgEnum('workspace', ['HOUSEKEEPING', 'LAUNDRY']);

/**
 * ERP validation status for cross-referencing with external systems
 */
export const erpValidationStatusEnum = pgEnum('erp_validation_status', [
    'PENDING',
    'VALIDATED',
    'CONFLICT',
]);

/**
 * Laundry cycle status
 */
export const laundryCycleStatusEnum = pgEnum('laundry_cycle_status', [
    'IN_PROGRESS',
    'COMPLETED',
]);

// ============================================================================
// USERS TABLE
// ============================================================================

// ============================================================================
// CATALOGS (Configuration Tables)
// ============================================================================

export const machines = pgTable('machines', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    model: text('model'),
    serialNumber: text('serial_number'),
    capacityKg: real('capacity_kg').notNull(),
    type: varchar('type', { length: 20 }).notNull(), // 'washer', 'dryer', 'iron'
    status: varchar('status', { length: 20 }).notNull().default('ACTIVE'), // 'ACTIVE', 'MAINTENANCE', 'RETIRED'

    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const laundryCycleTypes = pgTable('laundry_cycle_types', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    description: text('description'),
    defaultDurationMin: integer('default_duration_min').notNull(),
    temperatureLevel: varchar('temperature_level', { length: 20 }), // 'hot', 'warm', 'cold'

    isActive: varchar('is_active', { length: 5 }).notNull().default('true'), // boolean stored as text/varchar is common in legacy integration, keeping varchar for simplicity or boolean if preferred. Let's use boolean logic via helpers.

    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

// ============================================================================
// USERS TABLE
// ============================================================================

export const users = pgTable('users', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    role: userRoleEnum('role').notNull().default('STAFF'),

    // For STAFF: PIN-based quick login
    pinCode: varchar('pin_code', { length: 4 }),

    // For ADMIN: Email + Password login
    email: varchar('email', { length: 255 }),
    passwordHash: text('password_hash'),

    // STAFF can access multiple workspaces (stored as text array)
    workspaces: text('workspaces').array().default([]),

    createdAt: timestamp('created_at', { withTimezone: true })
        .notNull()
        .defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
        .notNull()
        .defaultNow(),
}, (table) => {
    return {
        emailIdx: uniqueIndex('email_idx').on(table.email),
        pinCodeIdx: index('pin_code_idx').on(table.pinCode),
    };
});

// ============================================================================
// ROOM CLEANING LOGS (Housekeeping Module)
// ============================================================================

export const roomCleaningLogs = pgTable('room_cleaning_logs', {
    id: uuid('id').primaryKey().defaultRandom(),
    staffId: uuid('staff_id')
        .notNull()
        .references(() => users.id, { onDelete: 'restrict' }),
    roomNumber: varchar('room_number', { length: 10 }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
        .notNull()
        .defaultNow(),

    // Linen tracking
    linenOutCount: integer('linen_out_count').notNull().default(0),
    towelsOutCount: integer('towels_out_count').notNull().default(0),

    // Optional observations
    observations: text('observations'),

    // ERP cross-validation status
    erpValidationStatus: erpValidationStatusEnum('erp_validation_status')
        .notNull()
        .default('PENDING'),

    // Timestamp when ERP validation occurred
    erpValidatedAt: timestamp('erp_validated_at', { withTimezone: true }),
}, (table) => {
    return {
        staffIdIdx: index('cleaning_staff_idx').on(table.staffId),
        roomNumberIdx: index('room_number_idx').on(table.roomNumber),
        createdAtIdx: index('cleaning_created_at_idx').on(table.createdAt),
        // Optimized index for ERP Sync processes
        erpSyncIdx: index('cleaning_erp_sync_idx').on(table.erpValidationStatus, table.createdAt),
    };
});

// ============================================================================
// LAUNDRY CYCLES LOGS (Laundry Module)
// ============================================================================

export const laundryCyclesLogs = pgTable('laundry_cycles_logs', {
    id: uuid('id').primaryKey().defaultRandom(),
    staffId: uuid('staff_id')
        .notNull()
        .references(() => users.id, { onDelete: 'restrict' }),
    createdAt: timestamp('created_at', { withTimezone: true })
        .notNull()
        .defaultNow(),

    // Relational Machine and Cycle Info (Dynamic now)
    machineId: uuid('machine_id') // Changed to UUID to reference machines table
        .notNull()
        .references(() => machines.id, { onDelete: 'restrict' }),

    cycleTypeId: uuid('cycle_type_id') // Changed to UUID to reference cycle_types table
        .notNull()
        .references(() => laundryCycleTypes.id, { onDelete: 'restrict' }),

    // Historical snapshot columns (in case machine/type name changes later, we keep record)
    snapshotMachineName: text('snapshot_machine_name'),
    snapshotCycleName: text('snapshot_cycle_name'),

    // Consumption tracking
    soapUsedMl: integer('soap_used_ml').notNull().default(0),
    loadWeightKg: real('load_weight_kg').notNull().default(0),

    // Flexible breakdown of items washed
    itemsWashed: jsonb('items_washed').$type<Record<string, number>>(),

    // Cycle Status
    status: laundryCycleStatusEnum('status').notNull().default('IN_PROGRESS'),

    // Phase Timestamps
    calcWashedAt: timestamp('calc_washed_at', { withTimezone: true }),
    calcFoldedAt: timestamp('calc_folded_at', { withTimezone: true }),
    calcIronedAt: timestamp('calc_ironed_at', { withTimezone: true }),
}, (table) => {
    return {
        laundryStaffIdx: index('laundry_staff_idx').on(table.staffId),
        laundryCreatedIdx: index('laundry_created_at_idx').on(table.createdAt),

        // CRITICAL BUSINESS RULE: Only one cycle IN_PROGRESS per staff member
        // This partial unique index enforces the rule at the database level.
        oneActiveCyclePerStaff: uniqueIndex('one_active_cycle_per_staff')
            .on(table.staffId)
            .where(sql`status = 'IN_PROGRESS'`),
    };
});

// ============================================================================
// LAUNDRY DAILY REPORTS
// ============================================================================

export const laundryDailyReports = pgTable('laundry_daily_reports', {
    id: uuid('id').primaryKey().defaultRandom(),
    staffId: uuid('staff_id')
        .notNull()
        .references(() => users.id, { onDelete: 'restrict' }),

    // We store the date as a date type to easily query "today's report"
    reportDate: timestamp('report_date', { mode: 'date', withTimezone: true }).notNull().defaultNow(),

    observations: text('observations'),

    createdAt: timestamp('created_at', { withTimezone: true })
        .notNull()
        .defaultNow(),
}, (table) => {
    return {
        reportDateIdx: index('report_date_idx').on(table.reportDate),
        staffIdIdx: index('daily_report_staff_idx').on(table.staffId),
    };
});

// ============================================================================
// RELATIONS
// ============================================================================

export const usersRelations = relations(users, ({ many }) => ({
    roomCleaningLogs: many(roomCleaningLogs),
    laundryCyclesLogs: many(laundryCyclesLogs),
    laundryDailyReports: many(laundryDailyReports),
}));

export const roomCleaningLogsRelations = relations(
    roomCleaningLogs,
    ({ one }) => ({
        staff: one(users, {
            fields: [roomCleaningLogs.staffId],
            references: [users.id],
        }),
    }),
);

export const laundryCyclesLogsRelations = relations(
    laundryCyclesLogs,
    ({ one }) => ({
        staff: one(users, {
            fields: [laundryCyclesLogs.staffId],
            references: [users.id],
        }),
        machine: one(machines, {
            fields: [laundryCyclesLogs.machineId],
            references: [machines.id],
        }),
        cycleType: one(laundryCycleTypes, {
            fields: [laundryCyclesLogs.cycleTypeId],
            references: [laundryCycleTypes.id],
        }),
    }),
);

export const laundryDailyReportsRelations = relations(
    laundryDailyReports,
    ({ one }) => ({
        staff: one(users, {
            fields: [laundryDailyReports.staffId],
            references: [users.id],
        }),
    }),
);

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Machine = typeof machines.$inferSelect;
export type NewMachine = typeof machines.$inferInsert;

export type LaundryCycleType = typeof laundryCycleTypes.$inferSelect;
export type NewLaundryCycleType = typeof laundryCycleTypes.$inferInsert;

export type RoomCleaningLog = typeof roomCleaningLogs.$inferSelect;
export type NewRoomCleaningLog = typeof roomCleaningLogs.$inferInsert;

export type LaundryCycleLog = typeof laundryCyclesLogs.$inferSelect;
export type NewLaundryCycleLog = typeof laundryCyclesLogs.$inferInsert;

export type LaundryDailyReport = typeof laundryDailyReports.$inferSelect;
export type NewLaundryDailyReport = typeof laundryDailyReports.$inferInsert;

export type UserRole = (typeof userRoleEnum.enumValues)[number];
export type Workspace = (typeof workspaceEnum.enumValues)[number];
export type LaundryCycleStatus =
    (typeof laundryCycleStatusEnum.enumValues)[number];
export type ErpValidationStatus =
    (typeof erpValidationStatusEnum.enumValues)[number];
