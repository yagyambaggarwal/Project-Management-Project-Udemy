import mongoose from "mongoose";

const connectDB = async() =>{
    try{
        await mongoose.connect(process.env.MONGOOSE_URI);
        console.log("DB connection successfull"); 
    }catch(error){
        console.log("Failed to connect DB");
        process.exit(1);
    }
}

export default connectDB;