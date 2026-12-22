import { UploadApiOptions } from "cloudinary"
import cloudinary from "../config/cloudinary.config.js"

// interface OptionsI{
//     resource_type: string, 
//     folder: string,
//     height?: any,
//     width?: any
// }
export const fileUpload = async (file: any, folder:string, height:any, width:any) =>{
    try {
        const options: UploadApiOptions = {
            folder : folder,
            resource_type: "auto",
        }

        if (height){
            options.height= height
        }
        if(width){
            options.width= width
        }


         return await cloudinary.uploader.upload(file.tempFilePath, options)
    } catch (error) {
        throw error;
    }
}