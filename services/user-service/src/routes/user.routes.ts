import express from "express"
import { createUserProfileController, getUserProfileController, updateProfileDetailsController } from "../controllers/user.controller.js"

const userRouter= express.Router()

userRouter.post("/create-profile", createUserProfileController)
userRouter.get("/get-profile-details", getUserProfileController)
userRouter.put("/update-profile-details", updateProfileDetailsController)

export default userRouter