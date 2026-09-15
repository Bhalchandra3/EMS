// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\roles\role.service.js
import roleRepository from "./role.repository.js";
import permissionRepository from "../permissions/permission.repository.js";
import AppError from "../../utils/app-error.js";
import { STATUS_CODES } from "../../constants/status.constants.js";
import { MESSAGES } from "../../constants/messages.constants.js";

const createRole = async (roleData) => {
  const normalizedName = roleData.name.trim().toUpperCase();

  const existingRole = await roleRepository.findRoleByName(normalizedName);

  if (existingRole) {
    throw new AppError(MESSAGES.ROLE_ALREADY_EXISTS, STATUS_CODES.CONFLICT);
  }

  return await roleRepository.createRole({
    ...roleData,
    name: normalizedName,
  });
};

const getAllRoles = async (queryParams) => {
  return await roleRepository.findAllRoles(queryParams);
};

const getRoleById = async (roleId) => {
  const role = await roleRepository.findRoleById(roleId);

  if (!role) {
    throw new AppError(MESSAGES.ROLE_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  return role;
};

const updateRole = async (roleId, updateData) => {
  const role = await roleRepository.findRoleById(roleId);

  if (!role) {
    throw new AppError(MESSAGES.ROLE_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  if (updateData.name) {
    const normalizedName = updateData.name.trim().toUpperCase();

    const existingRole = await roleRepository.findRoleByName(normalizedName);

    if (existingRole && existingRole._id.toString() !== roleId) {
      throw new AppError(MESSAGES.ROLE_ALREADY_EXISTS, STATUS_CODES.CONFLICT);
    }

    updateData.name = normalizedName;
  }

  return await roleRepository.updateRoleById(roleId, updateData);
};

const deleteRole = async (roleId) => {
  const role = await roleRepository.findRoleById(roleId);

  if (!role) {
    throw new AppError(MESSAGES.ROLE_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  await roleRepository.deleteRoleById(roleId);
};

const assignPermission = async (roleId, permissionId) => {
  const role = await roleRepository.findRoleById(roleId);

  if (!role) {
    throw new AppError(MESSAGES.ROLE_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  const permission =
    await permissionRepository.findPermissionById(permissionId);

  if (!permission) {
    throw new AppError(MESSAGES.PERMISSION_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  return await roleRepository.assignPermissionToRole(roleId, permissionId);
};

const revokePermission = async (roleId, permissionId) => {
  const role = await roleRepository.findRoleById(roleId);

  if (!role) {
    throw new AppError(MESSAGES.ROLE_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  const permission =
    await permissionRepository.findPermissionById(permissionId);

  if (!permission) {
    throw new AppError(MESSAGES.PERMISSION_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  return await roleRepository.revokePermissionFromRole(roleId, permissionId);
};

export default {
  createRole,
  getAllRoles,
  getRoleById,
  updateRole,
  deleteRole,
  assignPermission,
  revokePermission,
};
