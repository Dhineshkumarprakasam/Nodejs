const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

router.post("/add",async(req,res)=>{
    const data = req.body;
    await new Product(data).save();
    res.redirmect("/");
});

router.get("/display",async (req,res)=>{
    res.status(200).send(await Product.find());
});

module.exports = router;