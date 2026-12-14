const mongoose = require('mongoose');
const log = require('../utils/logger');
const { mongodbUri } = require('./env');

// Indica si la URI apunta a MongoDB Atlas (mongodb+srv://...) o a un servidor local.
// Nunca se registra la URI completa porque contiene usuario y contraseña.
const esAtlas = mongodbUri.startsWith('mongodb+srv://');

// Pistas para los errores más comunes al conectar con Atlas
function pistaDeError(error) {
  const mensaje = error.message.toLowerCase();
  if (mensaje.includes('auth') || mensaje.includes('authentication')) {
    return 'Usuario o contraseña de la base de datos incorrectos (revisar MONGODB_URI).';
  }
  if (error.name === 'MongooseServerSelectionError' || mensaje.includes('whitelist')) {
    return esAtlas
      ? 'Atlas rechazó la conexión: revisar Network Access (IP permitida 0.0.0.0/0 para Render).'
      : 'No se encontró el servidor MongoDB local: verificar que esté en ejecución.';
  }
  if (mensaje.includes('enotfound') || mensaje.includes('querysrv')) {
    return 'No se pudo resolver el host del cluster: revisar el nombre del cluster en MONGODB_URI.';
  }
  return undefined;
}

const connectDB = async () => {
  try {
    await mongoose.connect(mongodbUri, {
      // Si en 10 s no encuentra el servidor, falla en lugar de quedarse esperando
      serverSelectionTimeoutMS: 10000
    });
    log.info('MongoDB conectado', {
      proveedor: esAtlas ? 'MongoDB Atlas' : 'MongoDB local',
      host: mongoose.connection.host,
      base: mongoose.connection.name
    });
  } catch (error) {
    log.error('Error al conectar con MongoDB', {
      proveedor: esAtlas ? 'MongoDB Atlas' : 'MongoDB local',
      mensaje: error.message,
      pista: pistaDeError(error)
    });
    // En Render, al terminar el proceso con error, la plataforma reintenta el despliegue
    process.exit(1);
  }
};

module.exports = connectDB;
