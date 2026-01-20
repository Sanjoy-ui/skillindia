import bcrypt from "bcryptjs"
import User from "../models/user.models.js"
import jwt from "jsonwebtoken"


const getUser = async (req, res) => {
    try {
        const user = await User.deleteOne(req.body.email)
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "server error"
        })
    }

}

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
        if (users.length === 0) return res.status(404).json({
            success: false,
            message: "no users in database"
        })
        return res.status(301).json({
            success: true,
            data: users
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "internal server issue "
        })
    }
}

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id)
        return res.status(301).json({
            id: user._id,
            name: user.name,
            role: user.role
        })
    } catch (error) {
        return res.status(500).json({
            message: "internal server error"
        })
    }
}

// const 

export {

    getUser, getAllUsers, getUserById

}