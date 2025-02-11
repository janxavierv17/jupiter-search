import { db } from "@api/lib/db";
import { UsersSchema } from "@api/lib/db/schema";

export const getAllUsers = async () => await db.select().from(UsersSchema);
