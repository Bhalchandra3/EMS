// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\roles\role.controller.js
import roleService from "./role.service.js";
import asyncHandler from "../../utils/async-handler.js";
import ApiResponse from "../../utils/api-response.js";
import { STATUS_CODES } from "../../constants/status.constants.js";
import { MESSAGES } from "../../constants/messages.constants.js";

const createRole = asyncHandler(async (req, res) => {
  const role = await roleService.createRole(req.body);

  return ApiResponse.successResponse(
    res,
    MESSAGES.ROLE_CREATED,
    role,
    STATUS_CODES.CREATED,
  );
});

const getAllRoles = asyncHandler(async (req, res) => {
  const { page, limit, search, isActive } = req.query;

  const result = await roleService.getAllRoles({
    page: page ? Number(page) : undefined,
    limit: limit ? Number(limit) : undefined,
    search,
    isActive: isActive !== undefined ? isActive === "true" : undefined,
  });

  return ApiResponse.successResponse(
    res,
    MESSAGES.ROLES_FETCHED,
    result,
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

const assignPermission = asyncHandler(async (req, res) => {
  const role = await roleService.assignPermission(
    req.params.id,
    req.body.permissionId,
  );

  return ApiResponse.successResponse(
    res,
    MESSAGES.ROLE_PERMISSION_ASSIGNED,
    role,
    STATUS_CODES.OK,
  );
});

const revokePermission = asyncHandler(async (req, res) => {
  const role = await roleService.revokePermission(
    req.params.id,
    req.body.permissionId,
  );

  return ApiResponse.successResponse(
    res,
    MESSAGES.ROLE_PERMISSION_REVOKED,
    role,
    STATUS_CODES.OK,
  );
});

export default {
  createRole,
  getAllRoles,
  getRoleById,
  updateRole,
  deleteRole,
  assignPermission,
  revokePermission,
};
