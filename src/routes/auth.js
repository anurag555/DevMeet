const express=require('express');
const router=express.Router();
const bcrypt=require('bcrypt');
const {User}=require('../models/user');
const {validateSignupData,validateSigninData}=require('../utils/validation');

// signup
router.post("/signup", async (req,res,next)=>{
  try{
    //validation of req 
    validateSignupData(req.body);
    const{firstName,lastName,email,password}=req.body;
    //encrypt the password
   const passwordHash=await bcrypt.hash(password,10);
    
   
    await User.create({
      firstName,
      lastName,
       email,
      password:passwordHash
    });
    return res.status(201).json({
      success:true,
      message:"User created"
    });
  }catch(err){
    next(err);
  }
});

 //signin
 router.post("/login",async(req,res,next)=>{
  try{
    const token= await validateSigninData(req.body);
    
    res.cookie("token",token);
    return res.status(200).json({
      success:true,
      message:"login successfull"
    });
  }
  catch(err)
  {
    next(err);
  }
 });

 //logout

 module.exports=router;