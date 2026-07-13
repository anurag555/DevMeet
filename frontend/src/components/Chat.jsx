import { useParams } from "react-router";
import { useEffect, useRef, useState } from "react";
import { IoSend } from "react-icons/io5";
import { createSocketConnection } from "../utils/socket";
import { useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
const Chat = () => {
  const { targetUserId } = useParams();

  const user = useSelector((store) => store.user);
  const userId = user?._id;
  const firstName = user?.firstName;
  const lastName=user?.lastName;
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  



const fetchChatMessages = async () => {
  try {
   
    
     

    const res = await axios.get(
      `${BASE_URL}/chat/${targetUserId}`,
      {
        withCredentials: true,
      }
    );
    const chat = res.data.data;
    setMessages(
      chat.messages.map((msg) => ({
        _id: msg._id,
    text: msg.text,
    senderId: msg.senderId._id,
    firstName: msg.senderId.firstName,
    lastName: msg.senderId.lastName,
    createdAt: msg.createdAt,
    updatedAt: msg.updatedAt,
      }))
    );
  } catch (err) {
    console.log(err);
  }
};
   
    useEffect(() => {
  if (!targetUserId) return;

  fetchChatMessages();
}, [targetUserId]);

useEffect(() => {
  bottomRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [messages]);

  useEffect(() => {
    if (!userId) return;

    socketRef.current = createSocketConnection();
    

    socketRef.current.emit("joinChat", {
      firstName,
      userId,
      targetUserId,
    });

    socketRef.current.on(
  "messageReceived",
  ({
    senderId,
    senderName,
    senderLastName,
    text,
    createdAt,
    updatedAt,
  }) => {
    setMessages((prev) => [
      ...prev,
      {
        _id: Date.now() + Math.random(),
        senderId,
        firstName: senderName,
        lastName: senderLastName,
        text,
        createdAt,
        updatedAt,
      },
    ]);
  }
  
);




    return () => {
  socketRef.current?.off("messageReceived");
  socketRef.current?.disconnect();
    };
  }, [firstName, userId, targetUserId]);

   

  const handleSend = () => {
    if (!newMessage.trim()) return;

    socketRef.current.emit("sendMessage", {
      firstName,
      lastName,
      userId,
      targetUserId,
      text: newMessage,
    });

    setNewMessage("");
  };

  return (
    <div className="min-h-screen bg-[#071226] p-4">

      <div className="max-w-4xl mx-auto h-[85vh] bg-[#0f172a] border border-slate-700 rounded-3xl flex flex-col overflow-hidden">

        {/* Header */}

        <div className="border-b border-slate-700 px-6 py-4 flex items-center gap-4">

          <div className="avatar">
            <div className="w-12 rounded-full">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1144/1144760.png"
                alt="user"
              />
            </div>
          </div>

          <div>
            <h2 className="text-white font-semibold">
              Developer Chat
            </h2>

            <p className="text-slate-400 text-sm">
              Chat Room
            </p>
          </div>

        </div>

        {/* Messages */}

        <div className="flex-1 overflow-y-auto p-6 space-y-4">

          {messages.length === 0 && (
            <div className="h-full flex items-center justify-center text-slate-500">
              Start the conversation 👋
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`chat ${
                msg.senderId === userId
                  ? "chat-end"
                  : "chat-start"
              }`}
            >
              <div className="chat-header text-xs text-slate-400 mb-1">
                {msg.firstName}
              </div>

              <div
                className={`chat-bubble ${
                  msg.senderId === userId
                    ? "chat-bubble-primary"
                    : ""
                }`}
              >
                {msg.text}
              </div>
              <div className="chat-footer opacity-50 text-xs">
  {new Date(msg.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}
</div>

            </div>
            
          ))}
              <div ref={bottomRef}></div>
          

        </div>

        {/* Input */}

        <div className="border-t border-slate-700 p-4">

          <div className="flex gap-3">

            <input
              type="text"
              placeholder="Type a message..."
              className="input input-bordered flex-1 bg-slate-800 border-slate-700"
              value={newMessage}
              onChange={(e) =>
                setNewMessage(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSend();
                }
              }}
            />

            <button
              className="btn btn-primary"
              onClick={handleSend}
            >
              <IoSend size={20} />
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Chat;