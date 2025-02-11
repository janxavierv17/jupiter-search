import { db } from ".";
import { UsersSchema } from "./schema";
import { logger } from "../winston";

export const seed = async () => {
	try {
		const userList: (typeof UsersSchema.$inferInsert)[] = [
			{
				name: "Dianne Russel",
				email: "jane@hotmail.com",
				status: "attended",
				imageSrc: `https://xsgames.co/randomusers/avatar.php?g=female&uid=${Math.random()}`
			},
			{
				name: "John Doe",
				email: "john.doe@example.com",
				status: "absent",
				imageSrc: `https://xsgames.co/randomusers/avatar.php?g=male&uid=${Math.random()}`
			},
			{
				name: "Alice Smith",
				email: "alice.smith@example.com",
				status: "attended",
				imageSrc: `https://xsgames.co/randomusers/avatar.php?g=female&uid=${Math.random()}`
			},
			{
				name: "Bob Johnson",
				email: "bob.johnson@example.com",
				status: "absent",
				imageSrc: `https://xsgames.co/randomusers/avatar.php?g=male&uid=${Math.random()}`
			},
			{
				name: "Emma Brown",
				email: "emma.brown@example.com",
				status: "attended",
				imageSrc: `https://xsgames.co/randomusers/avatar.php?g=female&uid=${Math.random()}`
			},
			{
				name: "Charlie White",
				email: "charlie.white@example.com",
				status: "absent",
				imageSrc: `https://xsgames.co/randomusers/avatar.php?g=male&uid=${Math.random()}`
			}
		];

		await db.insert(UsersSchema).values(userList);
		logger.info("New user created!");

		const allUsers = await db.select().from(UsersSchema);
		logger.info("Getting all users from the database: ", allUsers);
	} catch (error) {
		logger.error(`Something went wrong at seed() ${error}`);
	} finally {
		process.exit(0);
	}
};

seed();
