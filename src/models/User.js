const mongoose =require("mongoose")

const userSchema = new mongoose.Schema(
    {
        name:{
            type:string,
            required:true,
            trim:true
        },
        email:{
            type:string,
            required:true,
            trim:true,
            lowercase:true,
            unique:true
        },
        password:{
            type:string,
            required:true,
            minlength:8
        },
    },{
        timestamps:true
    }
)

const User = mongoose.model("User",userSchema)

module.exports = User;