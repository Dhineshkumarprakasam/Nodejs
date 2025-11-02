const mongoose = require("mongoose");

const empSchema = new mongoose.Schema({
    name: String,
    dept: String,
    age: Number
});

const model = mongoose.model("emp",empSchema);
module.exports = model;