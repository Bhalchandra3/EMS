// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\validators\permission.validator.js
import { body } from "express-validator";

export const createPermissionValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Permission name is required.")
    .isLength({ min: 2, max: 50 })
    .withMessage("Permission name must be between 2 and 50 characters."),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage("Description cannot exceed 255 characters."),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean."),
];

export const updatePermissionValidator = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Permission name must be between 2 and 50 characters."),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage("Description cannot exceed 255 characters."),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean."),
];
