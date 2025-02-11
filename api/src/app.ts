import express from "express";
import { usersRoute } from "@api/users.routes";
import { getConfig } from "./utils/config";
import hpp from "hpp";
import cors from "cors";
import helmet from "helmet";

const PORT = getConfig("PORT");
const app = express();

app.use(express.json());
app.use(helmet());
app.use(hpp());
app.use(cors({ origin: getConfig("UI_BASE_URL") }));
app.use("/api/v1", usersRoute);

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
