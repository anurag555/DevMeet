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

  const isPasswordValid =
    await user.validatePassword(password);

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password.");
    error.name = "ValidateSigninError";
    throw error;
  }

  return user;
};

const validateUpdateData=async(req)=>{
const ALLOWED_UPDATES = [
  "firstName",
  "lastName",
  "age",
  "gender",
  "about",
  "skills",
  "photoUrl",

  "college",
  "role",
  "location",
  "github",
  "linkedin",
  "isOpenToCollaborate",
];
  const isUpdateAllowed=Object.keys(req.body).every((k)=>ALLOWED_UPDATES.includes(k));
  if(!isUpdateAllowed){
    const error = new Error("Update not allowed");
    error.name = "UpdateNotAllowedError";
    throw error;}
    if(req.body.skills){
  const invalidSkill = req.body.skills.find(
    skill => skill.length > 20
  );

  if(invalidSkill){
    const error = new Error(
      "Each skill must be at most 20 characters"
    );
    error.name = "UpdateNotAllowedError";
    throw error;
  }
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
     if(req.body.age && req.body.age < 18){
  const error = new Error("Age must be at least 18");
  error.name = "UpdateNotAllowedError";
  throw error;
}

if(req.body.college && req.body.college.length > 100){
  const error = new Error("College cannot be more than 100 characters");
  error.name = "UpdateNotAllowedError";
  throw error;
}

if(req.body.role && req.body.role.length > 50){
  const error = new Error("Role cannot be more than 50 characters");
  error.name = "UpdateNotAllowedError";
  throw error;
}

if(req.body.location && req.body.location.length > 50){
  const error = new Error("Location cannot be more than 50 characters");
  error.name = "UpdateNotAllowedError";
  throw error;
}

  if(req.body.github && !validator.isURL(req.body.github)){
  const error = new Error("Invalid GitHub URL");
  error.name = "UpdateNotAllowedError";
  throw error;
}

if(req.body.linkedin && !validator.isURL(req.body.linkedin)){
  const error = new Error("Invalid LinkedIn URL");
  error.name = "UpdateNotAllowedError";
  throw error;
}

if(req.body.photoUrl && !validator.isURL(req.body.photoUrl)){
  const error = new Error("Invalid Photo URL");
  error.name = "UpdateNotAllowedError";
  throw error;
}
    const user = await User.findByIdAndUpdate(
      req?.user?._id,
      req.body,
      { new:true, runValidators:true }
    );
    if(!user){
  const error = new Error("User not found");
  error.name = "UpdateNotAllowedError";
  throw error;
}

    return user;
};
module.exports={
validateSignupData,
validateSigninData,
validateUpdateData
};