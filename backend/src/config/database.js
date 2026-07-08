const dotenv=require('dotenv');
dotenv.config();
const mongoose=require('mongoose');
const connectDB= async ()=>{
await mongoose.connect(process.env.MONGODB_URI);
}

module.exports=connectDB;
