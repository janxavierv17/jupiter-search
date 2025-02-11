import { getConfig } from "@api/utils/config";
import { drizzle } from "drizzle-orm/node-postgres";

export const db = drizzle({ connection: getConfig("DB_URL") });
