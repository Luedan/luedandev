import * as t from "drizzle-orm/pg-core";
import { timestamps } from "./helpers";

const securitySchema = t.pgSchema("security");

export const rolesEnum = t.pgEnum("roles", ["ADMIN", "USER"]);

export const users = securitySchema.table(
  "users",
  {
    id: t.uuid().primaryKey().defaultRandom(),
    username: t.varchar().notNull().unique(),
    email: t.varchar().notNull().unique(),
    password: t.varchar().notNull(),
    first_name: t.varchar().notNull(),
    last_name: t.varchar().notNull(),
    isVerified: t.boolean().default(false).notNull(),
    referer: t.uuid().references((): t.AnyPgColumn => users.id),
    isActive: t.boolean().default(true).notNull(),
    role: rolesEnum().notNull().default("USER"),
    ...timestamps,
  },
);
