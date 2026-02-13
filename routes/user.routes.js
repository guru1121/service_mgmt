import express from "express";
import { authToken } from "../middleware/authmiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { me } from "../controller/auth.controller.js";
import { adminDashboard } from "../controller/admin.controller.js";

const userRouter = express.Router();

userRouter.get("/profile", authToken, authorizeRoles("admin", "user"), me);
userRouter.get("/admin/dashboard", authToken, authorizeRoles("admin"), adminDashboard);

export default userRouter;

