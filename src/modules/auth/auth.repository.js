// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\modules\auth\auth.repository.js

console.log("AUTH REPOSITORY LOADED");
import User from "../users/user.model.js";

export const findUserByEmail = async (email) => {
  return User.findOne({ email }).select("+password");
};

export const createUser = async (userData) => {
  return User.create(userData);
};

export const updateLastLogin = async (userId) => {
  return User.findByIdAndUpdate(
    userId,
    {
      lastLoginAt: new Date(),
    },
    {
      new: true,
    },
  );
};
