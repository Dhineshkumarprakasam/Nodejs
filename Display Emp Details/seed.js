//execute before server.js to insert some sample data into db

const model = require("./model");
const mongoose = require("mongoose");


mongoose.connect("mongodb://127.0.0.1:27017/emp")
.then((msg)=>{
    console.log("Successfully connected");
})
.catch((err)=>{
    console.log(err);
});


let data = [
    {
        "name":"dhinesh",
        "dept":"it",
        "age":20
    },
    {
        "name":"Bheem",
        "dept":"production",
        "age":15,
    },
    {
        "name":"Nobita",
        "dept":"marketing",
        "age":10
    },
    {
        "name":"Doreamon",
        "dept":"it",
        "age":null
    }
]

async function insert(data) {
    await model.insertMany(data);
    console.log("Inserted Data Successfully");
    mongoose.connection.close();
}

insert(data);