const jwt=require("jsonwebtoken")
const User=require("../models/user")

const authMiddleware=async(req,res,next)=>{

    try{

        const {token}=req.cookies
        if(!token){
            return res.status(400).json("no token")
        }
        const validToken=jwt.verify(token,"sid@123")
        if(!validToken){
            return res.status(400).json("invalid token")
        }
        const {_id}=validToken

        const validUser=await User.findById(_id)
        if(!validUser){
            return res.status(400).json("not a valid user")
            
        }

        req.user=validUser
        next()

    }
    catch(err){
        console.log(err);
        
    }
}

module.exports=authMiddleware