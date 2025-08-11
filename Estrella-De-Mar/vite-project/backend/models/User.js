const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,   // que no haya dos emails iguales
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  rol: {
    type: String,
    enum: ['admin', 'cliente'],
    default: 'cliente',
  }
}, {
  timestamps: true // para guardar createdAt y updatedAt automáticamente
});

const User = mongoose.model('User', userSchema);

module.exports = User;