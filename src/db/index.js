import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import DNS from "dns"

DNS.setServers(['8.8.8.8', '1.1.1.1']);
const connectDB = async () => {
    try {
       const connectionInstance =  await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
       console.log(`MongoDB Connected !!! DB HOST: ${connectionInstance.connection.host}`);
       
    //    console.log("Connection Instance:",connectionInstance);
       
    } catch (error) {
        console.log("MongoDB Connection Error:",error);
        process.exit(1)
    }
}

export default connectDB;