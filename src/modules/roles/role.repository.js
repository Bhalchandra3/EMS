// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\roles\role.repository.js
import Role from "./role.model.js";

const createRole = async (roleData) => {
  return await Role.create(roleData);
};

const findRoleById = async (roleId) => {
  return await Role.findById(roleId).populate("permissions");
};

const findRoleByName = async (name) => {
  return await Role.findOne({ name });
};

const findAllRoles = async ({ page = 1, limit = 10, search, isActive }) => {
  const query = {};

  if (isActive !== undefined) {
    query.isActive = isActive;
  } else {
    query.isActive = true;
  }

  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  const skip = (page - 1) * limit;

  const [roles, total] = await Promise.all([
    Role.find(query)
      .populate("permissions")
      .sort({ name: 1 })
      .skip(skip)
      .limit(limit),
    Role.countDocuments(query),
  ]);

  return {
    roles,
    total,
    page: Number(page),
    totalPages: Math.ceil(total / limit),
  };
};

const updateRoleById = async (roleId, updateData) => {
  return await Role.findByIdAndUpdate(roleId, updateData, {
    new: true,
    runValidators: true,
  });
};

const deleteRoleById = async (roleId) => {
  return await Role.findByIdAndUpdate(
    roleId,
    { isActive: false },
    {
      new: true,
      runValidators: true,
    },
  );
};

const assignPermissionToRole = async (roleId, permissionId) => {
  return await Role.findByIdAndUpdate(
    roleId,
    { $addToSet: { permissions: permissionId } },
    { new: true, runValidators: true },
  ).populate("permissions");
};

const revokePermissionFromRole = async (roleId, permissionId) => {
  return await Role.findByIdAndUpdate(
    roleId,
    { $pull: { permissions: permissionId } },
    { new: true, runValidators: true },
  ).populate("permissions");
};

export default {
  createRole,
  findRoleById,
  findRoleByName,
  findAllRoles,
  updateRoleById,
  deleteRoleById,
  assignPermissionToRole,
  revokePermissionFromRole,
};
