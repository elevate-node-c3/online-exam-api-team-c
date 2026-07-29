// auth.routes.ts

import { Router } from "express";
import * as authController from "./auth.controller";

const router = Router();

// Authentication
router.post("/register", authController.register);
router.post("/login", authController.login);

// Password Reset Flow
router.post("/forgot-password", authController.forgotPassword);
router.post("/verify-otp", authController.verifyOtp);
router.post("/reset-password", authController.resetPassword);

export default router;