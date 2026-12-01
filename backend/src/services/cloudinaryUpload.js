
const cloudinary = require("./cloudinary");

const uploadImage = (fileBuffer, folder = "jewelora") => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        folder: folder,
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result);
      }
    ).end(fileBuffer);
  });
};

module.exports = uploadImage;
