"use server";

import { db } from "@/db/drizzle";

import { usersModel } from "@/db/schema";
import { eq } from "drizzle-orm";

export const getUsers = async () => {
  const users = await db
    .select()
    .from(usersModel)
    .where(eq(usersModel.isActive, true));
  return users;
};
