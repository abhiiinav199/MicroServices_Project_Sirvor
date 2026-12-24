import { UploadApiOptions, UploadApiResponse } from "cloudinary";
import cloudinary from "../config/cloudinary.config.js";

export const cloudinaryUpload = async (
  file: Express.Multer.File,
  folder: string,
  height?: number,
  width?: number
): Promise<UploadApiResponse> => {
	
  const options: UploadApiOptions = {
    folder,
    resource_type: "auto",
  };

  if (height) options.height = height;
  if (width) options.width = width;

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      options,
      (error, result) => {
        if (error || !result) {
          return reject(error || new Error("Cloudinary upload failed"));
        }
        resolve(result);
      }
    );

    stream.end(file.buffer);
  });
};

export const deleteCloudinaryUploadedFile= async(publicId: string)=>{
try {
  const result = await cloudinary.uploader.destroy(publicId)
  return result
} catch (error) {
  console.log("Error ouccured during deleting the file from cloudinary.",error)
}
}