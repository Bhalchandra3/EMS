// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\roles\role.routes.js
import { Router } from "express";

import roleController from "./role.controller.js";
import validationMiddleware from "../../middleware/validation.middleware.js";
import authMiddleware from "../../middleware/auth.middleware.js";
import requirePermission from "../../middleware/rbac.middleware.js";
import {
  createRoleValidator,
  updateRoleValidator,
} from "../../validators/role.validator.js";

const router = Router();

router.post(
  "/",
  createRoleValidator,
  validationMiddleware,
  roleController.createRole,
);

router.get("/", roleController.getAllRoles);

router.get("/:id", roleController.getRoleById);

router.put(
  "/:id",
  updateRoleValidator,
  validationMiddleware,
  roleController.updateRole,
);

router.delete("/:id", roleController.deleteRole);

router.put(
  "/:id/assign-permission",
  authMiddleware,
  requirePermission("role:update"),
  roleController.assignPermission,
);

router.put(
  "/:id/revoke-permission",
  authMiddleware,
  requirePermission("role:update"),
  roleController.revokePermission,
);

export default router;
