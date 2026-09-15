// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\users\user.routes.js
import { Router } from "express";

import userController from "./user.controller.js";
import validationMiddleware from "../../middleware/validation.middleware.js";
import authMiddleware from "../../middleware/auth.middleware.js";
import requirePermission from "../../middleware/rbac.middleware.js";
import {
  createUserValidator,
  updateUserValidator,
} from "../../validators/user.validator.js";

const router = Router();

router.post(
  "/",
  createUserValidator,
  validationMiddleware,
  userController.createUser,
);

router.get("/", userController.getAllUsers);

router.get("/:id", userController.getUserById);

router.put(
  "/:id",
  updateUserValidator,
  validationMiddleware,
  userController.updateUser,
);

router.delete("/:id", userController.deleteUser);

router.put(
  "/:id/assign-role",
  authMiddleware,
  requirePermission("user:update"),
  userController.assignRole,
);

export default router;
