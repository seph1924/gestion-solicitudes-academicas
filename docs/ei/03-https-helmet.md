# EI · Actividad 3 (parte 1): HTTPS/SSL y Helmet.js

**Responsable:** Integrante 3, HTTPS/SSL y Helmet.js
**Objetivo:** asegurar el tráfico entre el navegador, el frontend (Vercel) y la API (Render) mediante HTTPS, y reforzar Express con cabeceras de seguridad usando Helmet.js.

> XSS y CSRF (sanitización, cookies, tokens) le corresponden al Integrante 4. Helmet **no reemplaza** esas medidas: las complementa (ver sección 6).

---

## 1. Qué se aplicó

| Medida | Dónde | Riesgo que atiende |
|---|---|---|
| HTTPS con certificado SSL en Vercel y Render | Plataformas (automático) | Que alguien en la red lea o modifique el tráfico (incluida la cookie con el JWT) |
| Redirección HTTP → HTTPS (308) | `backend/src/middlewares/seguridad.js` | Que un cliente use HTTP por error o por un enlace antiguo |
| `trust proxy` | `seguridad.js` | Que Express no sepa que la petición original fue HTTPS (Render pone un proxy delante) |
| Helmet.js (cabeceras de seguridad) | `seguridad.js` | Clickjacking, sniffing de tipos MIME, fuga de URLs por `Referer`, bajada a HTTP |
| Bloqueo de `VITE_API_URL` con `http://` en producción | `frontend-react/vite.config.js` | Contenido mixto: una página HTTPS que llama a una API HTTP |
| Cabeceras de seguridad del frontend | `frontend-react/vercel.json` | Las mismas que Helmet, para el sitio estático |
| HTTPS local con certificado autofirmado (opcional) | `backend/src/config/https.js` | Probar certificados y TLS sin desplegar |

## 2. HTTPS y certificados SSL

### En la nube (el entorno de despliegue del proyecto)

