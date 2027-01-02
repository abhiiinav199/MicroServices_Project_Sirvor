import mongoose from 'mongoose';

export interface IUser {
	authUserId: string;
	fullName: String;
	email: string;
	role: 'User' | 'Worker' | 'Admin';
	phone: string;
	profileImage: string | null;
	bio: string;
	skills: string[];
	experience: number;
	serviceCategory: string[];
	isAvailable: boolean;
	averageRating: number;
	totalReviews: number;
	totalJobsCompleted: number;
	address: string;
	isVerifiedWorker: boolean;
	isBlocked: boolean;
	lastActiveAt: string;
	profileImagePublicId: string | null;
	workerApplicationStatus: "Pending" | "Approved" | "Rejected" |"None",
	aadharCardNumber: string,
	panCardNumber: string,
	citizenship: string,
	languageKnowns:string[],
	age: number
}

const userSchema = new mongoose.Schema<IUser>({
	authUserId: {
		type: String,
		required: true,
		unique: true
	},
	fullName: {
		type: String,
		trim: true,
		required: [true, 'FullName field is missing.']
	},
	email: {
		type: String,
		required: [true, 'Email field is required.'],
		unique: true,
		trim: true
	},
	phone: {
		type: String,
		trim: true
	},
	profileImage: {
		type: String,
		default: null
	},
	profileImagePublicId:{
	type: String,
	 default: null
	},
	bio: {
		type: String,
		maxLength: 500,
		default: ''
	},
	role: {
		type: String,
		enum: ['User', 'Worker', 'Admin'],
		default: 'User'
	},
	skills: [String],
	experience: {
		type: Number,
		default: 0
	},
	serviceCategory: [
		{
			type: String,
			trim: true
		}
	],
	isAvailable: {
		type: Boolean,
		default: false
	},
	averageRating: {
		type: Number,
		default: 0,
		min: 0,
		max: 5
	},
	totalReviews: {
		type: Number,
		default: 0
	},
	totalJobsCompleted: {
		type: Number,
		default: 0
	},
	address: {
		type: String
	},
	isBlocked: {
		type: Boolean,
		default: false
	},
	isVerifiedWorker: {
		type: Boolean,
		default: false
	},
	lastActiveAt: {
		type: String,
		default: ''
	},
	workerApplicationStatus:{
		type: String,
		enum:["Pending", "Approved", "Rejected","None"],
		default:"None"
	},
	aadharCardNumber:{
		type: String,
		trim: true
	},
	panCardNumber: {
		type: String,
		trim: true
	},
	citizenship:{
		type: String
	},
	age:{
		type: Number
	},
	languageKnowns:[{
		type: String,
		trim: true
	}]
});

export const UserProfileModel = mongoose.model<IUser>('UserProfile', userSchema);
