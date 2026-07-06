const express = require("express");
const app = express();

//used as a middle ware to parse Json bodies
app.use(express.json());

const userAuth=(req,res,next)=>{
    const token="xyzp";
    if(token==="xyz")
    {
        console.log("valid");
        next();
    }
    res.status(401).send("unauthorized access");
}
module.exports={userAuth};