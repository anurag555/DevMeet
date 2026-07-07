const express=require('express');
const router=express.Router();
const {User}=require("../models/user");
const { userAuth } = require('../middleware/auth');

// view profile of the user
router.get("/profile/view",userAuth,async(req,res,next)=>{
  try{
   const user=req?.user;
     return res.status(200).json({
      success:true,
      message:user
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
      const ALLOWED_UPDATES=["photoUrl","about","gender","age","skills"];
  const isUpdateAllowed=Object.keys(req.body).every((k)=>ALLOWED_UPDATES.includes(k));
  if(!isUpdateAllowed){
    const error = new Error("Update not allowed");
    error.name = "UpdateNotAllowedError";
    throw error;}
    if(req?.body?.skills?.length>50){
      const error=new Error("Update not allowed cannot add more than 50 skills ");
      error.name="UpdateNotAllowedError";
      throw error;
    }
    const user = await User.findByIdAndUpdate(
      req?.user?._id,
      req.body,
      { new:true, runValidators:true }
    );

    if(!user)
      return res.status(404).json({message:"Not found"});

    return res.json(user);
  }catch(err){
    next(err);
  }
});


//edit profile password

module.exports=router;