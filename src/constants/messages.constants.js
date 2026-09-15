// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\constants\messages.constants.js

const MESSAGES = {
  // Generic
  SUCCESS: "Success",

  SERVER_ERROR: "Internal Server Error",
  NOT_FOUND: "Resource Not Found",
  VALIDATION_ERROR: "Validation Failed",
  UNAUTHORIZED: "Unauthorized",
  FORBIDDEN: "Forbidden",

  // Health
  HEALTH_CHECK_SUCCESS: "EMS API is running successfully",

  // Roles
  ROLE_CREATED: "Role created successfully.",
  ROLE_UPDATED: "Role updated successfully.",
  ROLE_DELETED: "Role deleted successfully.",
  ROLES_FETCHED: "Roles fetched successfully.",
  ROLE_FETCHED: "Role fetched successfully.",
  ROLE_ALREADY_EXISTS: "Role already exists.",
  ROLE_NOT_FOUND: "Role not found.",

  // Permissions
  PERMISSION_CREATED: "Permission created successfully.",
  PERMISSION_UPDATED: "Permission updated successfully.",
  PERMISSION_DELETED: "Permission deleted successfully.",
  PERMISSIONS_FETCHED: "Permissions fetched successfully.",
  PERMISSION_FETCHED: "Permission fetched successfully.",
  PERMISSION_ALREADY_EXISTS: "Permission already exists.",
  PERMISSION_NOT_FOUND: "Permission not found.",

  // Role-Permission Assignments
  ROLE_PERMISSION_ASSIGNED: "Permission assigned to role successfully.",
  ROLE_PERMISSION_REVOKED: "Permission revoked from role successfully.",

  // Users
  USER_CREATED: "User created successfully.",
  USER_UPDATED: "User updated successfully.",
  USER_DELETED: "User deleted successfully.",
  USERS_FETCHED: "Users fetched successfully.",
  USER_FETCHED: "User fetched successfully.",
  USER_ALREADY_EXISTS: "User already exists.",
  USER_NOT_FOUND: "User not found.",
  USER_ROLE_ASSIGNED: "Role assigned to user successfully.",
};

export { MESSAGES };
export default MESSAGES;
