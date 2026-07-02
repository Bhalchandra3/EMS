import roleService from "./role.service.js";
import asyncHandler from "../../utils/async-handler.js";
import ApiResponse from "../../utils/api-response.js";
import { STATUS_CODES } from "../../constants/status.constants.js";
import { MESSAGES } from "../../constants/messages.constants.js";

const createRole = asyncHandler(async (req, res) => {
  console.log("Controller Started");
  const role = await roleService.createRole(req.body);
  console.log("Controller Finished");
  return ApiResponse.successResponse(
    res,
    MESSAGES.ROLE_CREATED,
    role,
    STATUS_CODES.CREATED,
  );
});

const getAllRoles = asyncHandler(async (req, res) => {
  const roles = await roleService.getAllRoles();

  return ApiResponse.successResponse(
    res,
    MESSAGES.ROLES_FETCHED,
    roles,
    STATUS_CODES.OK,
  );
});

const getRoleById = asyncHandler(async (req, res) => {
  const role = await roleService.getRoleById(req.params.id);

  return ApiResponse.successResponse(
    res,
    MESSAGES.ROLE_FETCHED,
    role,
    STATUS_CODES.OK,
  );
});

const updateRole = asyncHandler(async (req, res) => {
  const role = await roleService.updateRole(req.params.id, req.body);

  return ApiResponse.successResponse(
    res,
    MESSAGES.ROLE_UPDATED,
    role,
    STATUS_CODES.OK,
  );
});

const deleteRole = asyncHandler(async (req, res) => {
  await roleService.deleteRole(req.params.id);

  return ApiResponse.successResponse(
    res,
    MESSAGES.ROLE_DELETED,
    null,
    STATUS_CODES.OK,
  );
});

export default {
  createRole,
  getAllRoles,
  getRoleById,
  updateRole,
  deleteRole,
};
