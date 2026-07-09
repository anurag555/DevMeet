const express = require("express");
const cors=require("cors");
const cookieParser=require('cookie-parser');
const connectDB=require("./config/database");
const {errorMiddleware}=require("./middleware/errorMiddleware");
const authRouter =require('./routes/auth');
const profileRouter=require('./routes/profile');
const requestRouter=require('./routes/request');
const userRouter=require('./routes/user');

const app = express();

app.use(cors({origin: 'http://localhost:5173',
  credentials:true, }));
//used as a middle ware to parse Json bodies
app.use(express.json()); 
// used as a middleware to parse the cookies 
app.use(cookieParser());

app.use("/",authRouter);
app.use("/",profileRouter);
app.use("/",requestRouter);
app.use("/",userRouter);
app.use(errorMiddleware);

connectDB().then(()=>{
    console.log("Database Connected Successfully");
    app.listen(3000, () => {
    console.log("Server running on port 3000");
});
})
.catch((err)=>{
    console.error("Database cannot be connected",err);
});


