import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key:    process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload a Base64 data URL to Cloudinary.
 * If the input is already an https:// URL, returns it unchanged.
 * Returns null on failure.
 *
 * @param {string} base64DataUrl - e.g. "data:application/pdf;base64,..."
 * @param {string} folder        - Cloudinary folder (e.g. "resumes")
 * @returns {Promise<string|null>}
 */
export const uploadToCloudinary = async (base64DataUrl, folder = 'connectalum') => {
    if (!base64DataUrl || typeof base64DataUrl !== 'string') return null;

    // Already a hosted URL — return as-is
    if (base64DataUrl.startsWith('http')) return base64DataUrl;

    // Not a data URL — return as-is
    if (!base64DataUrl.startsWith('data:')) return base64DataUrl;

    if (!process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME === 'your_cloud_name') {
        return base64DataUrl;
    }

    try {
        const uploadPromise = cloudinary.uploader.upload(base64DataUrl, {
            folder,
            resource_type: 'auto',
        }).then(res => res.secure_url).catch(err => {
            console.error('Cloudinary upload failed:', err.message);
            return base64DataUrl;
        });

        const timeoutPromise = new Promise((resolve) => setTimeout(() => resolve(base64DataUrl), 4000));
        return await Promise.race([uploadPromise, timeoutPromise]);
    } catch (err) {
        console.error('Cloudinary upload exception:', err.message);
        return base64DataUrl;
    }
};

/**
 * Upload a multer memory buffer to Cloudinary via a stream.
 *
 * @param {Buffer} buffer        - file buffer from multer memoryStorage
 * @param {string} originalName  - original filename (used as public_id)
 * @param {string} folder        - Cloudinary folder
 * @returns {Promise<string|null>}
 */
export const uploadBufferToCloudinary = (buffer, originalName, folder = 'connectalum') => {
    if (!process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME === 'your_cloud_name') {
        return Promise.resolve("");
    }

    return new Promise((resolve) => {
        const timer = setTimeout(() => {
            console.warn("Cloudinary upload timed out after 4s, proceeding.");
            resolve("");
        }, 4000);

        try {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder,
                    resource_type: 'auto',
                    public_id: (originalName || 'file').replace(/\.[^/.]+$/, ''), // strip extension
                },
                (error, result) => {
                    clearTimeout(timer);
                    if (error) {
                        console.error('Cloudinary stream error:', error.message);
                        resolve("");
                    } else {
                        resolve(result?.secure_url || "");
                    }
                }
            );
            stream.end(buffer);
        } catch (e) {
            clearTimeout(timer);
            resolve("");
        }
    });
};

export default cloudinary;
