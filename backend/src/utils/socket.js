const { Chat } = require('../models/chat');
const {getRoomId}=require('../utils/chat');
const {canChat}=require('../utils/chatAuth');
const socket=require("socket.io");
const initializeSocket=(server)=>{
    const io=socket(server,{
    cors:{
        origin:"http://localhost:3000",
    },
});

io.on("connection",(socket)=>{
   
    //handle events
    socket.on("joinChat",async ({firstName,userId,targetUserId})=>{
      await canChat(userId, targetUserId);
      const roomId=getRoomId(userId,targetUserId);
      socket.join(roomId);
   
    });

    socket.on("sendMessage",async ({firstName,lastName,userId,targetUserId,text})=>{
      const roomId=getRoomId(userId,targetUserId);
   

      try{
        let chat=await Chat.findOne({
            participants:{$all:[userId,targetUserId]},
        });

        if(!chat){
            chat= new Chat({
                participants:[userId,targetUserId],
                messages:[],
            });
        }
          chat.messages.push({
            senderId:userId,
            text,
          });
          await chat.save();


            io.to(roomId).emit("messageReceived", {
     senderId: userId,
     senderName: firstName,
     senderLastName:lastName,
     text,
     createdAt: new Date(),
});
      }
      catch(err)
      {
        console.log(err);
      }
    
    });




    socket.on("disconnect",()=>{

    });


});
};
module.exports=initializeSocket;

