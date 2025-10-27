const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

router.post("/add",async(req,res)=>{
    const data = req.body;
    await new Order(data).save();
    res.redirect("/");
});

router.get("/display",async (req,res)=>{
    res.status(200).send(await Order.find());
});

module.exports = router;