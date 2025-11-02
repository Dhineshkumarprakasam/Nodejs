const express = require("express");
const path = require("path");
const app = express();
const mongoose = require("mongoose");
const model = require("./model");
const bodyParser = require("body-parser");

//connecting to mongodb
mongoose.connect("mongodb://127.0.0.1:27017/emp")
.then((msg)=>{
    console.log("Successfully connected");
})
.catch((err)=>{
    console.log(err);
});

//middleware
app.use(express.json());
app.use(bodyParser.urlencoded({extended:true}));



app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'/',"index.html"));
});


app.post("/display",async(req,res)=>{
    let dname = req.body.dname;
    let data = await model.find({"dept":dname});
    
    let output = `
        <table border='1' cellpadding='10'>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Department</th>
                <th>Age</th>
            </tr>
    `;

    for(let i=0;i<data.length;i++){
        output+=`
            <tr>
                <td>${data[i]._id}</td>
                <td>${data[i].name}</td>
                <td>${data[i].dept}</td>
                <td>${data[i].age}</td>
            </tr>
        `
    }

    output+="</table>"

    res.send(output);
});

app.listen(3000);
