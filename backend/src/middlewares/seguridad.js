const helmet = require('helmet');
const { forzarHttps } = require('../config/env');

// Helmet agrega cabeceras HTTP de seguridad a cada respuesta.
// Esta API solo responde JSON, por eso la política de contenido es la más estricta posible:
// no se permite cargar ningún recurso ni incrustar la API en un iframe.
const cabecerasSeguridad = helmet({
  contentSecurityPolicy: {
    useDefaults: false,
    directives: {
      defaultSrc: ["'none'"],       // no se carga ningún script, imagen ni estilo
      frameAncestors: ["'none'"],   // nadie puede incrustar la API en un iframe (clickjacking)
      baseUri: ["'none'"],
      formAction: ["'none'"]
    }
  },
  // Strict-Transport-Security: el navegador solo usará HTTPS con este dominio durante 1 año
  strictTransportSecurity: { maxAge: 31536000, includeSubDomains: true },
  // El frontend (Vercel) y la API (Render) son sitios distintos: CORS decide quién puede leer
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  referrerPolicy: { policy: 'no-referrer' },
  frameguard: { action: 'deny' }
});

// Redirige HTTP a HTTPS. Render termina el SSL en su proxy y reenvía el protocolo original
// en la cabecera X-Forwarded-Proto, que Express lee gracias a "trust proxy".
// /api/health se exceptúa porque el health check interno de Render no usa HTTPS.
function redirigirAHttps(req, res, next) {
  if (!forzarHttps || req.secure || req.path === '/api/health') return next();
  return res.redirect(308, `https://${req.get('host')}${req.originalUrl}`);
}

// Se llama una sola vez desde app.js, antes de cualquier otro middleware
function configurarSeguridad(app) {
  // Render (y Vercel) ponen un proxy delante de Express: confiar en el primer proxy
  app.set('trust proxy', 1);
  // Express anuncia "X-Powered-By: Express" por defecto; Helmet también lo quita
  app.use(cabecerasSeguridad);
  app.use(redirigirAHttps);
}

module.exports = { configurarSeguridad };
