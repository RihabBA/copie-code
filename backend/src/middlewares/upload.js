
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// S'assurer que le dossier uploads existe
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

/**
 * Configure le stockage des fichiers uploadés avec Multer
 */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  }
});

/**
 * Vérifie le type de fichier
 * @param {Object} file - Le fichier à vérifier
 * @param {Function} cb - La fonction de callback
 */
const checkFileType = (file, cb) => {
  // Extensions autorisées
  const filetypes = /jpeg|jpg|png|gif|pdf|epub|mp3|mp4|wav/;
  // Vérifier l'extension
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  // Vérifier le mime
  const mimetype = filetypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Seuls les images, PDFs, EPUBs et fichiers audio sont autorisés!'));
  }
};

/**
 * Configuration de l'upload de fichiers avec Multer
 */
const upload = multer({
  storage,
  limits: { fileSize: 50000000 }, // Limite de 50MB
  fileFilter: (req, file, cb) => {
    checkFileType(file, cb);
  }
});

/**
 * Différentes configurations d'upload selon les besoins
 */
const configureUpload = {
  single: (fieldName) => upload.single(fieldName),
  multiple: (fieldNames) => upload.fields(fieldNames.map(field => ({ name: field, maxCount: 1 }))),
  bookUpload: () => upload.fields([
    { name: 'cover', maxCount: 1 },
    { name: 'book', maxCount: 1 }
  ])
};

module.exports = { upload, configureUpload };
