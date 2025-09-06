import { v2 as cloudinary } from 'cloudinary';
import { env } from '../env.js';

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

export function extractPublicId(url: string): string | null {
  if (!url) return null;
  const match = url.match(/\/v\d+\/(.+)\.[a-z]+$/);
  return match ? match[1] : null;
}

export async function uploadImage(file: Express.Multer.File): Promise<string> {
  // Since Cloudinary gives us back results in a callback, it's probably easier to just all this in a promise
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'chatapp-profiles',
        transformation: [
          { width: 300, height: 300, crop: 'fill' },
          { quality: 'auto' },
        ],
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else if (result) {
          resolve(result.secure_url);
        } else {
          reject(new Error('Upload failed'));
        }
      }
    );

    stream.end(file.buffer);
  });
}

export async function deleteImage(publicId: string) {
  return cloudinary.uploader.destroy(publicId);
}
