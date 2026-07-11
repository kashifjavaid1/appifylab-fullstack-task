import dotenv from "dotenv"
dotenv.config();
import express from "express"
import connectDb from "./config/db.js"
import cors from "cors"
import userRouters from "./routes/userRoutes.js"
import postRoutes from "./routes/postRoutes.js";

connectDb()
const app=express();
app.use(cors());
app.use(express.json());
app.use("/api/users",userRouters)
app.use("/api/posts", postRoutes);
app.get('/',(req,res) => {
    res.send("api is running")
})
const PORT=process.env.PORT|| 5000;
app.listen(PORT,()=>{
    console.log(`server start on port ${PORT}`);
    
})