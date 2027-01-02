import express from "express"
import { addressUpdateController, becomeAdminController, becomeWorkerController, createUserProfileController, getAllWorkersForVerificationController, getUserProfileController, updateProfileDetailsController, updateProfilePictureController } from "../controllers/user.controller.js"
import { upload } from "../middlewares/multer.js"

const userRouter= express.Router()

userRouter.post("/create-profile", createUserProfileController)
userRouter.get("/get-profile-details", getUserProfileController)
userRouter.put("/update-profile-details", updateProfileDetailsController)
userRouter.put("/update-profile-picture",upload.single("profileImage") ,updateProfilePictureController)
userRouter.post("/become-worker",upload.single("profileImage"), becomeWorkerController)
userRouter.post("/update-address", addressUpdateController)
userRouter.get("/get-all-workers", getAllWorkersForVerificationController)
userRouter.put("/become-admin", becomeAdminController)
export default userRouter