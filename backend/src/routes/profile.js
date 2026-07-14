const express=require('express');
const router=express.Router();
const { userAuth } = require('../middleware/auth');
const {validateUpdateData}=require('../utils/validation');
const {User}=require('../models/user');
const validator = require("validator");
const bcrypt = require("bcrypt");


// view profile of the user
router.get("/profile/view",userAuth,async(req,res,next)=>{
  try{
   const user=req?.user;
   res.status(200).json({
  success: true,
  user: user,
});
  }
  catch(err)
  {
    next(err);
  }
});

// edit profile 

router.patch("/profile/edit",userAuth,async (req,res,next)=>{
  try{
     const user= await validateUpdateData(req);
    return res.status(200).json({
        success:true,
        user
    });
  }catch(err){
    next(err);
  }
});



//edit profile password

// edit profile password

router.patch(
  "/profile/password",
  userAuth,
  async (req, res, next) => {
    try {
      const {
        oldPassword,
        newPassword,
        confirmPassword,
      } = req.body;

      if (
        !oldPassword ||
        !newPassword ||
        !confirmPassword
      ) {
        const error = new Error(
          "All password fields are required"
        );
        error.name = "UpdateNotAllowedError";
        throw error;
      }

      if (newPassword !== confirmPassword) {
        const error = new Error(
          "New password and confirm password do not match"
        );
        error.name = "UpdateNotAllowedError";
        throw error;
      }

      const user = await User.findById(
        req.user._id
      ).select("+password");

      if (!user) {
        const error = new Error(
          "User not found"
        );
        error.name = "UpdateNotAllowedError";
        throw error;
      }

      const isPasswordValid =
        await user.validatePassword(
          oldPassword
        );

      if (!isPasswordValid) {
        const error = new Error(
          "Old password is incorrect"
        );
        error.name = "UpdateNotAllowedError";
        throw error;
      }

      if (oldPassword === newPassword) {
        const error = new Error(
          "New password must be different from old password"
        );
        error.name = "UpdateNotAllowedError";
        throw error;
      }

      if (
        !validator.isStrongPassword(
          newPassword
        )
      ) {
        const error = new Error(
          "New password is not strong enough"
        );
        error.name = "UpdateNotAllowedError";
        throw error;
      }

      const passwordHash =
        await bcrypt.hash(
          newPassword,
          10
        );

      user.password = passwordHash;

      await user.save();

      return res.status(200).json({
        success: true,
        message:
          "Password updated successfully",
      });
    } catch (err) {
      next(err);
    }
  }
);

module.exports=router;
