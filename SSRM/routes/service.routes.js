import express from "express";
import { createCategories, getAllCategories, updateCategories } from "../controllers/service.controllers.js";
import { verifyToken } from "../utils/isAuth.js";

const serviceRouter = express.Router()

serviceRouter.put("/categories", verifyToken, updateCategories)
serviceRouter.get("/categories", verifyToken, getAllCategories)
serviceRouter.post("/categories", verifyToken, createCategories)

export default serviceRouter