const { corsOrigin } = require('../config/env');

const METODOS_MUTADORES = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
const RUTAS_PUBLICAS_AUTH = new Set([
  '/auth/login',
  '/auth/register',
  '/auth/logout',
  '/usuarios/login',
  '/usuarios/registro',
  '/usuarios/logout'
]);

const obtenerOrigenesPermitidos = () => {
  const origen = Array.isArray(corsOrigin)
    ? corsOrigin
    : String(corsOrigin || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);

  if (process.env.NODE_ENV !== 'production') {
    origen.push('http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173');
  }

  return new Set(origen);
};

function protegerContraCsrf(req, res, next) {
  const metodo = req.method.toUpperCase();
  if (!METODOS_MUTADORES.has(metodo)) {
    return next();
  }

  if (RUTAS_PUBLICAS_AUTH.has(req.path)) {
    return next();
  }

  const tieneCookieSesion = Boolean(req.cookies?.access_token);
  if (!tieneCookieSesion) {
    return next();
  }

  const permitidos = obtenerOrigenesPermitidos();
  const originHeader = req.get('origin');
  const refererHeader = req.get('referer');
  const cabeceraCsrf = req.get('x-requested-with') || req.get('x-csrf-token');

  let origenDetectado = originHeader;
  if (!origenDetectado && refererHeader) {
    try {
      origenDetectado = new URL(refererHeader).origin;
    } catch {
      origenDetectado = null;
    }
  }

  if (origenDetectado && !permitidos.has(origenDetectado)) {
    return res.status(403).json({
      ok: false,
      mensaje: 'Solicitud rechazada: origen no autorizado (protección CSRF)'
    });
  }

  if (!cabeceraCsrf) {
    return res.status(403).json({
      ok: false,
      mensaje: 'Solicitud rechazada: falta cabecera de verificación anti-CSRF'
    });
  }

  return next();
}

module.exports = { protegerContraCsrf };