// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\users\user.repository.js
import User from "./user.model.js";

const createUser = async (userData) => {
  return await User.create(userData);
};

const findUserById = async (userId) => {
  return await User.findById(userId).populate({
    path: "role",
    populate: { path: "permissions" },
  });
};

const findUserByEmail = async (email) => {
  return await User.findOne({ email }).select("+password +refreshToken");
};

const findAllUsers = async ({ page = 1, limit = 10, search, isActive }) => {
  const query = {};

  if (isActive !== undefined) {
    query.isActive = isActive;
  } else {
    query.isActive = true;
  }

  if (search) {
    query.$or = [
      { firstName: { $regex: search, $options: "i" } },
      { lastName: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find(query)
      .populate("role")
      .sort({ firstName: 1 })
      .skip(skip)
      .limit(limit),
    User.countDocuments(query),
  ]);

  return {
    users,
    total,
    page: Number(page),
    totalPages: Math.ceil(total / limit),
  };
};

const updateUserById = async (userId, updateData) => {
  return await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  }).populate("role");
};

const deleteUserById = async (userId) => {
  return await User.findByIdAndUpdate(
    userId,
    { isActive: false },
    { new: true, runValidators: true },
  );
};

const assignRoleToUser = async (userId, roleId) => {
  return await User.findByIdAndUpdate(
    userId,
    { role: roleId },
    { new: true, runValidators: true },
  ).populate({
    path: "role",
    populate: { path: "permissions" },
  });
};

export default {
  createUser,
  findUserById,
  findUserByEmail,
  findAllUsers,
  updateUserById,
  deleteUserById,
  assignRoleToUser,
};
