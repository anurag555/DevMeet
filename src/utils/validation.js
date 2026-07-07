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

const validateUpdateData=async(req)=>{
 const ALLOWED_UPDATES=["firstName","lastName","photoUrl","about","gender","age","skills"];
  const isUpdateAllowed=Object.keys(req.body).every((k)=>ALLOWED_UPDATES.includes(k));
  if(!isUpdateAllowed){
    const error = new Error("Update not allowed");
    error.name = "UpdateNotAllowedError";
    throw error;}
    if(req.body.skills && req?.body?.skills?.length>50){
      const error=new Error("Update not allowed cannot add more than 50 skills ");
      error.name="UpdateNotAllowedError";
      throw error;
    }
    if(req.body.firstName && req?.body?.firstName?.length>50){
      const error=new Error("first name cannot be more than 50 characters");
      error.name="UpdateNotAllowedError";
      throw error;
    }
     if(req.body.lastName && req?.body?.lastName?.length>50){
      const error=new Error("last name cannot be more than 50 characters");
      error.name="UpdateNotAllowedError";
      throw error;
    }
     if(req.body.about && req?.body?.about?.length>100){
      const error=new Error("about cannot be more than 100 characters");
      error.name="UpdateNotAllowedError";
      throw error;
    }
     if(req.body.gender && !(["male","female","other"].includes(req?.body?.gender))){
      const error=new Error("gender data is not valid");
      error.name="UpdateNotAllowedError";
      throw error;
    }
    const user = await User.findByIdAndUpdate(
      req?.user?._id,
      req.body,
      { new:true, runValidators:true }
    );
    if(!user)
      {const errot=new Error("user not found");
      error.name="UpdateNotAllowedError";
      throw error;}

    return user;
};
module.exports={
validateSignupData,
validateSigninData,
validateUpdateData
};