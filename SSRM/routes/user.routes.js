import express from "express"
import { registerUser, loginUser } from "../controllers/auth.controller.js"

const userRouter = express.Router()

userRouter.post("/users/register", registerUser)
userRouter.post("/users/login", loginUser)

export default userRouter