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
  registerValidator,
  loginValidator,
} from "../../validators/auth.validator.js";

import authMiddleware from "../../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerValidator, validationMiddleware, register);

router.post("/login", loginValidator, validationMiddleware, login);

router.post("/refresh", refreshToken);

router.post("/logout", authMiddleware, logoutUser);

router.get("/me", authMiddleware, me);

export default router;
