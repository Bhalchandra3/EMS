// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\auth\auth.routes.js
import express from "express";

import {
  register,
  login,
  refreshToken,
  logoutUser,
  me,
} from "./auth.controller.js";

import validationMiddleware from "../../middleware/validation.middleware.js";

import {
  registerSchema,
  loginSchema,
} from "../../validators/auth.validator.js";

import authMiddleware from "../../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", validationMiddleware(registerSchema), register);

router.post("/login", validationMiddleware(loginSchema), login);

router.post("/refresh", refreshToken);

router.post("/logout", authMiddleware, logoutUser);

router.get("/me", authMiddleware, me);

export default router;
