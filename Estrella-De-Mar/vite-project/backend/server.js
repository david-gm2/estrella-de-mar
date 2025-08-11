const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const path = require("path");
require('dotenv').config();

const connectDB = require("./config/database");
const { verifyCloudinaryConfig } = require("./config/cloudinary");
const routes = require("./routes");

const app = express();

// Manejo de errores no capturados
process.on('uncaughtException', (err) => {
  console.error('Error no capturado:', err);
  console.error('Stack:', err.stack);
  console.error('El servidor continúa en ejecución');
  console.error('Timestamp:', new Date().toISOString());
  console.error('Memoria (heapUsed MB):', Math.round(process.memoryUsage().heapUsed / 1024 / 1024));
  // no cerrar el servidor, solo logear el error
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Promesa rechazada no manejada:', reason);
  console.error('Promesa:', promise);
  console.error('El servidor continúa en ejecución');
  console.error('Timestamp:', new Date().toISOString());
  console.error('Memoria (heapUsed MB):', Math.round(process.memoryUsage().heapUsed / 1024 / 1024));
  // no cerrar el servidor, solo logear el error
});

// Conectar a la base de datos
connectDB();

// Verificar configuración de Cloudinary
verifyCloudinaryConfig();

// Seguridad
app.use(helmet({
  contentSecurityPolicy: false, // Deshabilitado para desarrollo
  crossOriginEmbedderPolicy: false
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP
  message: {
    error: 'Demasiadas peticiones desde esta IP, intenta de nuevo más tarde.'
  }
});
app.use('/api/', limiter);

// Rate limiting específico para login
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // máximo 5 intentos de login
  message: {
    error: 'Demasiados intentos de login, intenta de nuevo más tarde.'
  }
});
app.use('/api/usuarios/login', authLimiter);

// Logging
if (process.env.NODE_ENV === 'production') {
  app.use(morgan('combined'));
} else {
  app.use(morgan('dev'));
}

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// CORS
const corsOptions = {
  origin: [
    process.env.FRONTEND_URL || "http://localhost:5173",
    "http://localhost:5175" // Puerto alternativo de Vite
  ],
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Estáticos: imágenes subidas
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Rutas API
app.use("/api", routes);

// Health
app.get("/health", (req, res) => {
  res.json({ 
    message: "Servidor funcionando correctamente",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    uptime: process.uptime()
  });
});

// 404
app.use("*", (req, res) => {
  res.status(404).json({ mensaje: "Ruta no encontrada" });
});

// Errores globales: formato estándar
app.use((err, req, res, next) => {
  const isProd = process.env.NODE_ENV === 'production';

  let status  = err.status || 500;
  let code    = err.code   || (status === 500 ? 'INTERNAL_ERROR' : 'ERROR');
  let message = err.publicMessage || err.message || 'Error interno del servidor';
  let details;

  // Mongoose: validación de schema
  if (err.name === 'ValidationError') {
    status  = 400;
    code    = 'VALIDATION_ERROR';
    message = 'Errores de validación';
    details = Object.values(err.errors).map(e => e.message);
  }

  // Mongoose: ObjectId inválido en params
  if (err.name === 'CastError') {
    status  = 400;
    code    = 'INVALID_ID';
    message = 'Identificador inválido';
    details = { path: err.path, value: err.value };
  }

  // Mongo: clave duplicada (índice unique)
  if (err.code === 11000) {
    status  = 400;
    code    = 'DUPLICATE_KEY';
    message = 'Ya existe un registro con esos datos';
    details = { keys: Object.keys(err.keyPattern || {}) };
  }

  // JWT inválido / expirado
  if (err.name === 'JsonWebTokenError') {
    status = 401; code = 'JWT_INVALID'; message = 'Token inválido';
  }
  if (err.name === 'TokenExpiredError') {
    status = 401; code = 'JWT_EXPIRED'; message = 'Token expirado';
  }

  // Multer: archivo demasiado grande
  if (err.code === 'LIMIT_FILE_SIZE') {
    status = 413; code = 'FILE_TOO_LARGE'; message = 'Archivo demasiado grande';
  }

  // Rate limit (express-rate-limit)
  if (err.status === 429) {
    status = 429; code = 'RATE_LIMIT'; message = err.message || 'Demasiadas solicitudes';
  }

  // Logging: verboso en dev, discreto en prod
  if (isProd) {
    console.error(`[${req.id || '-'}] ${code}: ${err.message}`);
  } else {
    console.error(`[${req.id || '-'}]`, err);
  }

  const payload = { ok: false, error: { code, message } };
  if (details) payload.error.details = details;
  if (!isProd) payload.debug = { stack: err.stack };

  res.status(status).json(payload);
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
  console.log(`Health: http://localhost:${PORT}/health`);
  console.log(`Entorno: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Rate limit: ${limiter?.max || 100} req/15min`);
  console.log(`Memoria inicial: ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB`);
});

// Manejo de señales para cerrada limpia
process.on('SIGTERM', () => {
  console.log('SIGTERM recibida. Cerrando servidor...');
  server.close(() => {
    console.log('Servidor cerrado correctamente');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT recibida. Cerrando servidor...');
  server.close(() => {
    console.log('Servidor cerrado correctamente');
    process.exit(0);
  });
});

// Monitoreo de memoria cada 30 segundos (solo en desarrollo)
if (process.env.NODE_ENV !== 'production') {
  setInterval(() => {
    const memUsage = process.memoryUsage();
    const heapUsed = Math.round(memUsage.heapUsed / 1024 / 1024);
    const heapTotal = Math.round(memUsage.heapTotal / 1024 / 1024);
    
    if (heapUsed > 100) { // Alerta si usa más de 100MB
      console.log(`Alerta memoria alta: ${heapUsed}MB de ${heapTotal}MB`);
    }
  }, 30000);
}
