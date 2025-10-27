const express = require("express");
const Product = require("./routes/products");
const Order = require("./routes/orders");
const { default: mongoose } = require("mongoose");
const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
.then(()=>{
    console.log("connected to db");
})
.catch((err)=>{
    console.log(err);
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("views"));
app.use("/products",Product);
app.use("/orders",Order);

app.get("/",(req,res)=>{
    res.sendFile("index.html");
});

app.listen(3000);