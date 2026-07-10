const errorMiddleware = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  console.error("ERROR:", err);

  // ====================
  // Signup Errors
  // ====================
  if (err.name === "ValidateSignupError") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // ====================
  // Signin Errors
  // ====================
  if (err.name === "ValidateSigninError") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // ====================
  // Authentication Errors
  // ====================
  if (
    err.name === "AuthError" ||
    err.name === "JsonWebTokenError" ||
    err.name === "TokenExpiredError"
  ) {
    return res.status(401).json({
      success: false,
      message: err.message || "Authentication failed",
    });
  }

   //password change error 

   if (err.name === "PasswordChangeError") {
  return res.status(400).send(err.message);
}




  // ====================
  // Connection Request Errors
  // ====================
  if (err.name === "requestError") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // ====================
  // Connection Review Errors
  // ====================
  if (err.name === "reviewError") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // ====================
  // Update Errors
  // ====================
  if (err.name === "UpdateNotAllowedError") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // ====================
  // Mongoose Validation
  // ====================
  if (err.name === "ValidationError") {
    const errors = {};

    for (const key in err.errors) {
      errors[key] = err.errors[key].message;
    }

    return res.status(400).json({
      success: false,
      errors,
    });
  }

  // ====================
  // Duplicate Key Error
  // ====================
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];

    return res.status(400).json({
      success: false,
      message: `${field} already exists`,
    });
  }

  // ====================
  // Invalid Mongo ObjectId
  // ====================
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
    });
  }

  ///

  // ====================
  // Default Error
  // ====================
  return res.status(500).json({
    success: false,
    message: err.message || "Internal server error",
  });
};

module.exports = { errorMiddleware };