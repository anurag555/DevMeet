const {User}=require("../models/user");
const validator = require("validator");
const dotenv=require("dotenv");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcrypt");



const validateSignupData = (data) => {
  const { firstName, lastName, email, password } = data;

  if (!firstName || !lastName) {
    const error = new Error("First name and last name are required.");
    error.name = "ValidateSignupError";
    throw error;
  }

  if (!validator.isEmail(email)) {
    const error = new Error("Please provide a valid email address.");
    error.name = "ValidateSignupError";
    throw error;
  }

  if (!validator.isStrongPassword(password)) {
    const error = new Error(
      "Password must contain at least 8 characters one uppercase letter, one lowercase letter, one number, and one special character."
    );
    error.name = "ValidateSignupError";
    throw error;
  }
};

const validateSigninData = async (data) => {
  const { email, password } = data;

  if (!validator.isEmail(email)) {
    const error = new Error("Invalid email or password.");
    error.name = "ValidateSigninError";
    throw error;
  }

  const user = await User.findOne({ email })
    .select("+password");

  if (!user) {
    const error = new Error("Invalid email or password.");
    error.name = "ValidateSigninError";
    throw error;
  }

  const isPasswordValid = await user.validatePassword(password);

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password.");
    error.name = "ValidateSigninError";
    throw error;
  }
  const token= await user.getJWT();
  return token;  
};
module.exports={
validateSignupData,
validateSigninData
};