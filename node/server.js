const express = require("express");
const exampleRouter = require("./routes/example");
const { default: mongoose } = require("mongoose");

async function connectDB(){
    try {
        
        const connect= await mongoose.connect("mongodb+srv://simplycleverdev_db_user:adam1234@cluster0.zbx6idw.mongodb.net/")
        if(connect){
            console.log("Mongo is conencted")
        }

    } catch (error) {
        console.log(error);
        
    }
}


connectDB()

const app = express();
app.use(express.json())
app.get("/",(req,res)=>{
    res.send("Hello")
})


app.use("/example",exampleRouter)

app.listen(8000,()=>{
    console.log("Server is running");
    
})
