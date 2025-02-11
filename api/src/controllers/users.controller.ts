import { logger } from "@api/lib/winston";
import { getAllUsers } from "@api/services/users.services";
import { SERVER_NAME } from "@api/utils/constants";
import { Request, Response, NextFunction } from "express";

export const getUsersController = async (_req: Request, res: Response, next: NextFunction) => {
	try {
		const users = await getAllUsers();

		logger.info("Successfully fetched users");
		res.status(200).json(users);
	} catch (error) {
		logger.error(`${SERVER_NAME} - something went wrong on getUsersController(): ${error}`);
		next(error);
	}
};
