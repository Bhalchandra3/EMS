// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\middleware\validation.middleware.js
import { validationResult } from "express-validator";
import ApiResponse from "../utils/api-response.js";
import { STATUS_CODES } from "../constants/status.constants.js";
import { MESSAGES } from "../constants/messages.constants.js";

const validationMiddleware = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return ApiResponse.errorResponse(
      res,
      MESSAGES.VALIDATION_FAILED,
      errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      })),
      STATUS_CODES.BAD_REQUEST,
    );
  }

  next();
};

export default validationMiddleware;
