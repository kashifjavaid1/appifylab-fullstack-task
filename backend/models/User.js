import mongoose from "mongoose";
const userScheme=new mongoose.Schema(
    {
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true
    },
     password:{
        type:String,
        required:true,
    },
},
{
    timestamps:true
},

);
export default mongoose.model("User",userScheme)