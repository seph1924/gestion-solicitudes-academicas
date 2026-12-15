const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const { corsOrigin } = require('./config/env');

const { configurarSeguridad } = require('./middlewares/seguridad');
const { protegerContraXss } = require('./middlewares/xssSanitizer');
const { protegerContraCsrf } = require('./middlewares/csrfProtection');
const logger = require('./middlewares/logger');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const routes = require('./routes');

const app = express();

// 0. Seguridad: HTTPS, proxy de confianza y cabeceras de Helmet (siempre primero)
configurarSeguridad(app);

// 1. Middlewares globales
app.use(logger);

// 2. Configuración CORS para permitir cookies desde React
app.use(cors({
  origin: corsOrigin,
  credentials: true
}));

// 3. Procesamiento de solicitudes
app.use(express.json());
app.use(cookieParser());

// 3.1 Protección contra XSS y CSRF
app.use(protegerContraXss);
app.use(protegerContraCsrf);

// 4. Rutas de la API
app.use('/api', routes);

// 5. Ruta no encontrada
app.use(notFound);

// 6. Manejo centralizado de errores
app.use(errorHandler);

module.exports = app;