const express = require("express");
const cors=require("cors");
const cookieParser=require('cookie-parser');
const connectDB=require("./config/database");
const {errorMiddleware}=require("./middleware/errorMiddleware");
const authRouter =require('./routes/auth');
const profileRouter=require('./routes/profile');
const requestRouter=require('./routes/request');
const userRouter=require('./routes/user');
const chatRouter=require('./routes/chat');
const path = require("path");
const http=require("http");
const initializeSocket = require("./utils/socket");


const app = express();

app.use(cors({origin: 'http://localhost:5173',
  credentials:true, }));
//used as a middle ware to parse Json bodies
app.use(express.json()); 
// used as a middleware to parse the cookies 
app.use(cookieParser());

app.use("/api", authRouter);
app.use("/api", profileRouter);
app.use("/api", requestRouter);
app.use("/api", userRouter);
app.use("/api", chatRouter);


const frontendPath = path.join(__dirname, "../../frontend/dist");

app.use(express.static(frontendPath));

app.use((req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.use(errorMiddleware);
const server=http.createServer(app);
initializeSocket(server);


connectDB().then(()=>{
    console.log("Database Connected Successfully");
    server.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
})
.catch((err)=>{
    console.error("Database cannot be connected",err);
});


