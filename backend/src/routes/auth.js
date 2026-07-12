const express=require('express');
const router=express.Router();
const bcrypt=require('bcrypt');
const {User}=require('../models/user');
const {validateSignupData,validateSigninData}=require('../utils/validation');

// signup
router.post("/signup", async (req, res, next) => {
  try {
    validateSignupData(req.body);

    const {
      firstName,
      lastName,
      email,
      password,
    } = req.body;

    const passwordHash = await bcrypt.hash(
      password,
      10
    );

    const user = await User.create({
      firstName,
      lastName,
      email,
      password: passwordHash,
    });

    const token = await user.getJWT();

    res.cookie("token", token, {
      expires: new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
      ),
      httpOnly: true,
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      user,
    });
  } catch (err) {
    next(err);
  }
});

 //signin
router.post("/login", async (req, res, next) => {
  try {
    const user = await validateSigninData(req.body);

    const token = await user.getJWT();

    res.cookie("token", token, {
      expires: new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
      ),
      httpOnly: true,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user,
    });
  } catch (err) {
    next(err);
  }
});

 //logout

 router.post("/logout",(req,res)=>{
 res.cookie("token",null,{
    maxAge:0
 }).status(200).json({
    success:true,
    message:"logout successfully"
 });
 });

 

 module.exports=router;