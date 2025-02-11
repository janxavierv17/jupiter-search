import { InferSelectModel } from "drizzle-orm";
import { pgTable, integer, text, varchar, pgEnum } from "drizzle-orm/pg-core";

export const statusEnum = pgEnum("status", ["attended", "absent"]);
export const UsersSchema = pgTable("users", {
	id: integer()
		.primaryKey()
		.generatedAlwaysAsIdentity({ name: "users_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	status: statusEnum("status"),
	name: text("name"),
	email: varchar("email", { length: 255 }).notNull().unique(),
	imageSrc: varchar("image_src", { length: 255 })
});

export type Users = InferSelectModel<typeof UsersSchema>;
