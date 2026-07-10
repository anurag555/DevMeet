const mongoose=require("mongoose");
const validator=require("validator");
const dotenv=require('dotenv');
const jwt = require("jsonwebtoken");
const bcrypt=require("bcrypt");
const userSchema = new mongoose.Schema({
  firstName: {
    trim: true,
    type: String,
    required: true,
    maxlength: 50,
  },
  lastName: {
    trim: true,
    type: String,
    required: true,
    maxlength: 50,
  },
  email: {
    trim: true,
    lowercase: true,
    type: String,
    required: true,
    unique: true,
    index: true,
    validate: {
      validator: validator.isEmail,
      message: "invalid email"
    }
  },
  password: {
    type: String,
    minlength: 8,
    required: true,
    select: false,
    validate: {
      validator: validator.isStrongPassword,
      message: "enter a strong password"
    }
  },
  age: {
    type: Number,
    min: 18
  },
  gender: {
    type: String,
    validate(value) {
      if (!["male", "female", "other"].includes(value)) {
        throw new Error("Gender Data is not Valid");
      }
    }
  },
  skills: {
  type: [String],
  validate: [
    {
      validator: (skills) => skills.length <= 50,
      message: "Maximum 50 skills allowed"
    },
    {
      validator: (skills) => skills.every(skill => skill.length <= 20),
      message: "Each skill must be at most 20 characters long"
    }
  ]
},
about:{
  type:String,
  maxlength:100
},
photoUrl: {
  type: String,
  validate: {
    validator: validator.isURL,
    message: "Please provide a valid profile photo URL"
  }
}
}
, { timestamps: true });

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