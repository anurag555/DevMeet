const{ConnectionRequest}=require('../models/connectionRequest');
const canChat = async (
  userId,
  targetUserId
) => {
  const connection =
    await ConnectionRequest.findOne({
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

  if (!connection) {
    const error = new Error(
      "You can only chat with connections"
    );
    error.name = "AuthError";
    throw error;
  }
};
module.exports={canChat};