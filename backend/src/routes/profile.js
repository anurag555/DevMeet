const express=require('express');
const router=express.Router();
const { userAuth } = require('../middleware/auth');
const {validateUpdateData}=require('../utils/validation');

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
     const user= await validateUpdateData(req);
    return res.status(200).json({
        success:true,
        message:user
    });
  }catch(err){
    next(err);
  }
});


//edit profile password

module.exports=router;