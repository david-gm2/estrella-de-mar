const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
  try {
    // Obtener token del header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      const err = new Error('Token requerido');
      err.status = 401;
      err.code = 'AUTH_REQUIRED';
      err.publicMessage = 'Token de acceso requerido. Formato: Bearer <token>';
      return next(err);
    }
    
    const token = authHeader.split(' ')[1];
    
    if (!token) {
      const err = new Error('Token no proporcionado');
      err.status = 401;
      err.code = 'AUTH_REQUIRED';
      err.publicMessage = 'Token no proporcionado';
      return next(err);
    }
    
    // Verificar token
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET no está definida en las variables de entorno');
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Verificar que el usuario aún existe
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      const err = new Error('Usuario no encontrado');
      err.status = 401;
      err.code = 'JWT_INVALID';
      err.publicMessage = 'Token inválido. Usuario no encontrado';
      return next(err);
    }
    
    // Agregar usuario a la request
    req.user = user;
    next();
    
  } catch (error) {
    return next(error);
  }
};

module.exports = authMiddleware;