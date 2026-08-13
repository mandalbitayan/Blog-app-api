const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("../models/User")

const asyncHandler = require("express-async-handler");

// build registerUser controllers 
const registerUser = asyncHandler (async(req,res)=>{
        // get data
        const {name,email,password} = req.body;

        // check existing user 
        const existingUser = await User.findOne({email})

        if(existingUser){
            return res.status(400).json({
                success:false,
                message:"User already exist"
            });
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password,10);

        // save User 

        const user = await User.create({
            name,
            email,
            password:hashedPassword
        })

        user.password = undefined

        res.status(201).json({
            success:true,
            message:"User register successfully",
            user,
        });  
});

// create loginUser 

const loginUser = async(req,res)=>{
    try{

        const{email,password} = req.body;

        // check user
        const user = await User.findOne({email})

        if(!user){
            return res.status(401).json({
                success:false,
                message:"Email or password invalid"
            });
        }

        // compare password 
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }

        // generate jwt 

        const token = jwt.sign(
            {
                id:user._id
            },

            process.env.JWT_SECRET,

            {
                expireIn:"7d"
            }
        );

        // hide password 
        user.password = undefined;

        res.status(200).json({
            success:true,
            message:"Login Successfull",
            token,
            user
        });

    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        });
    }
};

// get profile 

const getProfile = async(req,res)=>{
    res.status(200).json({
        success:true,
        user:req.user
    });
}

module.exports = {registerUser,loginUser,getProfile}