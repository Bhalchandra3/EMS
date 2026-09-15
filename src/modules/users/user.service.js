// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\users\user.service.js
import userRepository from "./user.repository.js";
import roleRepository from "../roles/role.repository.js";
import AppError from "../../utils/app-error.js";
import { STATUS_CODES } from "../../constants/status.constants.js";
import { MESSAGES } from "../../constants/messages.constants.js";
import { hashPassword } from "../../utils/password.util.js";

const createUser = async (userData) => {
  const existingUser = await userRepository.findUserByEmail(userData.email);

  if (existingUser) {
    throw new AppError(MESSAGES.USER_ALREADY_EXISTS, STATUS_CODES.CONFLICT);
  }

  const hashedPassword = await hashPassword(userData.password);

  return await userRepository.createUser({
    ...userData,
    password: hashedPassword,
  });
};

const getAllUsers = async (queryParams) => {
  return await userRepository.findAllUsers(queryParams);
};

const getUserById = async (userId) => {
  const user = await userRepository.findUserById(userId);

  if (!user) {
    throw new AppError(MESSAGES.USER_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  return user;
};

const updateUser = async (userId, updateData) => {
  const user = await userRepository.findUserById(userId);

  if (!user) {
    throw new AppError(MESSAGES.USER_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  if (updateData.password) {
    updateData.password = await hashPassword(updateData.password);
  }

  return await userRepository.updateUserById(userId, updateData);
};

const deleteUser = async (userId) => {
  const user = await userRepository.findUserById(userId);

  if (!user) {
    throw new AppError(MESSAGES.USER_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  await userRepository.deleteUserById(userId);
};

const assignRole = async (userId, roleId) => {
  const user = await userRepository.findUserById(userId);

  if (!user) {
    throw new AppError(MESSAGES.USER_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  const role = await roleRepository.findRoleById(roleId);

  if (!role) {
    throw new AppError(MESSAGES.ROLE_NOT_FOUND, STATUS_CODES.NOT_FOUND);
  }

  return await userRepository.assignRoleToUser(userId, roleId);
};

export default {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  assignRole,
};
