import mongoose from "mongoose";
const userScheme=new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        trim:true
    },
     lastName:{
        type:String,
        required:true,
        trim:true
    },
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
 {timestamps:true},
 userScheme.index({email:1})
),
export default mongoose.model("user",userScheme)