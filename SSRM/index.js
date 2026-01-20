import express from "express"
import dotenv from "dotenv"
import connectionDb from "./utils/db.js"
import userRouter from "./routes/user.routes.js"
import serviceRouter from "./routes/service.routes.js"
import cors from "cors"
import cookieParser from "cookie-parser"
dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())


// routes 
app.use("/01_module_b/api/auth", userRouter)
app.use("/01_module_b/api", serviceRouter)


app.listen(process.env.PORT || 4000, () => {
    console.log(`server is running at ${process.env.PORT}`)
    connectionDb()
})