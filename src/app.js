const express = require("express");
const{userAuth}=require("./middleware/auth");
const {validateSignupData, validateSigninData}=require("./utils/validation");
const bcrypt=require("bcrypt");
const jwt=require('jsonwebtoken');
const cookieParser=require('cookie-parser');
const connectDB=require("./config/database");
const {User}=require("./models/user");
const {errorMiddleware}=require("./middleware/errorMiddleware");
const app = express();


//used as a middle ware to parse Json bodies
app.use(express.json()); 
// used as a middleware to parse the cookies 
app.use(cookieParser());

// signup
app.post("/users", async (req,res,next)=>{
  try{
    //validation of req 
    validateSignupData(req.body);
    const{firstName,lastName,email,password}=req.body;
    //encrypt the password
   const passwordHash=await bcrypt.hash(password,10);
    
   
    await User.create({
      firstName,
      lastName,
       email,
      password:passwordHash
    });
    return res.status(201).json({
      success:true,
      message:"User created"
    });
  }catch(err){
    next(err);
  }
});

 //signin
 app.post("/users/login",async(req,res,next)=>{
  try{
    const token= await validateSigninData(req.body);
    
    res.cookie("token",token);
    return res.status(200).json({
      success:true,
      message:"login successfull"
    });
  }
  catch(err)
  {
    next(err);
  }
 });

// get profile 
app.get("/profile",userAuth,async(req,res,next)=>{
  try{
   const user=req?.user;
     return res.status(200).json({
      success:true,
      message:user
    });
  }
  catch(err)
  {
    next(err);
  }
});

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
app.patch("/users/:id", async (req,res,next)=>{

  try{
      const ALLOWED_UPDATES=["photoUrl","about","gender","age"];
  const isUpdateAllowed=Object.keys(req.body).every((k)=>ALLOWED_UPDATES.includes(k));
  if(!isUpdateAllowed){
    const error = new Error("Update not allowed");
    error.name = "UpdateNotAllowedError";
    throw error;}
    if(req?.body?.skills?.length>50){
      const error=new Error("Update not allowed cannot add more than 50 skills ");
      error.name="UpdateNotAllowedError";
      throw error;
    }
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new:true, runValidators:true }
    );

    if(!user)
      return res.status(404).json({message:"Not found"});

    return res.json(user);
  }catch(err){
    next(err);
  }
});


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


