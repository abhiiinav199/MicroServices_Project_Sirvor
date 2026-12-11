import express from "express"
import { createUserProfile } from "../controllers/User.controller.js"

const userRouter= express.Router()

userRouter.post("/create-profile", createUserProfile)

export default userRouter