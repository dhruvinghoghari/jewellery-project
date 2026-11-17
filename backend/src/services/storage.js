
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  // Image kya folder ma save thase
  destination: (req, file, cb) => {
    cb(null, "image");
  },

  // Image nu unique name banavse
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const image = multer({
  storage: storage,

  // Maximum image size: 5 MB
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

module.exports = image;
