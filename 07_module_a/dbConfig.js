import mongoose from "mongoose"



const db = async () => {
    try {
        // console.log(process.env.mongo_url)
        await mongoose.connect(process.env.mongo_url)
        console.log(`data base connected`)
    } catch (error) {
        console.log("connection error", error.message)
    }
}

export default db