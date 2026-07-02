// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\roles\role.service.js

import roleRepository from "./role.repository.js";
import AppError from "../../utils/app-error.js";
import { STATUS_CODES } from "../../constants/status.constants.js";
import { MESSAGES } from "../../constants/messages.constants.js";

const createRole = async (roleData) => {
  console.log("Service Started");
  const normalizedName = roleData.name.trim().toUpperCase();

  const existingRole = await roleRepository.findRoleByName(normalizedName);

  if (existingRole) {
    throw new AppError(MESSAGES.ROLE_ALREADY_EXISTS, STATUS_CODES.CONFLICT);
    console.log("Duplicate Check Finished");
  }
  const newRole = await roleRepository.createRole({
    ...roleData,
    name: normalizedName,
  });
  console.log("Service Finished");
  return newRole;
};

const getAllRoles = async () => {
  console.log("Service Started");
  const roles = await roleRepository.findAllRoles();
  console.log("Service Finished");
  return roles;
};

const getRoleById = async (roleId) => {
  const role = await roleRepository.findRoleById(roleId);

  if (!role) {
    throw new AppError(MESSAGES.ROLE_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  return role;
};

const updateRole = async (roleId, updateData) => {
  console.log("updateRole Service Started");
  console.log("updateData:", updateData);
  console.log("roleId:", roleId);
  const role = await roleRepository.findRoleById(roleId);

  console.log("Role fetched from repository:", role);

  if (!role) {
    console.log("Role not found, throwing error");
    throw new AppError(MESSAGES.ROLE_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  if (updateData.name) {
    const normalizedName = updateData.name.trim().toUpperCase();

    const existingRole = await roleRepository.findRoleByName(normalizedName);

    if (existingRole && existingRole._id.toString() !== roleId) {
      console.log("Role already exists, throwing error");
      throw new AppError(MESSAGES.ROLE_ALREADY_EXISTS, STATUS_CODES.CONFLICT);
    }

    updateData.name = normalizedName;
  }

  console.log("Updating role:", roleId);
  return await roleRepository.updateRoleById(roleId, updateData);
};

const deleteRole = async (roleId) => {
  const role = await roleRepository.findRoleById(roleId);

  if (!role) {
    throw new AppError(MESSAGES.ROLE_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  await roleRepository.deleteRoleById(roleId);
};

export default {
  createRole,
  getAllRoles,
  getRoleById,
  updateRole,
  deleteRole,
};
