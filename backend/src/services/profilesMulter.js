
const multer = require("multer");

const storage = multer.memoryStorage();

const profilesMulter = multer({
    storage,

    limits: {
        fileSize: 2 * 1024 * 1024,
    },

    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|webp/;

        const ext = allowedTypes.test(
            file.originalname.split(".").pop().toLowerCase()
        );

        const mime = allowedTypes.test(file.mimetype);

        if (ext && mime) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG, PNG and WEBP images allowed"));
        }
    },
});

module.exports = profilesMulter;
