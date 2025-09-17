CREATE TYPE "public"."roles" AS ENUM('ADMIN', 'USER');--> statement-breakpoint
CREATE TABLE "security"."users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"username" varchar NOT NULL,
	"email" varchar NOT NULL,
	"password" varchar NOT NULL,
	"first_name" varchar NOT NULL,
	"last_name" varchar NOT NULL,
	"isVerified" boolean DEFAULT false NOT NULL,
	"referer" uuid,
	"isActive" boolean DEFAULT true NOT NULL,
	"role" "roles" DEFAULT 'USER' NOT NULL,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp,
	CONSTRAINT "users_username_unique" UNIQUE("username"),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "security"."users" ADD CONSTRAINT "users_referer_users_id_fk" FOREIGN KEY ("referer") REFERENCES "security"."users"("id") ON DELETE no action ON UPDATE no action;