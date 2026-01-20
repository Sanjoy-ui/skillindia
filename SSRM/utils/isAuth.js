import jwt from "jsonwebtoken"

export const verifyToken = (req, res, next) => {
    try {
        const header = req.header.Authorization;
        const token = header.split(" ")
        if (!token) return
        next()
    } catch (error) {
        console.log(error.message)
    }
}