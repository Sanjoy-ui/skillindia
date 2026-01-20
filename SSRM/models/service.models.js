import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    priority: {
        type: String,
        enum: ["HIGH"]
    }
})

const Service = mongoose.model("Service", serviceSchema)

export default Service