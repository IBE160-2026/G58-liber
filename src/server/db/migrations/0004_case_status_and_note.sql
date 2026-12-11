CREATE TYPE "public"."case_status" AS ENUM('new', 'contacted', 'agreed', 'completed', 'declined');--> statement-breakpoint
ALTER TABLE "booking" ADD COLUMN "case_status" "case_status" DEFAULT 'new' NOT NULL;--> statement-breakpoint
ALTER TABLE "booking" ADD COLUMN "internal_note" text;--> statement-breakpoint
ALTER TABLE "contact_message" ADD COLUMN "internal_note" text;