const express=require('express');
const { userAuth } = require('../middleware/auth');
const{ConnectionRequest}=require('../models/connectionRequest');
const router=express.Router();

//connection Request sent 
router.post("/request/send/:status/:toUserId",userAuth,async (req,res,next)=>{
    try{ 
        const fromUserId=req.user._id;
        const toUserId=req.params.toUserId;
        const status=req.params.status;
        if(!(["ignored","interested"].includes(status)))
        {
            const error = new Error(" Invalid status type");
            error.name="requestError";
            throw error;
        }
            
        const toUser=await User.findById(toUserId);
        if(!touser)
        {
             const error = new Error("user not found");
            error.name="requestError";
            throw error;
        }

        const existingConnectionRequest=await ConnectionRequest.find({
            $or:[
                {fromUserId,toUserId},
                {toUserId:toUserId,fromUserId:toUserId},
                ]
       });
        if(existingConnectionRequest)
        {
            const error = new Error("connection request already exists");
            error.name="requestError";
            throw error;
        }
        
        const connectionRequest=new ConnectionRequest({
            fromUserId,
            toUserId,
            status,
        });
        const data=await connectionRequest.save();
         return res.status(200).json({
        success:true,
        message:data,
         });
        }
    catch(err)
    {
        next(err);
    }
});

module.exports=router;