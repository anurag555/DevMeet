const crypto = require("crypto");

const getRoomId = (
  userId,
  targetUserId
) => {
  return crypto
    .createHash("sha256")
    .update(
      [userId, targetUserId]
        .sort()
        .join("_")
    )
    .digest("hex");
};

module.exports = { getRoomId };