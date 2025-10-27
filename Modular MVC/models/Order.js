const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    product: String,
    quantity: Number
});

module.exports = mongoose.model("Order",orderSchema);