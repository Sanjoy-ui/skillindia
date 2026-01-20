import mongoose from "mongoose"

const connectionDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("db connected")
    } catch (error) {
        console.log("db error", error.message)
    }
}

export default connectionDb