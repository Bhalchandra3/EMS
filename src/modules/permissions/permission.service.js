// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\permissions\permission.service.js
import permissionRepository from "./permission.repository.js";
import AppError from "../../utils/app-error.js";
import { STATUS_CODES } from "../../constants/status.constants.js";
import { MESSAGES } from "../../constants/messages.constants.js";

const createPermission = async (permissionData) => {
  const normalizedName = permissionData.name.trim().toLowerCase();

  const existingPermission =
    await permissionRepository.findPermissionByName(normalizedName);

  if (existingPermission) {
    throw new AppError(
      MESSAGES.PERMISSION_ALREADY_EXISTS,
      STATUS_CODES.CONFLICT,
    );
  }

  return await permissionRepository.createPermission({
    ...permissionData,
    name: normalizedName,
  });
};

const getAllPermissions = async () => {
  return await permissionRepository.findAllPermissions();
};

const getPermissionById = async (permissionId) => {
  const permission =
    await permissionRepository.findPermissionById(permissionId);

  if (!permission) {
    throw new AppError(MESSAGES.PERMISSION_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  return permission;
};

const updatePermission = async (permissionId, updateData) => {
  const permission =
    await permissionRepository.findPermissionById(permissionId);

  if (!permission) {
    throw new AppError(MESSAGES.PERMISSION_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  if (updateData.name) {
    const normalizedName = updateData.name.trim().toLowerCase();

    const existingPermission =
      await permissionRepository.findPermissionByName(normalizedName);

    if (
      existingPermission &&
      existingPermission._id.toString() !== permissionId
    ) {
      throw new AppError(
        MESSAGES.PERMISSION_ALREADY_EXISTS,
        STATUS_CODES.CONFLICT,
      );
    }

    updateData.name = normalizedName;
  }

  return await permissionRepository.updatePermissionById(
    permissionId,
    updateData,
  );
};

const deletePermission = async (permissionId) => {
  const permission =
    await permissionRepository.findPermissionById(permissionId);

  if (!permission) {
    throw new AppError(MESSAGES.PERMISSION_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  await permissionRepository.deletePermissionById(permissionId);
};

export default {
  createPermission,
  getAllPermissions,
  getPermissionById,
  updatePermission,
  deletePermission,
};
