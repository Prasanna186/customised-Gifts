const asyncHandler = require('express-async-handler');
const cloudinary = require('../config/cloudinary');

// Accepts base64 image or multipart via multer (simple implementation for base64)
exports.uploadImage = asyncHandler(async (req, res) => {
  const { image } = req.body; // expect base64 data or a URL
  if (!image) { res.status(400); throw new Error('No image provided'); }
  const result = await cloudinary.uploader.upload(image, { folder: 'pictogifts' });
  res.json({ url: result.secure_url, public_id: result.public_id });
});
