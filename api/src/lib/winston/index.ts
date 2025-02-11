import { SERVER_NAME } from "@api/utils/constants";
import winston, { Logger } from "winston";

const winstonConfig = (origin: string, logLevel: string): Logger => {
	const options = {
		console: {
			level: logLevel,
			handleExceptions: true,
			json: false,
			colorize: true
		}
	};

	return winston.createLogger({
		exitOnError: false,
		defaultMeta: { service: origin },
		transports: new winston.transports.Console(options.console)
	});
};

export const logger = winstonConfig(SERVER_NAME, "debug");
