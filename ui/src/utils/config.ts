import { z } from "zod";

const configSchema = z.object({
	VITE_API_BASE_URL: z.string(),
});

const config = (): z.infer<typeof configSchema> => {
	const result = configSchema.safeParse(import.meta.env);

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
 * const NODE_ENV = getConfig("VITE_API_BASE_URL"); // development || production
 */
export const getConfig = <T extends keyof z.infer<typeof configSchema>>(key: T) => {
	const envConfig = config();
	return envConfig[key];
};
