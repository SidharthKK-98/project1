const express=require("express")
const authRoute=express.Router()
const User=require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")


authRoute.post("/api/auth/register",async(req,res)=>{
    try{

        const{name,email,password,role}=req.body
        const encryptedPassword=await bcrypt.hash(password,10)

        const existingUser=await User.findOne({email})
        if(existingUser){
            return res.status(400).json({message:"email is already existing"})
        }
        const user=new User({
            name,
            email,
            password:encryptedPassword,
            role
        })

        await user.save()

        res.status(200).json({message:"user saved successfully"})



    }
    catch(err){
        console.log(err);
        
    }
})

authRoute.post("/api/auth/login",async(req,res)=>{
    try{

        const{email,password}=req.body

        const user=await User.findOne({email})
        if(!user){
            return res.status(400).json("no user found")
        }

        const encryptedPassword=user.password
        
        const isPasswordValid=await bcrypt.compare(password,encryptedPassword)
        if(!isPasswordValid){
            return res.status(400).json("invalid password")
        }
        else{

            const token=jwt.sign({_id:user._id},"sid@123",{expiresIn:"7d"})
            res.cookie("token",token)

            res.status(200).json({message:"login successfull",user})

        }

    }
    catch(err){
        console.log(err);
        
    }
})

module.exports=authRoute