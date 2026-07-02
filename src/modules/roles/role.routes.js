import { Router } from "express";

import roleController from "./role.controller.js";
import validationMiddleware from "../../middleware/validation.middleware.js";
import {
  createRoleValidator,
  updateRoleValidator,
} from "../../validators/role.validator.js";

const router = Router();

router.post(
  "/",
  (req, res, next) => {
    console.log("✅ Route Hit");
    next();
  },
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

export default router;
