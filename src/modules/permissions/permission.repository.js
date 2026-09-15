// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\permissions\permission.repository.js
import Permission from "./permission.model.js";

const createPermission = async (permissionData) => {
  return await Permission.create(permissionData);
};

const findPermissionById = async (permissionId) => {
  return await Permission.findById(permissionId);
};

const findPermissionByName = async (name) => {
  return await Permission.findOne({ name });
};

const findAllPermissions = async () => {
  return await Permission.find({ isActive: true }).sort({ name: 1 });
};

const updatePermissionById = async (permissionId, updateData) => {
  return await Permission.findByIdAndUpdate(permissionId, updateData, {
    new: true,
    runValidators: true,
  });
};

const deletePermissionById = async (permissionId) => {
  return await Permission.findByIdAndUpdate(
    permissionId,
    { isActive: false },
    {
      new: true,
      runValidators: true,
    },
  );
};

export default {
  createPermission,
  findPermissionById,
  findPermissionByName,
  findAllPermissions,
  updatePermissionById,
  deletePermissionById,
};
