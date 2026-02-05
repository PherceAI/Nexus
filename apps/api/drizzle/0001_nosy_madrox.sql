CREATE TYPE "public"."laundry_cycle_status" AS ENUM('IN_PROGRESS', 'COMPLETED');--> statement-breakpoint
CREATE TYPE "public"."workspace" AS ENUM('HOUSEKEEPING', 'LAUNDRY');--> statement-breakpoint
CREATE TABLE "laundry_cycle_types" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"default_duration_min" integer NOT NULL,
	"temperature_level" varchar(20),
	"is_active" varchar(5) DEFAULT 'true' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "laundry_daily_reports" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"staff_id" uuid NOT NULL,
	"report_date" timestamp with time zone DEFAULT now() NOT NULL,
	"observations" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "machines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"model" text,
	"serial_number" text,
	"capacity_kg" real NOT NULL,
	"type" varchar(20) NOT NULL,
	"status" varchar(20) DEFAULT 'ACTIVE' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" ALTER COLUMN "machine_id" SET DATA TYPE uuid USING machine_id::uuid;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "pin_code" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" ADD COLUMN "cycle_type_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" ADD COLUMN "snapshot_machine_name" text;--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" ADD COLUMN "snapshot_cycle_name" text;--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" ADD COLUMN "status" "laundry_cycle_status" DEFAULT 'IN_PROGRESS' NOT NULL;--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" ADD COLUMN "calc_washed_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" ADD COLUMN "calc_folded_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" ADD COLUMN "calc_ironed_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "email" varchar(255);--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "password_hash" text;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "workspaces" text[] DEFAULT '{}';--> statement-breakpoint
ALTER TABLE "laundry_daily_reports" ADD CONSTRAINT "laundry_daily_reports_staff_id_users_id_fk" FOREIGN KEY ("staff_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "report_date_idx" ON "laundry_daily_reports" USING btree ("report_date");--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" ADD CONSTRAINT "laundry_cycles_logs_machine_id_machines_id_fk" FOREIGN KEY ("machine_id") REFERENCES "public"."machines"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" ADD CONSTRAINT "laundry_cycles_logs_cycle_type_id_laundry_cycle_types_id_fk" FOREIGN KEY ("cycle_type_id") REFERENCES "public"."laundry_cycle_types"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "laundry_staff_idx" ON "laundry_cycles_logs" USING btree ("staff_id");--> statement-breakpoint
CREATE INDEX "laundry_created_at_idx" ON "laundry_cycles_logs" USING btree ("created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "one_active_cycle_per_staff" ON "laundry_cycles_logs" USING btree ("staff_id") WHERE status = 'IN_PROGRESS';--> statement-breakpoint
CREATE INDEX "cleaning_staff_idx" ON "room_cleaning_logs" USING btree ("staff_id");--> statement-breakpoint
CREATE INDEX "room_number_idx" ON "room_cleaning_logs" USING btree ("room_number");--> statement-breakpoint
CREATE INDEX "cleaning_created_at_idx" ON "room_cleaning_logs" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "cleaning_erp_sync_idx" ON "room_cleaning_logs" USING btree ("erp_validation_status","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "email_idx" ON "users" USING btree ("email");--> statement-breakpoint
CREATE INDEX "pin_code_idx" ON "users" USING btree ("pin_code");--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" DROP COLUMN "cycle_type";--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "department";--> statement-breakpoint
DROP TYPE "public"."department";