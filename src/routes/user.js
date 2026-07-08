const express=require('express');
const { userAuth } = require('../middleware/auth');
const { ConnectionRequest } = require('../models/connectionRequest');
const router=express.Router();

const USER_SAFE_DATA="firstName lastName age gender about skills";

//get all the pending connection requests of the logged in user 

router.get("/user/requests",userAuth,async (req,res,next)=>{
    try{
          const loggedInUser=req.user;
          const connertionRequests=await ConnectionRequest.find({
            toUserId:loggedInUser._id,
            status:"interested"
          }).populate("fromUserId",USER_SAFE_DATA);
          const data=connertionRequests.map((row)=>row.fromUserId)
       return  res.status(200).json({
         success:true,
         message:"connection requests are ",data
        });
    }
    catch(err){
        next(err);
    }
});

// all the connection of logged in user 

router.get("/user/connections",userAuth,async(req,res,next)=>{
    try{
          const loggedInUser=req.user;
          const connectionRequests= await ConnectionRequest.find({
            $or:[
            {toUserId:loggedInUser._id,status:"accepted"},
            {fromUserId:loggedInUser.id,status:"accepted"},
            ],
          }).populate("fromUserId",USER_SAFE_DATA).populate("toUserId",USER_SAFE_DATA);

          const data= connectionRequests.map((row)=>
                 {
                    if(row.fromUserId._id.toString()===loggedInUser._id.toString()) 
                        return row.toUserId;
                    return row.fromUserId;
                });

          res.status(200).json({
             success:true,
             message:"all the connections",data
          });
    } 
    catch(err)
    {
        next(err);
    }
});



module.exports=router;