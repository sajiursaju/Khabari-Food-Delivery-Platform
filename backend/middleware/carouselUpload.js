const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const uploadDir = path.join(__dirname, '../uploads/carousel');

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];

    if (allowed.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only JPG, PNG and WebP images are allowed.'));
    }
};

const multerUpload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024
    }
});

const optimizeImage = async(req, res, next) => {
    try {
        if (!req.file) return next();

        const filename = `carousel-${Date.now()}-${crypto.randomUUID()}.webp`;
        const outputPath = path.join(uploadDir, filename);

        await sharp(req.file.buffer)
            .rotate()
            .resize({
                width: 1920,
                height: 1920,
                fit: 'inside',
                withoutEnlargement: true
            })
            .webp({
                quality: 82,
                effort: 6
            })
            .toFile(outputPath);

        req.file.filename = filename;
        req.file.path = outputPath;
        req.file.optimizedSize = fs.statSync(outputPath).size;

        next();
    } catch (error) {
        next(error);
    }
};

const upload = (req, res, next) => {
    multerUpload.single('image')(req, res, (error) => {
        if (error) return next(error);
        optimizeImage(req, res, next);
    });
};

upload.single = () => upload;

module.exports = upload;