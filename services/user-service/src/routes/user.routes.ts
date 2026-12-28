import express from "express"
import { becomeWorkerController, createUserProfileController, getUserProfileController, updateProfileDetailsController, updateProfilePictureController } from "../controllers/user.controller.js"
import { upload } from "../middlewares/multer.js"

const userRouter= express.Router()

userRouter.post("/create-profile", createUserProfileController)
userRouter.get("/get-profile-details", getUserProfileController)
userRouter.put("/update-profile-details", updateProfileDetailsController)
userRouter.put("/update-profile-picture",upload.single("profileImage") ,updateProfilePictureController)
userRouter.put("/become-worker", becomeWorkerController)
export default userRouter