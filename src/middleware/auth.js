const jwt = require("jsonwebtoken");
const { User } = require("../models/user");

const userAuth = async (req, res, next) => {
  try {
    const decoded = jwt.verify(
      req.cookies.token,
      process.env.JWT_KEY
    );
    const user = await User.findById(decoded._id);
    if (!user) {
      const error = new Error("Authentication failed.");
      error.name = "AuthError";
      throw error;
    }

    req.user = user;

    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { userAuth };