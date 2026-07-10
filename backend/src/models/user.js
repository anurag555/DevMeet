const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: validator.isEmail,
        message: "Invalid email",
      },
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },

    photoUrl: {
      type: String,
      default:
        "https://cdn-icons-png.flaticon.com/512/149/149071.png",
      validate: {
        validator: validator.isURL,
        message: "Invalid photo URL",
      },
    },

    age: {
      type: Number,
      min: 18,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },

    about: {
      type: String,
      maxlength: 250,
      default: "",
    },

    skills: {
      type: [String],
      default: [],
      validate: [
        {
          validator: (skills) => skills.length <= 20,
          message: "Maximum 20 skills allowed",
        },
        {
          validator: (skills) =>
            skills.every((skill) => skill.length <= 30),
          message: "Each skill must be at most 30 characters",
        },
      ],
    },

    role: {
      type: String,
      maxlength: 50,
      default: "Developer",
    },

    college: {
      type: String,
      maxlength: 100,
      default: "",
    },

    location: {
      type: String,
      maxlength: 100,
      default: "India",
    },

    github: {
      type: String,
      default: "",
      validate: {
        validator: (url) =>
          !url || validator.isURL(url),
        message: "Invalid GitHub URL",
      },
    },

    linkedin: {
      type: String,
      default: "",
      validate: {
        validator: (url) =>
          !url || validator.isURL(url),
        message: "Invalid LinkedIn URL",
      },
    },

    isOpenToCollaborate: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

userSchema.methods.getJWT=async function (){
  const user=this;
  const token=await jwt.sign({_id:user._id},process.env.JWT_KEY,{
  expiresIn:'7d'
  });
  return token;
};

userSchema.methods.validatePassword=async function(passwordInputByUser){
  const user=this;
  const passwordHash=user.password;
    const isPasswordValid = await bcrypt.compare(
      passwordInputByUser,
      passwordHash
    );
    return isPasswordValid;
};



const User=mongoose.model("User",userSchema);
module.exports={User};