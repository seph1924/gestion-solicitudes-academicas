const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
const { ssl } = require('./env');

// Crea el servidor HTTP o HTTPS según la configuración:
// - En Render no se usa certificado propio: Render ofrece HTTPS y SSL automáticos y entrega
//   el tráfico a Express por HTTP interno.
// - En local, si SSL_KEY_PATH y SSL_CERT_PATH existen, se levanta HTTPS con ese certificado.
function crearServidor(app) {
  if (ssl.key && ssl.cert) {
    const opciones = { key: fs.readFileSync(ssl.key), cert: fs.readFileSync(ssl.cert) };
    return { servidor: https.createServer(opciones, app), protocolo: 'https' };
  }
  return { servidor: http.createServer(app), protocolo: 'http' };
}

module.exports = crearServidor;
