const multer = require("multer");

// Store image temporarily in memory
const storage = multer.memoryStorage();

const image = multer({
  storage: storage,

  // Maximum image size: 5 MB
  limits: {
    fileSize: 5 * 1024 * 1024,
  },

  // Allow only image files
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG, PNG and WEBP images are allowed"));
    }
  },
});

module.exports = image;