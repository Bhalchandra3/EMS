// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\permissions\permission.controller.js
import permissionService from "./permission.service.js";
import asyncHandler from "../../utils/async-handler.js";
import ApiResponse from "../../utils/api-response.js";
import { STATUS_CODES } from "../../constants/status.constants.js";
import { MESSAGES } from "../../constants/messages.constants.js";

const createPermission = asyncHandler(async (req, res) => {
  const permission = await permissionService.createPermission(req.body);

  return ApiResponse.successResponse(
    res,
    MESSAGES.PERMISSION_CREATED,
    permission,
    STATUS_CODES.CREATED,
  );
});

const getAllPermissions = asyncHandler(async (req, res) => {
  const permissions = await permissionService.getAllPermissions();

  return ApiResponse.successResponse(
    res,
    MESSAGES.PERMISSIONS_FETCHED,
    permissions,
    STATUS_CODES.OK,
  );
});

const getPermissionById = asyncHandler(async (req, res) => {
  const permission = await permissionService.getPermissionById(req.params.id);

  return ApiResponse.successResponse(
    res,
    MESSAGES.PERMISSION_FETCHED,
    permission,
    STATUS_CODES.OK,
  );
});

const updatePermission = asyncHandler(async (req, res) => {
  const permission = await permissionService.updatePermission(
    req.params.id,
    req.body,
  );

  return ApiResponse.successResponse(
    res,
    MESSAGES.PERMISSION_UPDATED,
    permission,
    STATUS_CODES.OK,
  );
});

const deletePermission = asyncHandler(async (req, res) => {
  await permissionService.deletePermission(req.params.id);

  return ApiResponse.successResponse(
    res,
    MESSAGES.PERMISSION_DELETED,
    null,
    STATUS_CODES.OK,
  );
});

export default {
  createPermission,
  getAllPermissions,
  getPermissionById,
  updatePermission,
  deletePermission,
};
