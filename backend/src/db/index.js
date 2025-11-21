import mongoose from "mongoose";
import { DB_NAME } from "../constant.js"

const connectDB = async () => {
    try{
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`); //connect DB
        console.log(`\n MongoDB Connected !! DB HOST: ${connectionInstance}`);
    }catch(error){
        console.log("MongoDB connection error", error);
        process.exit(1); // exit from nodejs process
    }
}
export default connectDB;
