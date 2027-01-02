import { NextFunction, raw, Request, Response } from 'express';
import { ApiError } from '../utils/ApiError.js';
import {
	addressUpdateService,
	becomeWorkerService,
	createUserProfileService,
	getUserProfileDetailsService,
	removeProfilePictureService,
	updateProfileDetailsService,
	updateProfilePictureService
} from '../services/profile.service.js';
import { ApiResponse } from '../types/apiResponse.js';
import { becomeAdminService, getAllWorkersForVerificationService } from '../services/profileAdmin.service.js';

export const createUserProfileController = async (
	req: Request,
	res: Response,
	next: NextFunction
): Promise<void> => {
	try {
		const { authUserId, email, fullName, profileImage, role } = req.body;

		//validation
		if (!authUserId || !email || !fullName  || !role) {
			throw new ApiError('Something went wrong', 400);
		}

		// call createUserProfileService
		const createUserProfileServiceCall = await createUserProfileService({
			authUserId: authUserId,
			email: email,
			fullName: fullName,
			profileImage: profileImage || null,
			role: role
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

export const getUserProfileController = async (
	req: Request,
	res: Response,
	next: NextFunction
): Promise<void> => {
	try {
		const userDetails = JSON.parse(req.headers['x-user'] as string);

		const userId = userDetails.userId;

		if (!userId) {
			throw new ApiError('Something went wrong while fetching details', 404);
		}

		const getUserProfileDetailsServiceCall = await getUserProfileDetailsService(userId);

		res.status(200).json({
			success: true,
			error: false,
			message: 'User Profile details founded successfully.',
			data: getUserProfileDetailsServiceCall
		} as ApiResponse<typeof getUserProfileDetailsServiceCall>);
	} catch (error) {
		next(error);
	}
};

export const updateProfileDetailsController = async (
	req: Request,
	res: Response,
	next: NextFunction
): Promise<void> => {
	try {
		const { fullName, bio = '', skills = [], experience = 0, serviceCategory = [] } = req.body;

		const userDetails = JSON.parse(req.headers['x-user'] as string);

		const authUserId = userDetails.userId;

		if (!fullName) {
			throw new ApiError('Please provide your fullName', 400);
		}

		const updateProfileDetailsServiceCall = await updateProfileDetailsService({
			authUserId,
			fullName,
			bio,
			skills,
			experience,
			serviceCategory
		});

		res.status(200).json({
			success: true,
			error: false,
			message: 'Profile updated successfully.',
			data: updateProfileDetailsServiceCall
		} as ApiResponse<typeof updateProfileDetailsServiceCall>);
	} catch (error) {
		next(error);
	}
};

export const updateProfilePictureController = async (
	req: Request,
	res: Response,
	next: NextFunction
): Promise<void> => {
	try {
		//fetch data
		const profilePicture = req.file;

		const rawHeader = req.headers['x-user'] as string | undefined;
		if (!rawHeader) {
			throw new ApiError('Something went wrong while fetching details', 401);
		}
		const userDetailsHeader = JSON.parse(rawHeader);
		const authUserId = userDetailsHeader?.userId;

		if (!authUserId) {
			throw new ApiError('Something went wrong while fetching details', 400);
		}
		if (!profilePicture) {
			throw new ApiError('Please provide profileImage', 400);
		}

		const updateProfilePictureServiceCall = await updateProfilePictureService({
			authUserId,
			profilePicture
		});

		res.status(200).json({
			error: false,
			success: true,
			message: 'Profile picture updated successfully.',
			data: updateProfilePictureServiceCall
		} as ApiResponse<typeof updateProfilePictureServiceCall>);
	} catch (error) {
		next(error);
	}
};

export const removeProfilePictureController = async (
	req: Request,
	res: Response,
	next: NextFunction
): Promise<void> => {
	try {
		const rawHeader = req.headers['x-user'] as string | undefined;
		if (!rawHeader) {
			throw new ApiError('Something went wrong while fetching details', 401);
		}
		const userDetailsHeader = JSON.parse(rawHeader);
		const authUserId = userDetailsHeader?.userId;

		if (!authUserId) {
			throw new ApiError('Something went wrong while fetching details', 400);
		}

		const removeProfilePictureServiceCall = await removeProfilePictureService(authUserId);

		res.status(200).json({
			error: false,
			success: true,
			message: 'Profile picture removed successfully.'
		} as ApiResponse<typeof removeProfilePictureServiceCall>);
	} catch (error) {
		next(error);
	}
};

export const becomeWorkerController = async (
	req: Request,
	res: Response,
	next: NextFunction
): Promise<void> => {
	try {
		const {
			address,
			serviceCategory,
			experience,
			skills,
			bio,
			phone,
			aadharCardNumber,
			panCardNumber,
			citizenship,
			languageKnowns,
			age
		} = req.body;
		const profileImage = req.file;
		const rawHeader = req.headers['x-user'] as string | undefined;
		// validation
		if (!rawHeader) {
			throw new ApiError('Something went wrong while fetching details', 401);
		}
		const userDetailsHeader = JSON.parse(rawHeader);
		const authUserId = userDetailsHeader?.userId;

		if (
			!authUserId ||
			!address ||
			!serviceCategory ||
			experience === undefined ||
			experience === null ||
			experience === '' ||
			!skills ||
			!bio ||
			!phone ||
			!aadharCardNumber ||
			!panCardNumber ||
			!citizenship ||
			!languageKnowns ||
			!age
		) {
			throw new ApiError('Please provide all the details', 400);
		}

		if (!profileImage) {
			throw new ApiError('Please provide profile picture', 400);
		}

		const becomeWorkerServiceCall = await becomeWorkerService({
			authUserId,
			address,
			serviceCategory,
			experience,
			skills,
			bio,
			phone,
			aadharCardNumber,
			panCardNumber,
			citizenship,
			languageKnowns,
			age,
			profileImage
		});

		res.status(200).json({
			error: false,
			success: true,
			message: 'Successfully applied for worker',
			data: becomeWorkerServiceCall
		} as ApiResponse<typeof becomeWorkerServiceCall>);
	} catch (error) {
		next(error);
	}
};

export const addressUpdateController = async (
	req: Request,
	res: Response,
	next: NextFunction
): Promise<void> => {
	try {
		const rawHeader = req.headers['x-user'] as string | undefined;
		const { address } = req.body;
		if (!rawHeader) {
			throw new ApiError('Something went wrong while fetching details', 401);
		}
		const userDetailsHeader = JSON.parse(rawHeader);
		const authUserId = userDetailsHeader?.userId;

		if (!authUserId) {
			throw new ApiError('Something went wrong while fetching details', 400);
		}

		if (!address) {
			throw new ApiError('Please provide address.', 400);
		}

		const addressUpdateServiceCall = await addressUpdateService({ authUserId, address });

		res.status(200).json({
			error: false,
			success: true,
			message: 'Address updated successfully.',
			data: addressUpdateServiceCall
		} as ApiResponse<typeof addressUpdateServiceCall>);
	} catch (error) {
		next(error);
	}
};

export const getAllWorkersForVerificationController= async (req:Request, res: Response , next: NextFunction): Promise<void>=>{
	try {
		const rawHeader = req.headers['x-user'] as string | undefined;
		if (!rawHeader) {
			throw new ApiError('Something went wrong while fetching details', 401);
		}
		const userDetailsHeader = JSON.parse(rawHeader);
		const authUserId = userDetailsHeader?.userId;

		if (!authUserId) {
			throw new ApiError('Something went wrong while fetching details', 400);
		}
		const getAllWorkersForVerificationCall= await getAllWorkersForVerificationService({authUserId})

		res.status(200).json({
			error:false, 
			success: true,
			message: "Successfully fetched all workers.",
			data: getAllWorkersForVerificationCall
		}as ApiResponse<typeof getAllWorkersForVerificationCall>)
	} catch (error) {
		next(error)
	}
}


export const becomeAdminController = async (req: Request , res:Response, next: NextFunction):Promise<void>=>{
	try {
		const {webSecretAdmin} = req.body
		const rawHeader = req.headers['x-user'] as string | undefined;
		if (!rawHeader) {
			throw new ApiError('Something went wrong while fetching details', 401);
		}
		const userDetailsHeader = JSON.parse(rawHeader);
		const authUserId = userDetailsHeader?.userId;

		if (!authUserId) {
			throw new ApiError('Something went wrong while fetching details', 400);
		}

		if(!webSecretAdmin){
			throw new ApiError("Unauthorized user.", 403)
		}
		if(webSecretAdmin  !== process.env.WEB_ADMIN_SECRET){
			throw new ApiError("Unauthorized user.", 403)
		}

		 const becomeAdminServiceCall = await becomeAdminService(authUserId)


		 res.status(200).json({
			error:false, 
			success: true,
			message: "Your are now admin.",
			data: becomeAdminServiceCall
		}as ApiResponse<typeof becomeAdminServiceCall>)
		
	} catch (error) {
		next(error)
	}
}