import fs from 'fs';
import path from 'path';

/**
 * Saves a Base64 encoded file to the disk under /uploads/ directory
 * and returns the relative URL path. If the input is already a URL or empty,
 * it returns the input unchanged.
 *
 * @param {string} base64Data - Base64 data string (e.g. "data:image/png;base64,...") or URL
 * @param {string} originalFileName - Original filename or hint for extension
 * @returns {string} Relative upload URL path (e.g. "/uploads/file-1723654000-123.png")
 */
export const saveBase64File = (base64Data, originalFileName = 'file') => {
    if (!base64Data || typeof base64Data !== 'string' || !base64Data.startsWith('data:')) {
        return base64Data || '';
    }

    try {
        const matches = base64Data.match(/^data:(.+);base64,(.+)$/);
        if (!matches || matches.length !== 3) {
            return base64Data;
        }

        const mimeType = matches[1];
        const rawBase64 = matches[2];

        // Determine extension from original filename or MIME type
        let ext = path.extname(originalFileName);
        if (!ext || ext === '.') {
            if (mimeType.includes('pdf')) ext = '.pdf';
            else if (mimeType.includes('png')) ext = '.png';
            else if (mimeType.includes('jpeg') || mimeType.includes('jpg')) ext = '.jpg';
            else if (mimeType.includes('gif')) ext = '.gif';
            else if (mimeType.includes('word') || mimeType.includes('docx')) ext = '.docx';
            else ext = '.bin';
        }

        const sanitizedBaseName = path.basename(originalFileName, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
        const filename = `${sanitizedBaseName}-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;
        const uploadDir = path.join(process.cwd(), 'uploads');

        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const filePath = path.join(uploadDir, filename);
        const buffer = Buffer.from(rawBase64, 'base64');
        fs.writeFileSync(filePath, buffer);

        return `/uploads/${filename}`;
    } catch (err) {
        console.error('Failed to save base64 file to disk:', err);
        return base64Data;
    }
};
