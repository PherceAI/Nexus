CREATE TYPE "public"."department" AS ENUM('HOUSEKEEPING', 'LAUNDRY');--> statement-breakpoint
CREATE TYPE "public"."erp_validation_status" AS ENUM('PENDING', 'VALIDATED', 'CONFLICT');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('ADMIN', 'STAFF');--> statement-breakpoint
CREATE TABLE "laundry_cycles_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"staff_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"machine_id" varchar(50) NOT NULL,
	"cycle_type" varchar(100) NOT NULL,
	"soap_used_ml" integer DEFAULT 0 NOT NULL,
	"load_weight_kg" real DEFAULT 0 NOT NULL,
	"items_washed" jsonb
);
--> statement-breakpoint
CREATE TABLE "room_cleaning_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"staff_id" uuid NOT NULL,
	"room_number" varchar(10) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"linen_out_count" integer DEFAULT 0 NOT NULL,
	"towels_out_count" integer DEFAULT 0 NOT NULL,
	"observations" text,
	"erp_validation_status" "erp_validation_status" DEFAULT 'PENDING' NOT NULL,
	"erp_validated_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"pin_code" varchar(4) NOT NULL,
	"role" "user_role" DEFAULT 'STAFF' NOT NULL,
	"department" "department" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "laundry_cycles_logs" ADD CONSTRAINT "laundry_cycles_logs_staff_id_users_id_fk" FOREIGN KEY ("staff_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "room_cleaning_logs" ADD CONSTRAINT "room_cleaning_logs_staff_id_users_id_fk" FOREIGN KEY ("staff_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;