import { UserProfileModel } from '../models/profile.model.js';
import { ApiError } from '../utils/ApiError.js';

interface UserProfileData {
	authUserId: string;
	email: string;
	fullName: string;
	profileImage: string;
	role: 'User' | 'Worker' | 'Admin';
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
