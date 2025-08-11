const adminMiddleware = (req, res, next) => {
  // Verificar que el usuario existe y tiene rol admin
  if (req.user && req.user.rol === "admin") {
    next();
  } else {
    const err = new Error('Acceso denegado');
    err.status = 403;
    err.code = 'FORBIDDEN';
    err.publicMessage = 'Acceso denegado. Solo para administradores.';
    return next(err);
  }
};

module.exports = adminMiddleware;
 