- **Vercel** y **Render** emiten y renuevan automáticamente un certificado SSL/TLS (Let's Encrypt) para sus dominios `*.vercel.app` y `*.onrender.com`. Todo el tráfico del navegador viaja cifrado.
- El **certificado termina en el proxy** de la plataforma: Express recibe la petición por HTTP interno, y el proxy envía la cabecera `X-Forwarded-Proto: https`.
- Por eso Express necesita `app.set('trust proxy', 1)`: así `req.secure` vale `true` cuando la petición original fue HTTPS.
- Con `NODE_ENV=production`, la API redirige con **308** toda petición que no sea HTTPS. `GET /api/health` se exceptúa, porque el health check interno de Render no usa HTTPS y, si se redirigiera, el despliegue se marcaría como fallido.
- En la práctica Render ya redirige HTTP→HTTPS en su borde; el middleware es una segunda capa por si el tráfico llegara por otro camino.
- Atlas (`mongodb+srv://`) usa **TLS** de forma predeterminada entre Render y la base de datos.

### En local (opcional, para evidenciar el uso de un certificado)

```bash
cd backend
mkdir certs
MSYS_NO_PATHCONV=1 openssl req -x509 -newkey rsa:2048 -nodes -keyout certs/key.pem -out certs/cert.pem -days 30 -subj "/CN=localhost"
```

En `backend/.env` añadir:

```
SSL_KEY_PATH=./certs/key.pem
SSL_CERT_PATH=./certs/cert.pem
```

Al ejecutar `npm run dev`, el log dice `Servidor escuchando en https://localhost:3000`. Para probar:

```bash
curl -k https://localhost:3000/api/health
```

`-k` es necesario porque el certificado está autofirmado y no lo emite una autoridad de confianza. **La carpeta `certs/` está en `.gitignore`: nunca se sube la clave privada.** Para volver a HTTP, quitar las dos variables del `.env`.

## 3. Helmet.js

`configurarSeguridad(app)` se llama como **primer middleware** de `app.js`, de modo que todas las respuestas (incluidos errores y 404) llevan las cabeceras.

| Cabecera | Valor | Qué evita |
|---|---|---|
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` | El navegador deja de usar HTTP con este dominio durante 1 año (evita ataques de degradación a HTTP). Solo se aplica cuando la respuesta llega por HTTPS. |
| `Content-Security-Policy` | `default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'` | La API solo devuelve JSON, así que no necesita cargar ningún recurso. Limita el daño si una respuesta se interpretara como HTML. |
| `X-Frame-Options` | `DENY` | Clickjacking: nadie puede incrustar la API en un iframe. |
| `X-Content-Type-Options` | `nosniff` | El navegador no adivina el tipo del contenido (evita ejecutar JSON como script). |
| `Referrer-Policy` | `no-referrer` | No filtra la URL de origen en cabeceras `Referer`. |
| `Cross-Origin-Resource-Policy` | `cross-origin` | Se deja `cross-origin` a propósito: el frontend (Vercel) y la API (Render) son sitios distintos y CORS ya decide quién puede leer. |
| `Cross-Origin-Opener-Policy` | `same-origin` | Aísla la ventana de otras ventanas de otros orígenes. |
| `X-Powered-By` | *(eliminada)* | No anunciar que el servidor es Express. |
| `X-XSS-Protection` | `0` | Se desactiva a propósito: el filtro antiguo de los navegadores tenía fallos propios. La defensa real es CSP y el escapado (Integrante 4). |

### Antes y después (mismo endpoint `GET /api/health`)

**Antes (sin Helmet):**

```
HTTP/1.1 200 OK
X-Powered-By: Express
Vary: Origin
Access-Control-Allow-Credentials: true
Content-Type: application/json; charset=utf-8
```

**Después:**

```
HTTP/1.1 200 OK
Content-Security-Policy: default-src 'none';frame-ancestors 'none';base-uri 'none';form-action 'none'
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: cross-origin
Referrer-Policy: no-referrer
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-Permitted-Cross-Domain-Policies: none
X-XSS-Protection: 0
...
```

## 4. Frontend (Vercel)

- `frontend-react/vercel.json` añade `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy`. **Vercel debe tener `frontend-react` como Root Directory** para que lea este archivo.
- `vite.config.js` **interrumpe el build** si `VITE_API_URL` usa `http://` hacia un dominio que no sea local. Así no se puede publicar una página HTTPS que llame a una API sin cifrar.

## 5. Pruebas realizadas (local, simulando Render)

| Prueba | Resultado |
|---|---|
| `GET /api/health` en desarrollo | Responde con las cabeceras de Helmet y sin `X-Powered-By` |
| `NODE_ENV=production`, petición HTTP a `/api/solicitudes` | `308` con `Location: https://…` |
| Misma petición con `X-Forwarded-Proto: https` (como llega desde Render) | Pasa al enrutador (no redirige) |
| `GET /api/health` por HTTP en producción | No redirige (exceptuado para el health check) |
| CORS con `Origin` de Vercel | `Access-Control-Allow-Origin` correcto y `Allow-Credentials: true` |
| CORS con un origen no autorizado | Sin cabecera `Access-Control-Allow-Origin` |
| Servidor HTTPS local con certificado autofirmado | `TLSv1.3`, `subject: CN=localhost`, responde con HSTS |
| `VITE_API_URL=http://api.ejemplo.com/api` en el build | El build falla con un mensaje claro |
| `VITE_API_URL=https://api.ejemplo.com/api` en el build | Compila |

## 6. Límites (qué NO cubre esta parte)

- **Helmet no evita XSS ni CSRF** por sí solo. Las cabeceras reducen el daño, pero la defensa contra XSS es escapar/sanitizar datos y la de CSRF son tokens o `sameSite` (Integrante 4).
- La **CSP de la API** es estricta porque solo sirve JSON. La CSP del **frontend** (React) es otra política y depende del Integrante 4, porque hay que permitir los scripts y estilos de la propia app.
- HSTS solo se aplica cuando el navegador ya visitó el sitio por HTTPS.

## 7. Cómo obtener las evidencias (en la nube)

1. **Candado y certificado:** abrir `https://<servicio>.onrender.com/api/health` y la URL de Vercel. Clic en el candado → *La conexión es segura* → *Certificado válido* y capturar emisor, vigencia y dominio.
2. **Cabeceras de la API desplegada:**
   ```bash
   curl -I https://<servicio>.onrender.com/api/health
   ```
   Deben verse `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options: DENY` y no debe aparecer `X-Powered-By`.
3. **Redirección HTTP→HTTPS:**
   ```bash
   curl -I http://<servicio>.onrender.com/api/solicitudes
   ```
   Debe responder con una redirección (301/308) hacia `https://`.
4. **Cabeceras del frontend:** `curl -I https://<proyecto>.vercel.app`.
5. **DevTools → Network:** abrir una petición de la API y mostrar la pestaña *Headers*.
