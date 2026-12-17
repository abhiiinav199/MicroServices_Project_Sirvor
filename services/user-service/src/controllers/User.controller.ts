import { NextFunction, Request, Response } from 'express';
import { ApiError } from '../utils/ApiError.js';
import { createUserProfileService } from '../services/profile.service.js';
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
		
		
	} catch (error) {
		next(error)
		
	}
}