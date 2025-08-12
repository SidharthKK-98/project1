const express=require("express")
const authMiddleware = require("../middlewares/authmiddleware")
const User=require("../models/user")
const Services=require("../models/services")

const managmentRoute=express.Router()

managmentRoute.get("/api/users",authMiddleware,async(req,res)=>{
    try{
        const role=req.user.role
        const loggedUser_Id=req.user._id
        const password=req.user.password
        if(role!="admin"){
            return res.status(400).json("not admin")
        }
        const users=await User.find({
            _id:{$ne:loggedUser_Id}
        }).select(-password)
        res.status(200).json(users)
    }
    catch(err){
        console.log(err);
        
    }
})

managmentRoute.post("/api/services",authMiddleware,async(req,res)=>{

    try{

       const {  nameOfService, description,price}=req.body
            const role=req.user.role

            if(role!="admin"){
                return res.status(400).json("not admin")
            } 

            const newService= new Services({
                nameOfService,
                description,
                price
            })

           const data= await newService.save()

            res.status(200).json({message:"service saved",data})

    }
    catch(err){
        console.log(err);
        
    }
})

managmentRoute.get("/api/services",authMiddleware,async(req,res)=>{
    try{
            const allServices=await Services.find()
            res.status(200).json(allServices)

    }
    catch(err){
        console.log(err);
        
    }
})

managmentRoute.put("/api/services/:id",authMiddleware,async(req,res)=>{

    try{
       const {  nameOfService, description,price}=req.body

        const role=req.user.role

            if(role!="admin"){
                return res.status(400).json("not admin")
            } 
            const _id=req.params.id
            const validService=await Services.findById(_id)
            if(!validService){
                return res.status(400).json("no services found")
            }

        validService.nameOfService = nameOfService || Services.nameOfService;
        validService.description = description || Services.description;
        validService.price = price || Services.price;

        const updatedService = await validService.save();

        res.status(200).json({message:"service updated",updatedService})

            

    }
    catch(err){
        console.log(err);
        
    }
})

managmentRoute.delete("/api/services/:id",authMiddleware,async(req,res)=>{

    try{

        const role=req.user.role

            if(role!="admin"){
                return res.status(400).json("not admin")
            } 
            const _id=req.params.id
            const validService=await Services.findById(_id)
            if(!validService){
                return res.status(400).json("no services found")
            }

       

        const deletedService = await Services.findByIdAndDelete(_id);

        res.status(200).json({message:"service deleted",deletedService})

            

    }
    catch(err){
        console.log(err);
        
    }
})

module.exports=managmentRoute