# EI · Actividad 1: Base de datos en MongoDB Atlas y backend en Render

**Responsable:** Integrante 1, base de datos y backend en la nube
**Objetivo:** dejar la API REST (Node.js/Express) desplegada en **Render**, conectada a una base de datos remota en **MongoDB Atlas**, para que el frontend de **Vercel** la consuma.

---

## 1. Arquitectura

```
 Navegador
    │  HTTPS
    ▼
 Frontend React (Vercel)            https://gestion-solicitudes-academicas.vercel.app
    │  HTTPS · Axios · cookie JWT
    ▼
 Backend Express (Render)           https://<servicio>.onrender.com/api
    │  TLS · mongodb+srv
    ▼
 Base de datos (MongoDB Atlas)      cluster M0 · base "gestion_solicitudes"
```

| Componente | Plataforma | Qué contiene |
|---|---|---|
| Frontend | Vercel | React + Vite (y el proyecto Next.js) |
| Backend | Render (Web Service, plan Free) | Carpeta `backend/` del repositorio |
| Base de datos | MongoDB Atlas (cluster M0, gratuito) | Colecciones `solicitudes` y `usuarios` |

## 2. Qué se preparó en el código

| Archivo | Cambio | Por qué |
|---|---|---|
| `render.yaml` (raíz) | **Blueprint** de Render: servicio `gestion-solicitudes-api`, `rootDir: backend`, `npm ci`, `npm start`, health check y variables | Infraestructura como código: el despliegue se puede repetir y revisar, y no depende de clics en el panel |
| `backend/package.json` | `"engines": { "node": "22.x" }` | Render usa la misma versión de Node que en desarrollo |
| `backend/src/config/db.js` | Tiempo límite de conexión (10 s), indicación de si conecta a Atlas o a local, y **pistas de error** (IP no autorizada, credenciales, cluster inexistente) | Diagnóstico rápido en los logs de Render, **sin imprimir la URI** (que contiene la contraseña) |
| `backend/src/seed.js` | Contra una base remota exige `--confirmar` | El seed borra las solicitudes y evita vaciar Atlas por accidente |
| `backend/.env.example` | Formato de la URI de Atlas (sin valores reales) | Guía para el equipo sin exponer secretos |

Lo que **ya existía** en el backend y se aprovecha en Render:
- `PORT` se lee de `process.env.PORT`; Render lo asigna automáticamente.
- En producción, el servidor **no arranca** si faltan `MONGODB_URI`, `CORS_ORIGIN` o `JWT_SECRET`.
- `GET /api/health` responde `200` solo si MongoDB está conectado, y `503` si no. Render lo usa como *health check*.
- Cierre ordenado con `SIGTERM`, que es la señal que envía Render al redesplegar.

## 3. Variables de entorno en Render

| Variable | Valor | Dónde se define |
|---|---|---|
| `NODE_ENV` | `production` | `render.yaml` |
| `MONGODB_URI` | URI de Atlas (secreta) | **Panel de Render** (`sync: false`) |
| `JWT_SECRET` | Generada por Render (256 bits) | `render.yaml` con `generateValue: true` |
| `JWT_EXPIRES_IN` | `1h` | `render.yaml` |
| `CORS_ORIGIN` | `https://gestion-solicitudes-academicas.vercel.app` | `render.yaml` (si hay más frontends, separar con comas) |
| `LOG_LEVEL` | `info` | `render.yaml` |
| `PORT` | La asigna Render | Automático |

> 🔒 **Nunca** se suben al repositorio la URI de Atlas, la contraseña de la base ni el `JWT_SECRET`.

## 4. Paso a paso: MongoDB Atlas

1. Entrar a https://www.mongodb.com/cloud/atlas y crear una cuenta (o iniciar sesión).
2. **Create cluster** → plan **M0 (Free)** → proveedor AWS → región cercana (p. ej. `us-east-1`) → nombre `Cluster0`.
3. **Database Access** → *Add New Database User*:
   - Usuario: `api_solicitudes`
   - Contraseña: generarla con *Autogenerate* (sin caracteres especiales evita problemas en la URI) y **guardarla en un lugar seguro**.
   - Rol: *Read and write to any database*.
4. **Network Access** → *Add IP Address* → **`0.0.0.0/0`** (*Allow access from anywhere*).
   - Motivo: el plan gratuito de Render **no tiene IP fija**, así que no se puede autorizar una sola IP. El acceso sigue protegido por usuario y contraseña, y por TLS.
5. **Connect** → *Drivers* → copiar la URI y **agregar el nombre de la base** antes del `?`:
   ```
   mongodb+srv://api_solicitudes:<CONTRASEÑA>@cluster0.xxxxx.mongodb.net/gestion_solicitudes?retryWrites=true&w=majority
   ```
6. **(Opcional) Cargar datos de ejemplo en Atlas** desde tu computadora:
   ```bash
   cd backend
   # En backend/.env reemplazar temporalmente MONGODB_URI por la URI de Atlas
   npm run seed -- --confirmar
   # Luego devolver MONGODB_URI a la local (el .env no se sube a GitHub)
   ```
7. Evidencia: captura del cluster en Atlas y de *Browse Collections* con los datos (sin mostrar la contraseña).

## 5. Paso a paso: Render

> El `render.yaml` debe estar en la rama `main` (después del merge del PR).

