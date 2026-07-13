const express=require("express");
const { Chat } = require("../models/chat");
const {userAuth}=require('../middleware/auth');
const router=express.Router();
const {canChat} =require("../utils/chatAuth")

router.get(
  "/chat/:targetUserId",
  userAuth,
  async (req, res) => {
    try {
      
      const { targetUserId } = req.params;
      const userId = req.user._id;
        
       await canChat(userId, targetUserId);

      let chat = await Chat.findOne({
        participants: {
          $all: [userId, targetUserId],
        },
      }).populate({
        path: "messages.senderId",
        select: "firstName lastName",
      });

      if (!chat) {
        chat = new Chat({
          participants: [
            userId,
            targetUserId,
          ],
          messages: [],
        });

        await chat.save();
      }

      return res.status(200).json({
        success: true,
        data: chat,
      });
    } catch (err) {
      console.log(err);

      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
);

module.exports=router;