import { Router } from "express";
import * as authController from "../controller/auth.controller.js";

const authRouter = Router();

/*
 Post /api/auth/register
*/
authRouter.post("/register", authController.register);

/*
 Post /api/auth/login
*/
authRouter.post("/login", authController.login);

/*
 Get /api/auth/me
*/
authRouter.get("/get-me", authController.getMe);

/*
 Get /api/auth/refresh-token
*/
authRouter.get("/refresh-token", authController.refreshToken);

/*
 Get /api/auth/logout
*/
authRouter.get("/logout", authController.logout);

/*
 Get /api/auth/logout-all
*/
authRouter.get("/logout-all", authController.logoutAll);

/*
 Post /api/auth/verify-email
*/
authRouter.post("/verify-email", authController.verifyEmail);

export default authRouter;
