const express = require("express");
const app = express();

app.use((req, res, next)=>{
    console.log("Request Url",req.url);
    next();
});

app.get("/",(req,res)=>{
    res.status(200).send("<h1>Hello Express App</h1>");
});

app.post("/",(req,res)=>{
    res.status(200).send("<h1>It is a Post Request</h1>");
});

app.use((req,res,next)=>{
    res.status(404).send("page not found");
});

app.listen(3000,()=>{
    console.log("Server listening http://localhost:3000");
});