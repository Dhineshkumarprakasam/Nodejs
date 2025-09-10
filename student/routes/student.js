const express = require("express");
const router = express.Router();
const path = require("path");
const Student = require(path.join(__dirname,'../models/Student'));

router.get("/",(req,res)=>{
    console.log();
    res.sendFile(path.join(__dirname,"../templates/index.html"));
});

router.post("/add_student",async (req,res)=>{
   const data = req.body;
   console.log(data);
   const student = new Student(data);
   const saved = await student.save();
    res.status(201).json(saved);
   
});



module.exports = router;