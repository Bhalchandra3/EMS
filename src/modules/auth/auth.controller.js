// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\auth\auth.controller.js
console.log("AUTH CONTROLLER LOADED");

import asyncHandler from "../../utils/async-handler.js";

import {
  register as registerUser,
  login as loginUser,
  refresh,
  logout,
  getCurrentUser,
} from "./auth.service.js";

import { successResponse } from "../../utils/api-response.js";

export const register = asyncHandler(async (req, res) => {
  const user = await registerUser(req.body);

  return successResponse(res, "User registered successfully", user, 201);
});

export const login = asyncHandler(async (req, res) => {
  const result = await loginUser(req.body.email, req.body.password);

  return successResponse(res, "Login successful", result);
});

export const refreshToken = asyncHandler(async (req, res) => {
  const result = await refresh(req.body.refreshToken);

  return successResponse(res, "Token refreshed successfully", result);
});

export const logoutUser = asyncHandler(async (req, res) => {
  await logout(req.user.userId);

  return successResponse(res, "Logout successful", null);
});

export const me = asyncHandler(async (req, res) => {
  const user = await getCurrentUser(req.user.userId);

  return successResponse(res, "Current user fetched successfully", user);
});
