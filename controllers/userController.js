const User = require("../models/userModel");
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt")
const generateToken = require("../utils/generateToken")

const register = asyncHandler(async (req, res) => {
    const {name, email, password} = req.body;
    if (!name || !email || !password){
        res.status(400);
        throw new Error("All fields are mandatory");
    }
    const userExist = await User.findOne({ email });
    if (userExist){
        res.status(400);
        throw new Error("User is already registerd with this email");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });
    res.status(200).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        password: user.password,
    })
});

const login = asyncHandler(async (req, res) => {
    const {email, password} = req.body;
    if (!email || !password){
        res.status(400);
        throw new Error("Please enter email or password");
    }
    const user = await User.findOne({ email })
    if (user && (await bcrypt.compare(password, user.password))){
         res.status(200).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
    } else {
        res.status(400);
        throw new Error("invalid email or password")
    }
});

const logout = asyncHandler(async (req, res) => {
    res.cookie("token","",{
        httpOnly: true,
        expires: new Date(0),
    });
    res.status(200).json({
        message: "Logged out successfully",
    })
});

module.exports = {
    register,
    login,
    logout,
}