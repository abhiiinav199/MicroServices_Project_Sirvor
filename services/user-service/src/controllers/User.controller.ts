import { NextFunction, Request, Response } from 'express';
import { ApiError } from '../utils/ApiError.js';
import { createUserProfileService, getUserProfileDetailsService } from '../services/profile.service.js';
import { ApiResponse } from '../types/apiResponse.js';

export const createUserProfile = async (req: Request, res: Response, next: NextFunction) : Promise<void>=> {
	try {
		const { authUserId, email, fullName, profileImage, role } = req.body;

		//validation
		if (!authUserId || !email || !fullName || !profileImage || !role) {
			throw new ApiError('Something went wrong', 400);
		}

		// call createUserProfileService
		const createUserProfileServiceCall = await createUserProfileService({
			authUserId,
			email,
			fullName,
			profileImage,
			role
		});
		

		res.status(201).json({
			success: true,
			error: false,
			message: 'User Created Successfully.',
			data: createUserProfileServiceCall
		} as ApiResponse<typeof createUserProfileServiceCall>);
	} catch (error) {
		next(error);
	}
};

export const getUserProfile= async (req: Request, res: Response, next: NextFunction): Promise<void>=>{
	try {
		const userDetails= JSON.parse(req.headers["x-user"] as string) 

		console.log("userId",userDetails)

		const userId = userDetails.userId

		if(!userId){
			throw new ApiError("Something went wrong while fetching details",404)
		}
		
		const getUserProfileDetailsServiceCall = await getUserProfileDetailsService(userId)

		res.status(200).json({
			success: true, 
			error: false,
			ssage: 'User Profile details founded successfully.',
			data: getUserProfileDetailsServiceCall
		} as ApiResponse<typeof getUserProfileDetailsServiceCall>)

	} catch (error) {
		next(error)
		
	}
}

export const updateProfileDetails = async  (req: Request, res: Response, next: NextFunction)=>{
	try {
		const {fullName, bio= "", skills=[], experience=0, serviceCategory= []} = req.body

		if(!fullName){
			throw new ApiError("Please provide your fullName", 400)
		}


	} catch (error) {
		next(error)
	}
}