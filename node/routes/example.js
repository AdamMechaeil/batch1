const express = require("express");
const Student = require("../models/students");
const exampleRouter = express.Router();


exampleRouter.get("/getstudents",async(req,res)=>{
    try {
       const students = await Student.find();
       res.send(students); 
    } catch (error) {
        console.log(error);
    }
})

exampleRouter.post("/addStudent",async(req,res)=>{
   
    await Student.create(req.body);

    res.send("Added")
})


exampleRouter.put("/updateStudent/:id",async(req,res)=>{
    const {id} = req.params;
    await Student.findByIdAndUpdate(id,req.body)
    res.send("Updated")
})


module.exports = exampleRouter;
