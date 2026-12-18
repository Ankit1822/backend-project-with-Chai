import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser";

const app = express();

//middlewares
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials : true
})) // .use() middleware ke liye use hota hai .....
app.use(express.json({limit: "16kb"})) //limit set from body
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())


// routes import
import userRouter from "./routes/user.routes.js"


//routes declaration
app.use("/api/v1/users", userRouter) //http://localhost:8000/api/v1/users/




export { app }