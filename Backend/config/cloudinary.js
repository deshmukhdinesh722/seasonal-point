import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import dotenv from 'dotenv'
dotenv.config({path:'.env'})

cloudinary.config({
  cloud_name:process.env.CLOUDINARY_CLOUD_NAME,  // put in .env
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECREATE,
});


const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "items", // Cloudinary folder name
    allowed_formats: ["jpg", "png", "jpeg", "webp"],
  },
});

export const upload = multer({ storage });
export default cloudinary;
