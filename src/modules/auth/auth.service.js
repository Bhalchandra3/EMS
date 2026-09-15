// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\auth\auth.service.js

console.log("AUTH SERVICE LOADED");

import AppError from "../../utils/app-error.js";
import STATUS_CODES from "../../constants/status.constants.js";

import {
  findUserByEmail,
  createUser,
  updateLastLogin,
  saveRefreshToken,
  clearRefreshToken,
  findUserById,
} from "./auth.repository.js";

import { hashPassword, comparePassword } from "../../utils/password.util.js";

import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt.util.js";

export const register = async (payload) => {
  const existingUser = await findUserByEmail(payload.email);

  if (existingUser) {
    throw new AppError("Email already exists", STATUS_CODES.CONFLICT);
  }

  const hashedPassword = await hashPassword(payload.password);

  return createUser({
    ...payload,
    password: hashedPassword,
  });
};

export const login = async (email, password) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new AppError("Invalid email or password", STATUS_CODES.UNAUTHORIZED);
  }

  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", STATUS_CODES.UNAUTHORIZED);
  }

  await updateLastLogin(user._id);

  const payload = {
    userId: user._id,
    email: user.email,
    role: user.role,
  };

  const accessToken = generateAccessToken(payload);

  const refreshToken = generateRefreshToken(payload);

  await saveRefreshToken(user._id, refreshToken);

  return {
    accessToken,
    refreshToken,
  };
};

export const refresh = async (refreshToken) => {
  try {
    const decoded = verifyRefreshToken(refreshToken);

    const user = await findUserByEmail(decoded.email);

    if (!user || user.refreshToken !== refreshToken) {
      throw new AppError("Invalid refresh token", STATUS_CODES.UNAUTHORIZED);
    }

    const accessToken = generateAccessToken({
      userId: user._id,
      email: user.email,
      role: user.role,
    });

    return {
      accessToken,
    };
  } catch {
    throw new AppError("Invalid refresh token", STATUS_CODES.UNAUTHORIZED);
  }
};

export const logout = async (userId) => {
  await clearRefreshToken(userId);

  return null;
};

export const getCurrentUser = async (userId) => {
  return findUserById(userId);
};
