import { defineConfig } from "drizzle-kit";
import { getConfig } from "./src/utils/config";

export default defineConfig({
	out: "./src/lib/db/drizzle",
	schema: "./src/lib/db/schema.ts",
	dialect: "postgresql",
	dbCredentials: {
		url: getConfig("DB_URL")
	}
});
