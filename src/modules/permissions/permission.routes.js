// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\permissions\permission.routes.js
import { Router } from "express";

import permissionController from "./permission.controller.js";
import validationMiddleware from "../../middleware/validation.middleware.js";
import {
  createPermissionValidator,
  updatePermissionValidator,
} from "../../validators/permission.validator.js";

const router = Router();

router.post(
  "/",
  createPermissionValidator,
  validationMiddleware,
  permissionController.createPermission,
);

router.get("/", permissionController.getAllPermissions);

router.get("/:id", permissionController.getPermissionById);

router.put(
  "/:id",
  updatePermissionValidator,
  validationMiddleware,
  permissionController.updatePermission,
);

router.delete("/:id", permissionController.deletePermission);

export default router;
