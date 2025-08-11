
const bcrypt = require("bcrypt");
const User = require('../models/User');
const jwt = require("jsonwebtoken");

const registrarUsuario = async (req, res, next) => {
  const { email, password, rol } = req.body;

// Validación mínima
  if (!email || !password || !rol) {
    const err = new Error('Campos requeridos ausentes');
    err.status = 400;
    err.code = 'BAD_REQUEST';
    err.publicMessage = 'Email, contraseña y rol son obligatorios';
    return next(err);
  }

  try {
    // Evitar duplicados por email
    const existeUsuario = await User.findOne({ email });
    if (existeUsuario) {
      const err = new Error('Email duplicado');
      err.status = 400;
      err.code = 'DUPLICATE_EMAIL';
      err.publicMessage = 'Email ya registrado';
      return next(err);
    }

    // Hashear contraseña
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Persistir
    const nuevoUsuario = new User({ email, password: hashedPassword, rol });
    await nuevoUsuario.save();

    res.status(201).json({ 
      mensaje: "Usuario registrado", 
      usuario: { id: nuevoUsuario._id, 
        email: nuevoUsuario.email, 
        rol: nuevoUsuario.rol } });
  } catch (error) {
    return next(error);
  }
};


const loginUsuario = async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    const err = new Error('Campos requeridos ausentes');
    err.status = 400;
    err.code = 'BAD_REQUEST';
    err.publicMessage = 'Email y contraseña son obligatorios';
    return next(err);
  }

  try {
    // Buscar usuario
    const usuario = await User.findOne({ email });
    if (!usuario) {
      const err = new Error('Usuario no encontrado');
      err.status = 401;
      err.code = 'INVALID_CREDENTIALS';
      err.publicMessage = 'Usuario no encontrado';
      return next(err);
    }

    // Validar contraseña
    const passOk = await bcrypt.compare(password, usuario.password);
    if (!passOk) {
      const err = new Error('Credenciales incorrectas');
      err.status = 401;
      err.code = 'INVALID_CREDENTIALS';
      err.publicMessage = 'Credenciales incorrectas';
      return next(err);
    }

    // Emitir JWT
    if (!process.env.JWT_SECRET) {
      const err = new Error('JWT_SECRET no definida');
      err.status = 500;
      err.code = 'CONFIG_ERROR';
      err.publicMessage = 'Error de configuración del servidor';
      throw err;
    }
    
    const token = jwt.sign(
      { id: usuario._id, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      mensaje: "Login exitoso",
      token,
      usuario: {
        id: usuario._id,
        email: usuario.email,
        rol: usuario.rol
      }
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  registrarUsuario,
  loginUsuario
};