import Role from "./role.model.js";

const createRole = async (roleData) => {
  console.log("Repository Create");
  const role = await Role.create(roleData);

  console.log(role);

  return role;
};

const findRoleById = async (roleId) => {
  return await Role.findById(roleId);
};

const findRoleByName = async (name) => {
  return await Role.findOne({ name });
};

const findAllRoles = async () => {
  return await Role.find({ isActive: true }).sort({ name: 1 });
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

export default {
  createRole,
  findRoleById,
  findRoleByName,
  findAllRoles,
  updateRoleById,
  deleteRoleById,
};
