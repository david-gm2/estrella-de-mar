const express = require('express');
const router = express.Router();
const { processAndUploadMultiple, deleteFromCloudinary } = require('../middleware/cloudinaryMiddleware');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Subir múltiples imágenes a Cloudinary (solo admin)
router.post('/images', authMiddleware, adminMiddleware, processAndUploadMultiple, (req, res) => {
  try {
    // Las imágenes ya fueron procesadas y subidas por el middleware
    const imageUrls = req.cloudinaryResults.map(result => ({
      url: result.url,
      public_id: result.public_id
    }));

    res.json({
      mensaje: 'Imágenes subidas exitosamente a Cloudinary',
      images: imageUrls
    });
  } catch (error) {
    res.status(500).json({ 
      mensaje: 'Error procesando respuesta de Cloudinary',
      error: error.message 
    });
  }
});

// Eliminar imagen de Cloudinary (solo admin)
router.delete('/images/:publicId', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { publicId } = req.params;
    
    // Decodificar el public_id (puede venir codificado desde el frontend)
    const decodedPublicId = decodeURIComponent(publicId);
    
    const result = await deleteFromCloudinary(decodedPublicId);
    
    if (result.result === 'ok') {
      res.json({ 
        mensaje: 'Imagen eliminada exitosamente de Cloudinary' 
      });
    } else {
      res.status(404).json({ 
        mensaje: 'Imagen no encontrada en Cloudinary' 
      });
    }
  } catch (error) {
    console.error('Error eliminando imagen de Cloudinary:', error);
    res.status(500).json({ 
      mensaje: 'Error eliminando imagen de Cloudinary',
      error: error.message 
    });
  }
});

module.exports = router; 