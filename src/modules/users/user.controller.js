// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\users\user.controller.js
import userService from "./user.service.js";
import asyncHandler from "../../utils/async-handler.js";
import ApiResponse from "../../utils/api-response.js";
import { STATUS_CODES } from "../../constants/status.constants.js";
import { MESSAGES } from "../../constants/messages.constants.js";

const createUser = asyncHandler(async (req, res) => {
  const user = await userService.createUser(req.body);

  return ApiResponse.successResponse(
    res,
    MESSAGES.USER_CREATED,
    user,
    STATUS_CODES.CREATED,
  );
});

const getAllUsers = asyncHandler(async (req, res) => {
  const { page, limit, search, isActive } = req.query;

  const result = await userService.getAllUsers({
    page: page ? Number(page) : undefined,
    limit: limit ? Number(limit) : undefined,
    search,
    isActive: isActive !== undefined ? isActive === "true" : undefined,
  });

  return ApiResponse.successResponse(
    res,
    MESSAGES.USERS_FETCHED,
    result,
    STATUS_CODES.OK,
  );
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);

  return ApiResponse.successResponse(
    res,
    MESSAGES.USER_FETCHED,
    user,
    STATUS_CODES.OK,
  );
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await userService.updateUser(req.params.id, req.body);

  return ApiResponse.successResponse(
    res,
    MESSAGES.USER_UPDATED,
    user,
    STATUS_CODES.OK,
  );
});

const deleteUser = asyncHandler(async (req, res) => {
  await userService.deleteUser(req.params.id);

  return ApiResponse.successResponse(
    res,
    MESSAGES.USER_DELETED,
    null,
    STATUS_CODES.OK,
  );
});

const assignRole = asyncHandler(async (req, res) => {
  const user = await userService.assignRole(req.params.id, req.body.roleId);

  return ApiResponse.successResponse(
    res,
    MESSAGES.USER_ROLE_ASSIGNED,
    user,
    STATUS_CODES.OK,
  );
});

export default {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  assignRole,
};
