import bcrypt from "bcryptjs"
import User from "../models/user.models.js"
import jwt from "jsonwebtoken"


export const registerUser = async (req, res) => {
    try {

        const { name, email, password, role } = req.body
        if (!name || !email || !password || !role) return res.status(404).json({
            success: false,
            message: "every field is required !"
        })

        const hashPassword = bcrypt.hash(password, 15)

        const user = await User.create({
            name, email, password, role
        })
        console.log("register")
        // const token = jwt.sign(email, process.env.JWT_SECRET, { expiresIn: "1d" })
        console.log(token)

        await user.save()

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "server registration error",
            error: error.message
        })
    }
}



export const loginUser = async (req, res) => {
    try {
        // const token = req.Headers.Authorization

        const { email, password } = req.body
        if (!email || !password) {
            return res.status(404).json({
                success: false,
                message: "email and password required"
            })


        }
        const user = await User.findOne({ email })
        if (!user) return res.status(404).json({
            success: false,
            message: "user not registered signup first"
        })
        const comparePass = bcrypt.compare(password, user.password)
        if (!comparePass) return res.status(404).json({
            message: "please use correct password"
        })
        return res.status(203).json({
            success: true,
            token: "token"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "server issue",
            error: error.message
        })
    }
}