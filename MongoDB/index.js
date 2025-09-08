const express = require("express");
const db = require("./db");

const app = express();
const userRoutes = require("./user_route");

app.use(express.json());
app.use("/api/users",userRoutes);

app.listen(3000,()=>{
    console.log("Server listening http://localhost:3000");
});