1. Entrar a https://render.com e iniciar sesión **con GitHub**.
2. **New +** → **Blueprint** → elegir el repositorio `gestion-solicitudes-academicas` (rama `main`).
3. Render lee el `render.yaml` y muestra el servicio `gestion-solicitudes-api`. Pide el valor de **`MONGODB_URI`**: pegar la URI de Atlas del paso 4.5.
4. **Apply** → Render instala (`npm ci`) y arranca (`npm start`). En **Logs** debe aparecer:
   ```
   "mensaje":"MongoDB conectado","proveedor":"MongoDB Atlas", ...
   "mensaje":"Servidor escuchando en http://localhost:10000","entorno":"production"
   ```
5. Copiar la URL pública del servicio, por ejemplo `https://gestion-solicitudes-api.onrender.com`.
6. Verificar en el navegador:
   - `https://<servicio>.onrender.com/api/health` → `"ok":true`, `"entorno":"production"`, `"baseDeDatos":"conectado"`
7. Evidencias: capturas del panel de Render (*Deploy live*), de los logs y de la respuesta de `/api/health` (fíjate en el candado HTTPS).

**Alternativa sin Blueprint** (si el Blueprint fallara): *New + → Web Service* → mismo repositorio → *Root Directory* `backend` → Build `npm ci` → Start `npm start` → *Health Check Path* `/api/health` → cargar a mano las variables de la sección 3 (para `JWT_SECRET`, una clave larga aleatoria).

### Errores frecuentes (los logs muestran la `pista`)

| Pista en el log | Solución |
|---|---|
| "Atlas rechazó la conexión: revisar Network Access" | Agregar `0.0.0.0/0` en Network Access |
| "Usuario o contraseña de la base de datos incorrectos" | Revisar el usuario y la contraseña de la URI (los caracteres especiales deben ir codificados) |
| "No se pudo resolver el host del cluster" | La URI está mal copiada (nombre del cluster) |
| "Faltan variables de entorno obligatorias en producción" | Falta `MONGODB_URI` en el panel de Render |

## 6. Pruebas realizadas (local, simulando Render)

Se ejecutó el backend con `NODE_ENV=production` y `PORT=10000`, igual que en Render:

```
GET /api/health                                   → 200 {"ok":true,"entorno":"production","baseDeDatos":"conectado"}
CORS con Origin https://...vercel.app             → Access-Control-Allow-Origin: https://gestion-solicitudes-academicas.vercel.app
                                                    Access-Control-Allow-Credentials: true
CORS con Origin https://sitio-malicioso.com       → sin cabecera Access-Control-Allow-Origin (el navegador lo bloquea)
Arranque en producción sin variables              → "Faltan variables de entorno obligatorias en producción: MONGODB_URI, CORS_ORIGIN, JWT_SECRET"
Seed contra URI de Atlas sin --confirmar          → se detiene sin borrar nada
URI de Atlas con cluster inexistente              → log con "pista": "No se pudo resolver el host del cluster..." (la contraseña no aparece)
```

---

## 7. Entrega a los demás integrantes

Cuando el backend esté en línea, compartir con el equipo **solo la URL pública** de Render (nunca la URI de Atlas).

### Integrante 2: Integración end-to-end
- En **Vercel** → *Settings → Environment Variables*: `VITE_API_URL = https://<servicio>.onrender.com/api` → **Redeploy**.
- **Cookie entre dominios:** el frontend (`vercel.app`) y el backend (`onrender.com`) son sitios distintos. En `backend/src/controllers/usuario.controller.js`, la cookie debe usar `sameSite: 'none'` y `secure: true` en producción; hoy usa `sameSite: 'lax'`, que **no envía la cookie** entre sitios distintos.
- Agregar `app.set('trust proxy', 1)` en `backend/src/app.js`. Render pone un proxy HTTPS delante de Express.
- **Render Free se duerme** tras unos 15 minutos sin uso, y la primera petición puede tardar cerca de un minuto. El `timeout` de Axios en `frontend-react/src/services/api.js` es de 8 s, así que la primera carga fallará con "El servidor tardó demasiado". Hay que subir el timeout o "despertar" la API con `/api/health` antes de la demo.
- Si se despliega el proyecto **Next.js**, agregar su URL a `CORS_ORIGIN` en Render (separada por coma).

### Integrante 3: HTTPS/SSL y Helmet.js
- Render y Vercel ya sirven con **HTTPS y certificado SSL automático** (Let's Encrypt). Sirve como evidencia: el candado del navegador y el detalle del certificado.
- Helmet.js se agrega en `backend/src/app.js` como primer middleware; después hay que redesplegar (Render lo hace solo al hacer merge en `main`).

### Integrante 4: XSS y CSRF
- ⚠️ **Hallazgo:** las rutas de `/api/solicitudes` (`backend/src/routes/solicitudes.routes.js`) **no usan `verificarAutenticacion`**. El JWT solo protege las pantallas de React, no la API: con la API pública en Render, cualquiera podría leer o borrar solicitudes con `curl`. Hay que proteger estas rutas con el middleware existente (`backend/src/middlewares/authMiddleware.js`), coordinándolo con el Integrante 2.
- Con `sameSite: 'none'`, la cookie viaja en peticiones entre sitios, así que la **protección CSRF es necesaria**.

### Integrante 5: Lighthouse y README
- URLs para el README: frontend en Vercel y backend en Render (`/api/health`).
- Lighthouse se ejecuta sobre la URL de Vercel ya conectada a Render.
- Las capturas de esta actividad van en `docs/ei/capturas/`.
