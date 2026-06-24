// C:\Users\Ankur\OneDrive\Desktop\Projects\Ankur_angularProjects\EMS\Backend\src\middleware\error.middleware.js

export const globalErrorHandler = (err, req, res, next) => {
  console.error(err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",

    errors: err.errors || [],
  });
};
