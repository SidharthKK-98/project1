const express=require("express")

const app=express()

const connectDB=require("./config/connectDB")
const cookie=require("cookie-parser")
app.use(express.json())
app.use(cookie())
const authRoute=require("../src/routes/auth")
const managmentRoute = require("./routes/managment")

app.use("/",authRoute)
app.use("/",managmentRoute)


connectDB().then(()=>{
    console.log("database connected successfully")

    app.listen(3000,()=>{
    console.log("server is running on port 3000");
    
})
}
).catch((err)=>{
    console.log(err);
    
})
