const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost:27017/userdb").then(()=>{
    console.log("Database Connected");
}).catch((err)=>{
    console.log("Connection failed");
});