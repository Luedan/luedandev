import * as t from "drizzle-orm/pg-core";
import { timestamps } from "./helpers";

const securitySchema = t.pgSchema("security");

export const rolesEnum = t.pgEnum("roles", ["ADMIN", "USER"]);

export const usersModel = securitySchema.table(
  "users",
  {
    id: t.uuid().primaryKey().defaultRandom(),
    username: t.varchar().notNull().unique(),
    email: t.varchar().notNull().unique(),
    password: t.varchar().notNull(),
    firstName: t.varchar().notNull(),
    lastName: t.varchar().notNull(),
    isVerified: t.boolean().default(false).notNull(),
    referer: t.uuid().references((): t.AnyPgColumn => usersModel.id),
    isActive: t.boolean().default(true).notNull(),
    role: rolesEnum().notNull().default("USER"),
    ...timestamps,
  },
);
