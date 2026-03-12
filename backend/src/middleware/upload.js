const { upload } = require('../config/multer');

/**
 * Single file upload middleware
 * Adds req.file with uploaded file info
 */
const uploadSingle = upload.single('file');

/**
 * Multiple file upload middleware (max 10 files)
 * Adds req.files array with uploaded files info
 */
const uploadMultiple = upload.array('files', 10);

/**
 * Wraps multer middleware with error handling
 */
const handleUpload = (uploadMiddleware) => {
  return (req, res, next) => {
    uploadMiddleware(req, res, (err) => {
      if (err) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({
            error: 'Dosya boyutu çok büyük. Maksimum: 50MB',
          });
        }
        return res.status(400).json({ error: err.message });
      }
      next();
    });
  };
};

module.exports = {
  uploadSingle: handleUpload(uploadSingle),
  uploadMultiple: handleUpload(uploadMultiple),
};
