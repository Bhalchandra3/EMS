// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\validators\role.validator.js

import { body } from "express-validator";

export const createRoleValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Role name is required.")
    .isLength({ min: 2, max: 50 })
    .withMessage("Role name must be between 2 and 50 characters."),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage("Description cannot exceed 255 characters."),

  body("permissions")
    .optional()
    .isArray()
    .withMessage("Permissions must be an array."),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean."),
];

export const updateRoleValidator = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Role name must be between 2 and 50 characters."),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage("Description cannot exceed 255 characters."),

  body("permissions")
    .optional()
    .isArray()
    .withMessage("Permissions must be an array."),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean."),
];
