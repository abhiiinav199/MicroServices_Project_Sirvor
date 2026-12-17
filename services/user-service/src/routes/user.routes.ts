import express from "express"
import { createUserProfile, getUserProfile } from "../controllers/user.controller.js"

const userRouter= express.Router()

userRouter.post("/create-profile", createUserProfile)
userRouter.get("/get-profile-details", getUserProfile)

export default userRouter