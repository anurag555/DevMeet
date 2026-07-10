const jwt = require("jsonwebtoken");
const { User } = require("../models/user");

const userAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    // Check if token exists
    if (!token) {
      const error = new Error("Please login first");
      error.name = "AuthError";
      throw error;
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_KEY
    );

    // Find user
    const user = await User.findById(decoded._id);

    if (!user) {
      const error = new Error("User not found");
      error.name = "AuthError";
      throw error;
    }

    // Attach user to request
    req.user = user;

    next();
  } catch (err) {
    // Convert JWT errors into AuthError
    if (
      err.name === "JsonWebTokenError" ||
      err.name === "TokenExpiredError"
    ) {
      err.name = "AuthError";
      err.message = "Authentication failed";
    }

    next(err);
  }
};

module.exports = { userAuth };