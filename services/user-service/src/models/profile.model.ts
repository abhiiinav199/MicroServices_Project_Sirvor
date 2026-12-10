import mongoose from "mongoose";

export interface IUser{
    authUserId: string,
    fullName: String,
    email: string,
    role: "User" | "Worker" | "Admin",
    phone: string,
    profileImage: string,
    bio: string,
}

const userSchema = new mongoose.Schema<IUser>({
  authUserId: {
    type: String,
    required: true,
    unique: true,
  },
  fullName: {
    type: String,
    trim: true,
    required: [true, "FullName field is missing."],
  },
  email:{
    type: String,
    required: [true, "Email field is required."],
    unique: true,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
profileImage:{
    type: String,
    default: ""
},
bio:{
    type: String,
     maxLength: 500,
     default: ""
}
});

export const userMode = new mongoose.Model("UserProfile", userSchema);
