import { UserProfileModel } from '../models/profile.model.js';
import { ApiError } from '../utils/ApiError.js';
import { cloudinaryUpload, deleteCloudinaryUploadedFile } from '../utils/cloudinaryUpload.js';
import dotenv from 'dotenv';
dotenv.config();

interface UserProfileData {
	authUserId: string;
	email: string;
	fullName: string;
	profileImage: string;
	role: 'User' | 'Worker' | 'Admin';
}

interface UpdateUserProfileData {
	authUserId: string;
	fullName: string;
	bio: string;
	skills: String[];
	experience: number;
	serviceCategory: string[];
}

interface UpdateProfilePictureData {
	authUserId: string;
	profilePicture: Express.Multer.File;
}

interface BecomeWorkerData {
	authUserId: string;
	address: string;
	serviceCategory: string[];
	experience: number;
	skills: string[];
	bio: string;
	phone: string;
	profileImage: Express.Multer.File;
	aadharCardNumber: string;
	panCardNumber: string;
	citizenship: string;
	languageKnowns: string[];
	age: number;
}

interface AddressUpdateData {
	authUserId: string;
	address: string;
}
export const createUserProfileService = async (data: UserProfileData) => {
	const { authUserId, email, fullName, profileImage } = data;

	//check- is user profile already created or not
	const isProfileExist = await UserProfileModel.findOne({ authUserId: authUserId });

	if (isProfileExist) {
		throw new ApiError('User Profile already created', 400);
	}

	const newProfile = await UserProfileModel.create({
		authUserId: authUserId,
		email: email,
		fullName: fullName,
		profileImage: profileImage,
		profileImagePublicId: ''
	});

	console.log('Profile created sucessfully', newProfile);

	return newProfile;
};

export const getUserProfileDetailsService = async (userId: string) => {
	// get profile details
	const profileDetails = await UserProfileModel.find({ authUserId: userId });

	if (profileDetails.length < 1) {
		throw new ApiError('Profile Details Not Found.', 404);
	}

	return profileDetails[0];
};

export const updateProfileDetailsService = async (data: UpdateUserProfileData) => {
	const { authUserId, fullName, bio, skills, experience, serviceCategory } = data;

	const profileDetails = await UserProfileModel.find({ authUserId: authUserId });

	if (profileDetails.length < 1) {
		throw new ApiError('Profile Details Not Found.', 404);
	}

	const updateProfileDetails = await UserProfileModel.findOneAndUpdate(
		{ authUserId: authUserId },
		{
			fullName: fullName,
			bio: bio,
			skills: skills,
			experience: experience,
			serviceCategory: serviceCategory
		}
	);

	return updateProfileDetails;
};

export const updateProfilePictureService = async (data: UpdateProfilePictureData) => {
	const { authUserId, profilePicture } = data;

	//fetch userDetails
	const userProfileDetails = await UserProfileModel.findOne({ authUserId: authUserId });

	if (!userProfileDetails) {
		throw new ApiError('Profile not found', 404);
	}

	if (userProfileDetails.profileImagePublicId)
		await deleteCloudinaryUploadedFile(userProfileDetails.profileImagePublicId);

	const updateProfilePicture = await cloudinaryUpload(
		profilePicture,
		process.env.CLOUDINARY_FOLDER_NAME!
	);

	const updateProfile = await UserProfileModel.findOneAndUpdate(
		{ authUserId: authUserId },
		{
			profileImage: updateProfilePicture.secure_url,
			profileImagePublicId: updateProfilePicture.public_id
		},
		{ returnDocument: 'after' }
	); // change the profileImage: updateProfilePicture.public_id

	return updateProfile;
};

export const removeProfilePictureService = async (authUserId: string) => {
	//fetch userDetails
	const userProfileDetails = await UserProfileModel.findOne({ authUserId: authUserId });

	if (!userProfileDetails) {
		throw new ApiError('Profile not found', 404);
	}

	if (userProfileDetails.profileImagePublicId)
		await deleteCloudinaryUploadedFile(userProfileDetails.profileImagePublicId);

	const updateProfile = await UserProfileModel.findOneAndUpdate(
		{ authUserId: authUserId },
		{ profileImage: null, profileImagePublicId: null },
		{ returnDocument: 'after' }
	);

	return updateProfile;
};

export const becomeWorkerService = async (data: BecomeWorkerData) => {
	const {
		authUserId,
		address,
		serviceCategory,
		experience,
		skills,
		bio,
		phone,
		profileImage,
		aadharCardNumber,
		panCardNumber,
		citizenship,
		languageKnowns,
		age
	} = data;

	const userDetails = await UserProfileModel.findOne({ authUserId: authUserId });

	if(!userDetails){
		throw new ApiError("User not found.", 404)
	}

	// check if user is worker or already applied
	if (userDetails?.role === 'Worker' && userDetails?.workerApplicationStatus === 'Pending') {
		throw new ApiError('Already applied for worker', 400);
	}
	if (userDetails?.role === 'Worker' && userDetails?.workerApplicationStatus === 'Approved') {
		throw new ApiError('Already a worker', 400);
	}

	if (userDetails?.isBlocked) {
		throw new ApiError(
			'You are blocked by admin. Now you are not eligible to become a Worker, try to contact with Sirvora Team',
			400
		);
	}

	// Save old publicId before overwriting
	const oldPublicId = userDetails.profileImagePublicId;
	//upload user profile image to cloudnary
	const uploadedImage = await cloudinaryUpload(profileImage, process.env.CLOUDINARY_FOLDER_NAME!);

	const updateUserProfile = await UserProfileModel.findOneAndUpdate(
		{ authUserId: authUserId },
		{
			// role:'Worker',
			workerApplicationStatus: 'Pending',
			address: address,
			serviceCategory: serviceCategory,
			experience: experience,
			skills: skills,
			bio: bio,
			profileImage: uploadedImage?.secure_url,
			profileImagePublicId: uploadedImage?.public_id,
			phone: phone,
			aadharCardNumber: aadharCardNumber,
			panCardNumber: panCardNumber,
			citizenship: citizenship,
			languageKnowns: languageKnowns,
			age: age
		},
		{ returnDocument: 'after' }
	);

	// Delete old image ONLY after new upload & DB update succeed
	if (oldPublicId) {
		await deleteCloudinaryUploadedFile(oldPublicId);
	}

	return updateUserProfile;
};

export const addressUpdateService = async (data: AddressUpdateData) => {
	const { authUserId, address } = data;

	const userProfileDetails= await UserProfileModel.findOne({authUserId: authUserId})

	if(!userProfileDetails){
		throw new ApiError("User not found.", 404)
	}

	//update address
	const updatedUser= await UserProfileModel.findOneAndUpdate({authUserId: authUserId}, {address: address},{returnDocument:"after"})

	return updatedUser
};
