import { UserProfileModel } from '../models/profile.model.js';
import { ApiError } from '../utils/ApiError.js';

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

export const createUserProfileService = async (data: UserProfileData) => {
	const { authUserId, email, fullName, profileImage, role } = data;

	//check- is user profile already created or not
	const isProfileExist = await UserProfileModel.findOne({ authUserId: authUserId });

	if (isProfileExist) {
		throw new ApiError('User Profile already created', 400);
	}

	const newProfile = await UserProfileModel.create(data);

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

	return updateProfileDetails
};
