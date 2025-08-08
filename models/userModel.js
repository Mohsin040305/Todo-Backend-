const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is mandatory"],
    },
    email: {
        type: String,
        required: [true, "Email is mandatory"],
        unique: [true, "this Email is already registerd"]
    },
    password: {
        type: String,
        required: [true, "Password is mandatory"]
    }
},{ timestamps: true });

module.exports = mongoose.model("User", userSchema);