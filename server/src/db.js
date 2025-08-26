import mongoose from "mongoose"

export async function connectDB(uri) {
    mongoose.set("strictQuery", true);
    await mongoose.connect(uri, {dbName:"crud_operation"});
    console.log("MongoDB connected")
}