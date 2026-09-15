// Backend\src\middleware\rbac.middleware.js
import AppError from "../utils/app-error.js";
import { STATUS_CODES } from "../constants/status.constants.js";
import { MESSAGES } from "../constants/messages.constants.js";
import User from "../modules/users/user.model.js";

const requirePermission = (requiredPermission) => {
  return async (req, res, next) => {
    try {
      console.log("\n========== Permission Middleware ==========");
      console.log("Required Permission :", requiredPermission);
      console.log("Authenticated User ID :", req.user.userId);

      const user = await User.findById(req.user.userId).populate({
        path: "role",
        populate: {
          path: "permissions",
        },
      });

      console.log("\nUser Lookup Result:");
      console.log(user);

      if (!user) {
        console.log("❌ User not found in database.");
        return next(new AppError(MESSAGES.FORBIDDEN, STATUS_CODES.FORBIDDEN));
      }

      console.log("\nUser Details:");
      console.log({
        id: user._id,
        firstName: user.firstName,
        email: user.email,
      });

      if (!user.role) {
        console.log("❌ No role assigned to the user.");
        return next(new AppError(MESSAGES.FORBIDDEN, STATUS_CODES.FORBIDDEN));
      }

      console.log("\nRole Details:");
      console.log({
        id: user.role._id,
        name: user.role.name,
      });

      console.log("\nPermissions Attached to Role:");
      console.log(user.role.permissions);

      const permissionNames = user.role.permissions.map(
        (permission) => permission.name,
      );

      console.log("\nPermission Names:");
      console.log(permissionNames);

      const hasPermission = permissionNames.includes(requiredPermission);

      console.log("\nPermission Check:");
      console.log({
        requiredPermission,
        hasPermission,
      });

      if (!hasPermission) {
        console.log("❌ Authorization Failed: Permission not found.");
        return next(new AppError(MESSAGES.FORBIDDEN, STATUS_CODES.FORBIDDEN));
      }

      console.log("✅ Authorization Successful.");
      console.log("===========================================\n");

      next();
    } catch (error) {
      console.error("\n========== Permission Middleware Error ==========");
      console.error(error);
      console.error("===============================================\n");

      next(new AppError(MESSAGES.FORBIDDEN, STATUS_CODES.FORBIDDEN));
    }
  };
};

export default requirePermission;
