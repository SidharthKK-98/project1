const mongoose=require("mongoose")

const servicesSchema=new mongoose.Schema({

    nameOfService:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    }
},{timestamps:true})

module.exports=mongoose.model("services",servicesSchema)