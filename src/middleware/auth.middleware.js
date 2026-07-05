// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\middleware\auth.middleware.js

import AppError from "../utils/app-error.js";

import STATUS_CODES from "../constants/status.constants.js";

import { verifyAccessToken } from "../utils/jwt.util.js";

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(
      new AppError("Authentication required", STATUS_CODES.UNAUTHORIZED),
    );
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyAccessToken(token);
    console.log("decoded Token: ", decoded);
    req.user = decoded;

    next();
  } catch {
    next(new AppError("Invalid token", STATUS_CODES.UNAUTHORIZED));
  }
};

export default authMiddleware;
