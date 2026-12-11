import {Request , Response} from "express"
import { ApiError } from "../utils/ApiError.js";
export const createUserProfile = async (req:Request, res: Response) =>{
try {
    const {authUserId, email , fullName, profileImage}= req.body

    //validation
    if(!authUserId || !email || !fullName || !profileImage){
        throw new ApiError("Something went worng", 400)
    }
} catch (error) {
    
}

}