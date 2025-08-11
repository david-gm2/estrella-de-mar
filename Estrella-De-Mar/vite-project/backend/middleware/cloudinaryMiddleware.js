const multer = require('multer');
const { cloudinary } = require('../config/cloudinary');

// Multer en memoria (no escribe en disco)
const storage = multer.memoryStorage();

// Validación de tipo de archivo (solo imágenes)
const fileFilter = (req, file, cb) => {
  // Permitir solo imágenes
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Solo se permiten archivos de imagen'), false);
  }
};

// Instancia de multer
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB máximo
    files: 5 // Máximo 5 archivos
  },
  fileFilter: fileFilter
});

// Subida a Cloudinary
const uploadToCloudinary = async (fileBuffer, filename) => {
  try {
    return new Promise((resolve, reject) => {
      // Stream de subida
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'image',
          folder: 'estrella-de-mar/products',
          public_id: `product-${Date.now()}`,
          transformation: [
            { width: 800, height: 600, crop: 'limit' },
            { quality: 'auto' },
            { format: 'auto' }
          ]
        },
        (error, result) => {
          if (error) {
            console.error('Error subiendo a Cloudinary:', error);
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

      // Enviar buffer al stream
      uploadStream.end(fileBuffer);
    });
  } catch (error) {
    console.error('Error en uploadToCloudinary:', error);
    throw error;
  }
};

// Eliminar imagen de Cloudinary
const deleteFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Error eliminando de Cloudinary:', error);
    throw error;
  }
};

// Single
const uploadSingle = upload.single('image');

// Multiple
const uploadMultiple = upload.array('images', 5);

// Procesar y subir una imagen
const processAndUploadSingle = async (req, res, next) => {
  uploadSingle(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ mensaje: 'Error en la subida de archivo', error: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ mensaje: 'No se proporcionó ningún archivo' });
    }

    try {
      // Subir
      const result = await uploadToCloudinary(req.file.buffer, req.file.originalname);
      
      // Resultado
      req.cloudinaryResult = {
        url: result.secure_url,
        public_id: result.public_id,
        original_filename: req.file.originalname
      };

      next();
    } catch (error) {
      console.error('Error procesando imagen:', error);
      return res.status(500).json({ mensaje: 'Error procesando la imagen', error: error.message });
    }
  });
};

// Procesar y subir múltiples imágenes
const processAndUploadMultiple = async (req, res, next) => {
  uploadMultiple(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ mensaje: 'Error en la subida de archivos', error: err.message });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ mensaje: 'No se proporcionaron archivos' });
    }

    try {
      // Subir todas las imágenes
      const uploadPromises = req.files.map(file => 
        uploadToCloudinary(file.buffer, file.originalname)
      );

      const results = await Promise.all(uploadPromises);
      
      // Resultado
      req.cloudinaryResults = results.map(result => ({
        url: result.secure_url,
        public_id: result.public_id
      }));

      next();
    } catch (error) {
      console.error('Error procesando imágenes:', error);
      return res.status(500).json({ mensaje: 'Error procesando las imágenes', error: error.message });
    }
  });
};

module.exports = {
  uploadSingle,
  uploadMultiple,
  processAndUploadSingle,
  processAndUploadMultiple,
  uploadToCloudinary,
  deleteFromCloudinary
}; 