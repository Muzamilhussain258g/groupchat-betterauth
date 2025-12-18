import { configs } from "@/configs/config";
import mongoose, { Mongoose } from "mongoose";

let cached = global.mongoose;

if (!cached) {
    // @ts-ignore
    cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
    if (cached.connection) {
        return cached.connection; // agar connection already hai, return karo
    }

    if (!cached.promise) {
        // const options = {
        //     bufferCommands: true,
        //     maxPoolSize: 10,
        // }

        mongoose.connect(configs.mongodbUri)
            .then(() => mongoose.connection);
    }

    try {
        cached.connection = await cached.promise;
    } catch (error) {
        cached.promise = null;
        throw error;
    }

    return cached.connection;
}
