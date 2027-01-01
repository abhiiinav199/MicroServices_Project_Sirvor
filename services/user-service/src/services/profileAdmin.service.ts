import { UserProfileModel } from "../models/profile.model.js"
import { ApiError } from "../utils/ApiError.js"

interface GetAllWorkersForVerificationData{
    authUserId: string,

}
export const getAllWorkersForVerificationService = async (data:GetAllWorkersForVerificationData)=>{
 const {authUserId} = data

 const userDetails= await UserProfileModel.findOne({authUserId:authUserId})

 if(!userDetails){
    throw new ApiError("Profile not found.", 404)
 }


 if(userDetails.role !== "Admin"){
    throw new ApiError("Unauthorized user.", 403)
 }

//  fetch all workers
const allWorkers= await UserProfileModel.find({role: "Worker", workerApplicationStatus: "Pending"})

return allWorkers


}