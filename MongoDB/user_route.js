const express = require("express");
const router = express.Router();
const User = require("./User");

//User Routes
router.post("/",async (req,res)=>{
    const data = req.body;
    console.log(data);
    const user = new User(data);
    const saved = await user.save();
    res.status(201).json(saved);
});

//get all users
router.get("/",async (req,res)=>{
    const data = await User.find();
    res.status(201).json(data);
});

//get single user
router.get("/:id",async (req,res)=>{
    const data = await User.findById(req.params.id);
    res.status(201).json(data);
});

//update user
router.put("/:id",async (req,res)=>{
    const data = await User.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.status(201).json(data);
});

//delete user
router.delete("/:id",async (req,res)=>{
    await User.findByIdAndDelete(req.params.id);
    res.sendStatus(204);
});


module.exports = router;