const express=require('express');
const { userAuth } = require('../middleware/auth');
const router=express.Router();

//connection Request sent 
router.post("/request/send",userAuth,(req,res,next)=>{
    try{ res.status(200).json({
      success:true,
      message:user
    });}
    catch(err)
    {
        next(err);
    }
});

module.exports=router;