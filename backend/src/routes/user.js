const express=require('express');
const { userAuth } = require('../middleware/auth');
const {User}=require('../models/user');
const { ConnectionRequest } = require('../models/connectionRequest');
const {canChat} =require('../utils/chatAuth');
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
          const data=connertionRequests.map((request)=>({
    requestId: request._id,
    status: request.status,
    user: request.fromUserId,
  }));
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


//feed api 

router.get("/feed",userAuth,async(req,res,next)=>{
try{
       const loggedInUser=req.user;

       // pagination logic 

       const page=parseInt(req.query.page)||1;
       let limit=parseInt(req.query.limit)||10;
       limit=limit>50?50:limit;
       const skip=(page-1)*limit;


       // all the connection request that logged in user sent or received
       const connectionRequest=await ConnectionRequest.find({
        $or:[{fromUserId:loggedInUser},
            {toUserId:loggedInUser}
        ]
       }).select("fromUserId toUserId");

       //user hidden from the feed
       const hideUserFromFeed=new Set();
       connectionRequest.forEach((req)=>{
        hideUserFromFeed.add(req.fromUserId.toString());
        hideUserFromFeed.add(req.toUserId.toString());
       });

       //hide all the users that are present in the set or 
       //find all users who are not present in the set converted to array 
       // if the user Id is not logged in user Id

       const user=await User.find({
        $and:
        [
        {_id:{$nin:Array.from(hideUserFromFeed)}},
        {_id:{$ne:loggedInUser._id}},
        ]
       }).select(USER_SAFE_DATA).skip(skip).limit(limit);
       res.status(200).json({
        success:true,
        user
       });

}catch(err)
{
    next(err);
}
});

//delete the connection of logged in user 
router.delete(
  "/connection/:targetUserId",
  userAuth,
  async (req, res, next) => {
    try {
      const userId = req.user._id;
      const { targetUserId } = req.params;

      await canChat(userId, targetUserId);

      await ConnectionRequest.findOneAndDelete({
        $or: [
          {
            fromUserId: userId,
            toUserId: targetUserId,
            status: "accepted",
          },
          {
            fromUserId: targetUserId,
            toUserId: userId,
            status: "accepted",
          },
        ],
      });

      return res.status(200).json({
        success: true,
        message: "Connection removed",
      });
    } catch (err) {
      next(err);
    }
  }
);



module.exports=router;