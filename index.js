import dotenv from "dotenv";
dotenv.config();
import connectDB from "./db/db.js";
import app from "./app.js";
import dns from "dns"


dns.setServers(["8.8.8.8", "1.1.1.1"]);
connectDB()
    .then(() => {
        app.listen(process.env.PORT || 4000, () => {
            console.log(`Server is running on port ${process.env.PORT}`)
        })
    })
    .catch((err) => {
        console.log(err)
    })














// import express from "express";
// const app = express();
// ;(async()=>{
//     try{
//        await mongoose.connect(`${process.env.MONGO_URL}/${DB_NAME}`)
//        app.on("error",(err)=>{
//            console.log(err)
//            throw err
//        })

//        app.listen(process.env.PORT,()=>{
//               console.log(`Server is running on port ${process.env.PORT}`)
//        })
//     }catch(err){
//         console.log(err)
//         throw err
//     }
// })()