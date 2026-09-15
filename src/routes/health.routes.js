// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\routes\health.routes.js

import { Router } from "express";
import { successResponse } from "../utils/api-response.js";

const router = Router();

router.get("/", (req, res) => {
  return successResponse(res, "EMS Backend is running", {
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

export default router;
