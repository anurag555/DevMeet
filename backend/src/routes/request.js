const express=require('express');
const { userAuth } = require('../middleware/auth');
const {User}=require('../models/user');
const{ConnectionRequest}=require('../models/connectionRequest');
const router=express.Router();

//connection Request sent 
router.post("/request/send/:status/:toUserId",userAuth,async (req,res,next)=>{
    try{ 
        const fromUserId=req.user._id;
        const toUserId=req.params.toUserId;
        const status=req.params.status;
        //only two states ignored or interested 
        
        if(!(["ignored","interested"].includes(status)))
        {
            const error = new Error(" Invalid status type");
            error.name="requestError";
            throw error;
        }
            
        const toUser=await User.findById(toUserId);
        if(!toUser)
        {
             const error = new Error("user not found");
            error.name="requestError";
            throw error;
        }

        const existingConnectionRequest=await ConnectionRequest.findOne({
            $or:[
                {fromUserId,toUserId},
                { fromUserId: toUserId,
                 toUserId: fromUserId},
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
        message: "Connection request sent successfully.",
    data});
        }
    catch(err)
    {
        next(err);
    }
});
//connection request review 

router.post(
  "/request/review/:status/:requestId",
  userAuth,
  async (req, res, next) => {
    try {
      const loggedInUser = req.user;
      const { status, requestId } = req.params;

      // Only accepted or rejected allowed
      if (!["accepted", "rejected"].includes(status)) {
        const error = new Error("Invalid status.");
        error.name = "reviewError";
        throw error;
      }

      // Find the pending request
      const connectionRequest = await ConnectionRequest.findOne({
        _id: requestId,
        toUserId: loggedInUser._id,
        status: "interested",
      });

      if (!connectionRequest) {
        return res.status(404).json({
          success: false,
          message: "Connection request not found.",
        });
      }

      // Update status
      connectionRequest.status = status;

      const data = await connectionRequest.save();

      return res.status(200).json({
        success: true,
        message: `Connection request ${status}.`,
        data,
      });
    } catch (err) {
      next(err);
    }
  }
);


module.exports=router;