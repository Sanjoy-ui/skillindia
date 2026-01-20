import express from "express"
import db from "./dbConfig.js"
import bcrypt from "bcryptjs"
import User from "./schema.js"
import dotenv from "dotenv"
dotenv.config({
    path: "./.env"
})



const app = express()
app.use(express.json())

app.use(express.urlencoded({ extended: true }))

app.post("/api/users", async (req, res) => {
    try {
        const { name, email, password, mobile } = req.body

        if (!name || !email || !password || !mobile) return res.status(404).json({
            message: "name and email required",
            success: false
        })
        console.log("done")
        const hashedPassword = await bcrypt.hash(password, 15)
        console.log("hashed")
        // const user = new User.create({
        //     name,
        //     email,
        //     password: hashedPassword,
        //     mobile
        // })
        const user = await User.create({
            name,
            email, password: hashedPassword, mobile
        })
        console.log("done")
        await user.save()
        console.log("done")
        return res.status(200).json({
            success: true,
            user,
            message: " user created"

        })

    } catch (error) {
        return res.status(501).json({
            success: false,
            message: "server error "
        })
    }
})

app.listen(process.env.PORT, () => {
    console.log(`server is running at http://localhost:4000`)
    db()
})