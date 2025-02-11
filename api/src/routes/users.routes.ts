import { getUsersController } from "@api/controllers/users.controller";
import express from "express";

export const usersRoute = express.Router();

usersRoute.get("/users", getUsersController);
