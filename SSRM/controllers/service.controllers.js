import User from "../models/user.models.js"
import Service from "../models/service.models.js"


export const createCategories = async (req, res) => {
    try {
        const { name, priority } = req.body
        const service = await new Service.create({
            name, priority
        })
        if (!name || !priority) return res.status(404).json({
            success: false,
            message: "please fill the all fields"
        })
        await service.save()
        return res.status(300).json({
            success: true,
            message: "category created"
        })
    } catch (error) {
        return res.status(500).json({
            message: "internal server error",
            error: error.message
        })
    }
}

export const getAllCategories = async (req, res) => {
    try {
        const services = await Service.find();
        if (!services) return res.status(404).json({
            message: "services not found !"
        })
        return res.status(301).json({
            success: true,
            data: services
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

export const updateCategories = async (req, res) => {
    try {
        const { name } = req.body
        const service = await Service.findByIdAndUpdate(req.params.id, {
            name
        })
        return res.status(301).json({
            success: true,
            name: service.name
        })
    } catch (error) {
        return res.status(500).json({
            message: " internal server error"
        })
    }
}



