import dotenv from "dotenv"
import connectDB from "./db/index.js";
import { app } from "./app.js";
dotenv.config({
    path:"./env"
})


connectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running on PORT : ${process.env.PORT}`);
      app.on("error",()=>{
        console.log("ERROR:",error);
        throw error
      })
    })
    
  })
  .catch((err) => {
    console.log("MONGO db connection failed !!!", err);
    
  })




/* ----> Eshe bhi database connect hota hai lekin ye use nhi hota hai industry me
import express from "express"
const app = express()

;( async() => {
    try {
      await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
      app.on("error",() => {
        console.log("ERROR",error)
        throw error;
      })

      app.listen(process.env.PORT,() => {
        console.log(`App is running on PORT ${process.env.PORT}`);
        
      })
    } catch (error) {
        console.error("Failed to Connect",error);
        throw error
    }
})()
*/