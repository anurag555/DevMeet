const express = require("express");
const{userAuth}=require("./middleware/auth");
const{User}=require('./models/user');
const cookieParser=require('cookie-parser');
const connectDB=require("./config/database");
const {errorMiddleware}=require("./middleware/errorMiddleware");
const authRouter =require('./routes/auth');
const profileRouter=require('./routes/profile');
const requestRouter=require('./routes/request');
const app = express();


//used as a middle ware to parse Json bodies
app.use(express.json()); 
// used as a middleware to parse the cookies 
app.use(cookieParser());

app.use("/",authRouter);
app.use("/",profileRouter);
app.use("/",requestRouter);






// get all users
app.get("/users", userAuth,async (req,res,next)=>{
  try{
    const users = await User.find();

    return res.status(200).json({
      success:true,
      data:users
    })
  }catch(err){
    next(err);
  }
});


// get single user
app.get("/users/:id", async (req,res,next)=>{
  try{
    const user = await User.findById(req.params.id);

    if(!user)
      return res.status(404).json({message:"Not found"});

    return res.json(user);
  }catch(err){
    next(err);
  }
});


// update


// delete
app.delete("/users/:id", async (req,res,next)=>{
  try{
    const user = await User.findByIdAndDelete(req.params.id);

    if(!user)
      return res.status(404).json({message:"Not found"});
    return res.json({message:"Deleted"});
  }catch(err){
    next(err)
  }
})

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


