import { z } from "zod";
import dotenv from "dotenv";

dotenv.config({});

const configSchema = z.object({
	PORT: z.string(),
	NODE_ENV: z.string(),
	POSTGRES_USER: z.string(),
	POSTGRES_PASSWORD: z.string(),
	POSTGRES_DB: z.string(),
	DB_URL: z.string(),
	API_BASE_URL: z.string(),
	UI_BASE_URL: z.string()
});

const config = (): z.infer<typeof configSchema> => {
	const result = configSchema.safeParse(process.env);

	if (!result.success) {
		console.log("Missing environment variables: ", JSON.stringify(result.error, null, 2));
		process.exit(1);
	} else {
		return result.data;
	}
};

/**
 *
 * @param key - The key of the environment variable configured for this api.
 * @returns The value
 *
 * @example
 * const NODE_ENV = getConfig("NODE_ENV"); // development || production
 */
export const getConfig = <T extends keyof z.infer<typeof configSchema>>(key: T) => {
	const envConfig = config();
	return envConfig[key];
};
