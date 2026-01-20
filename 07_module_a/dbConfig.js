import mongoose from "mongoose";


const db = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017")
        console.log(`data base connected`)
    } catch (error) {
        console.log("connection error")
    }
}

export default db