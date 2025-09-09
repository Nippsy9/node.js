const mongoose = require("mongoose");

let customerschema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: [true, "Email has been taken, please choose another email"] },
    password: { type: String, required: true },
});

let customerModel = mongoose.model("customer", customerschema);

module.exports = mongoose.model("customer", customerschema);