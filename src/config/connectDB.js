const mongoose=require("mongoose")

const connectDB=async()=>{
  
     await mongoose.connect("mongodb+srv://sidharthkk98:TR8H79NGg24RT06F@cluster0.fnp4px1.mongodb.net/")
}

module.exports=connectDB