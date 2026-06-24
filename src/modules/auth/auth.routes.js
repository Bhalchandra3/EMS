// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\auth\auth.routes.js
import express from "express";

import { register, login } from "./auth.controller.js";

import validationMiddleware from "../../middleware/validation.middleware.js";

import {
  registerSchema,
  loginSchema,
} from "../../validators/auth.validator.js";

const router = express.Router();
console.log("✅ Auth Routes Loaded");

router.post("/register", validationMiddleware(registerSchema), register);

router.post("/login", validationMiddleware(loginSchema), login);

export default router;
