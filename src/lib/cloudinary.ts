import { v2 as cloudinary } from "cloudinary";

// If CLOUDINARY_URL is set, it will automatically use that.
// Example: CLOUDINARY_URL=cloudinary://my_key:my_secret@my_cloud_name
cloudinary.config({
  secure: true,
});

export default cloudinary;
