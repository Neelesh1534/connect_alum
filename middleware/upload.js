import multer from 'multer';
import path from 'path';

// Memory storage: file is available as req.file.buffer
// We forward the buffer directly to Cloudinary instead of writing to disk.
const storage = multer.memoryStorage();

// Check File Type
function checkFileType(file, cb) {
    if (file.fieldname === 'resume') {
        const filetypes = /pdf|doc|docx/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype);
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Error: Resumes must be PDF or Word docs!'));
        }
    } else if (file.fieldname === 'passportPhoto') {
        const filetypes = /jpeg|jpg|png|gif/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype);
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Error: Passport Photo must be an image!'));
        }
    } else {
        cb(null, true);
    }
}

// Init upload with memory storage (no disk writes)
const multerInstance = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
});

const upload = {
    single: (fieldName) => (req, res, next) => {
        if (req.file || req.files || (req.body && typeof req.body === 'object')) {
            if (!req.file && req.files && req.files[fieldName]) {
                req.file = req.files[fieldName][0];
            }
            return next();
        }
        const ct = req.headers['content-type'] || '';
        if (ct.includes('application/json')) {
            return next();
        }
        return multerInstance.single(fieldName)(req, res, next);
    },
    fields: (fieldsArr) => (req, res, next) => {
        if (req.file || req.files || (req.body && typeof req.body === 'object')) {
            return next();
        }
        const ct = req.headers['content-type'] || '';
        if (ct.includes('application/json')) {
            return next();
        }
        return multerInstance.fields(fieldsArr)(req, res, next);
    },
    array: (fieldName, maxCount) => (req, res, next) => {
        if (req.file || req.files || (req.body && typeof req.body === 'object')) {
            return next();
        }
        const ct = req.headers['content-type'] || '';
        if (ct.includes('application/json')) {
            return next();
        }
        return multerInstance.array(fieldName, maxCount)(req, res, next);
    },
    none: () => (req, res, next) => next()
};

export default upload;
