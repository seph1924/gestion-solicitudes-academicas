
# EI · Actividad 2: Integración End-to-End entre Vercel y Render

**Responsable:** Integrante 2 – Integración end-to-end.

**Objetivo:** Integrar el frontend desplegado en Vercel con el backend desplegado en Render, verificando la comunicación entre ambos servicios, la configuración de variables de entorno y el funcionamiento del registro e inicio de sesión de usuarios en producción.

---

## 1. Arquitectura de integración

La aplicación utiliza una arquitectura distribuida en la nube, donde el frontend y el backend están alojados en plataformas independientes y se comunican mediante solicitudes HTTPS.

```text
                       Navegador
                           |
                          HTTPS
                           |
                           v
                Frontend React (Vercel)
   https://gestion-solicitudes-academicas-puce.vercel.app
                           |
                    HTTPS · Axios
                           |
                           v
                Backend Express (Render)
        https://gestion-solicitudes-api.onrender.com
                           |
                    mongodb+srv · TLS
                           |
                           v
                    MongoDB Atlas
                  gestion_solicitudes
```

| Componente | Plataforma | Función |
|---|---|---|
| Frontend | Vercel | Interfaz de usuario desarrollada en React |
| Backend | Render | Procesamiento de solicitudes mediante Express |
| Base de datos | MongoDB Atlas | Almacenamiento de información del sistema |

Esta arquitectura permite que los usuarios accedan a la aplicación desde Internet, mientras el frontend consume los servicios proporcionados por el backend y este administra las operaciones relacionadas con la base de datos.

## 2. Direcciones de despliegue y origen del proyecto

Para realizar la integración end-to-end se utilizaron dos servicios desplegados en plataformas independientes: Vercel para el frontend y Render para el backend.

### 2.1. Frontend desplegado en Vercel

**URL de producción:**

https://gestion-solicitudes-academicas-puce.vercel.app/

El proyecto de Vercel se creó a partir del repositorio de GitHub:

**Repositorio:** `gestion-solicitudes-academicas`

Dentro de este repositorio se encuentra la carpeta `frontend-react`, que contiene el código fuente del frontend desarrollado con React.

Para realizar el despliegue, se conectó el repositorio de GitHub con Vercel y se seleccionó la carpeta `frontend-react` como directorio raíz del proyecto.

**Configuración utilizada en Vercel:**

| Configuración | Valor |
|---|---|
| Repositorio conectado | `gestion-solicitudes-academicas` |
| Directorio raíz (Root Directory) | `frontend-react` |
| Plataforma de despliegue | Vercel |
| URL de producción | `https://gestion-solicitudes-academicas-puce.vercel.app/` |

**Estructura del repositorio:**

```text
gestion-solicitudes-academicas/
│
├── backend/
│   └── Código fuente del backend Express
│
├── frontend-react/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── Código fuente del frontend React
│
└── render.yaml
```

De esta manera, Vercel obtiene el código directamente desde el repositorio de GitHub y construye el frontend utilizando el contenido de la carpeta `frontend-react`.

**Evidencias:**

- `vercel-repositorio.png`
- `vercel-directorio-frontend.png`
- `frontend-vercel.png`

### 2.2. Backend desplegado en Render

**URL de producción:**

https://gestion-solicitudes-api.onrender.com

El backend está alojado en Render y forma parte del mismo repositorio de GitHub.

El servicio utiliza la carpeta `backend` del repositorio, donde se encuentra la aplicación desarrollada con Node.js y Express.

El despliegue del backend fue realizado por el Integrante 1, responsable de la base de datos y el backend en la nube. Para la integración se utilizó la URL pública proporcionada por dicho integrante.

Se verificó la disponibilidad del servicio mediante su dirección pública.

**Evidencia:**

- `backend-render.png`

### 2.3. Resumen de los servicios desplegados

| Componente | Plataforma | Directorio del repositorio | Dirección |
|---|---|---|---|
| Frontend React | Vercel | `frontend-react/` | https://gestion-solicitudes-academicas-puce.vercel.app/ |
| Backend Express | Render | `backend/` | https://gestion-solicitudes-api.onrender.com |
| Base de datos | MongoDB Atlas | Servicio remoto | `gestion_solicitudes` |

Esta organización permite mantener el frontend y el backend dentro de un mismo repositorio, mientras cada servicio se despliega de manera independiente en su respectiva plataforma.

## 3. Configuración de comunicación entre servicios

Para permitir que el frontend pueda comunicarse con el backend, se utilizaron variables de entorno para establecer la dirección del servidor y autorizar las solicitudes provenientes del dominio correspondiente.

### 3.1. Configuración CORS en el backend (Render)

Se coordinó con el Integrante 1, responsable del backend en la nube y con acceso al panel de Render, la actualización de la variable de entorno `CORS_ORIGIN`, estableciendo el dominio del frontend:

```env
CORS_ORIGIN=https://gestion-solicitudes-academicas-puce.vercel.app
```

Esta variable permite que el backend Express autorice las solicitudes provenientes del dominio especificado.

La configuración se realizó directamente en el backend, no en el frontend.

Inicialmente, la aplicación presentaba un error de comunicación CORS al intentar realizar solicitudes desde Vercel hacia Render.

Después de actualizar la variable de entorno y aplicar el despliegue correspondiente, se permitió la comunicación entre ambos servicios.

**Evidencia:**

- `cors-antes-y-despues.png`

Esta captura muestra el problema inicial de comunicación y el resultado satisfactorio después de la actualización de CORS.

### 3.2. Configuración de la URL de la API en el frontend (Vercel)

Para que el frontend conozca la dirección del backend, se utiliza la variable de entorno `VITE_API_URL`, configurada en Vercel.

El valor establecido es:

```env
VITE_API_URL=https://gestion-solicitudes-api.onrender.com
```

Esta variable contiene la dirección pública del backend desplegado en Render y permite que el frontend realice solicitudes a los servicios de la API.

Las rutas utilizadas por Axios deben coincidir con los endpoints definidos en el backend.

**Evidencia:**

- `configuracion-api-vercel.png`

### 3.3. Diferencia entre las variables de entorno

| Variable | Plataforma | Función |
|---|---|---|
| `CORS_ORIGIN` | Render | Autoriza el dominio del frontend |
| `VITE_API_URL` | Vercel | Indica la dirección del backend |

Ambas configuraciones permiten establecer correctamente la comunicación entre los servicios.

## 4. Comunicación mediante API REST

El frontend utiliza Axios para realizar solicitudes al backend mediante los endpoints de la API REST.

La dirección base del backend utilizada por el frontend es:

```text
https://gestion-solicitudes-api.onrender.com
```

La comunicación sigue el siguiente flujo:

1. El usuario interactúa con la aplicación desde el navegador.
2. El frontend realiza una solicitud mediante Axios.
3. La solicitud llega al backend desplegado en Render.
4. Express procesa la petición y ejecuta la operación correspondiente.
5. Cuando es necesario, el backend consulta o modifica información en MongoDB Atlas.
6. El backend devuelve una respuesta al frontend.
7. React presenta el resultado al usuario.

Las solicitudes se realizan mediante HTTPS para proteger la información transmitida.

### 4.1. Flujo de comunicación

```text
Usuario
   |
   v
Frontend React (Vercel)
   |
   | Solicitud mediante Axios
   v
Backend Express (Render)
   |
   | Validación y procesamiento
   v
MongoDB Atlas
   |
   | Respuesta de la base de datos
   v
Backend Express (Render)
   |
   | Respuesta JSON
   v
Frontend React (Vercel)
   |
   v
Resultado mostrado al usuario
```

**Evidencia:**

- `comunicacion-frontend-backend.png`

Esta captura permite observar las solicitudes realizadas desde el frontend hacia el backend y comprobar la comunicación entre ambos servicios.

## 5. Registro e inicio de sesión en producción

Para comprobar el funcionamiento de la autenticación del sistema, se utiliza el frontend desplegado en Vercel y el backend alojado en Render.

### 5.1. Registro de usuarios desde el frontend

Los usuarios pueden crear una cuenta directamente desde el formulario de registro de la aplicación desplegada en Vercel.

**URL de registro:**

https://gestion-solicitudes-academicas-puce.vercel.app/registro

Desde esta pantalla, el usuario introduce los datos solicitados en el formulario.

El frontend envía la información al backend mediante una solicitud HTTP. Express procesa la petición y registra al usuario en la base de datos MongoDB Atlas.

De esta manera, el registro se realiza directamente desde la aplicación en producción, sin necesidad de crear usuarios manualmente mediante Postman.

**Evidencias:**

- `registro-usuario.png`: formulario de registro de usuarios.
- `registro-usuario-exitoso.png`: resultado satisfactorio del registro de un usuario.

### 5.2. Inicio de sesión desde el frontend

Una vez creada la cuenta, el usuario puede acceder al sistema mediante el formulario de inicio de sesión.

**URL de inicio de sesión:**

https://gestion-solicitudes-academicas-puce.vercel.app/login

El usuario introduce su correo electrónico y contraseña. El frontend envía las credenciales al backend desplegado en Render, donde se realiza la validación correspondiente.

Después de validar las credenciales, el backend establece la cookie de autenticación correspondiente y permite al usuario acceder al sistema.

Este procedimiento permite comprobar el funcionamiento del proceso de autenticación entre el frontend de Vercel y el backend de Render.

**Evidencias:**

- `inicio-sesion.png`: formulario de inicio de sesión.
- `inicio-sesion-exitoso.png`: acceso satisfactorio al sistema después de la autenticación.

## 6. Verificación de la integración

Después de actualizar la configuración CORS, se comprobó el acceso al frontend y la comunicación con el backend.

| Prueba | Resultado |
|---|---|
| Acceso al frontend desde Vercel | Verificado |
| Disponibilidad del backend en Render | Verificado |
| Conexión del repositorio de GitHub con Vercel | Realizada |
| Selección de `frontend-react` como directorio raíz | Realizada |
| Actualización del dominio permitido en CORS | Realizada |
| Configuración de `VITE_API_URL` | Realizada |
| Comunicación entre frontend y backend | Verificada |
| Registro de usuarios desde Vercel | Verificado |
| Inicio de sesión desde Vercel | Verificado |

## 7. Consideraciones técnicas

Durante la integración se identificaron aspectos importantes para garantizar el funcionamiento del sistema:

- **Cookies JWT:** la configuración de cookies debe permitir la autenticación entre los dominios de Vercel y Render.
- **Credenciales:** Axios debe utilizar `withCredentials: true` cuando corresponda.
- **HTTPS:** se mantiene la comunicación cifrada entre frontend y backend.
- **Tiempo de espera:** se debe considerar que Render puede tardar en responder cuando reactiva su servicio después de un período de inactividad.
- **CORS:** se mantiene autorizado el dominio legítimo del frontend.
- **Rutas de la API:** los endpoints utilizados por Axios deben coincidir con las rutas definidas en Express.
- **Variables de entorno:** las direcciones de los servicios deben mantenerse correctamente configuradas en sus respectivas plataformas.

## 8. Evidencias

Se recopilaron evidencias gráficas para demostrar el proceso de integración del frontend desplegado en Vercel con el backend alojado en Render.

Las capturas documentan la configuración del proyecto, las variables de entorno, la solución del problema CORS y las pruebas de funcionamiento en producción.

### 8.1. Despliegue y configuración de Vercel

- `vercel-repositorio.png`: evidencia de la conexión del repositorio de GitHub `gestion-solicitudes-academicas` con Vercel.
- `vercel-directorio-frontend.png`: configuración de `frontend-react` como directorio raíz del proyecto.
- `frontend-vercel.png`: aplicación desplegada y accesible desde Vercel.
- `configuracion-api-vercel.png`: configuración de la variable de entorno `VITE_API_URL`.

### 8.2. Disponibilidad del backend y solución CORS

- `backend-render.png`: evidencia de disponibilidad del backend desplegado en Render.
- `cors-antes-y-despues.png`: comparación del error CORS inicial y la conexión exitosa después de actualizar `CORS_ORIGIN` en Render.
- `comunicacion-frontend-backend.png`: evidencia de las solicitudes de comunicación entre el frontend y el backend.

### 8.3. Pruebas de registro y autenticación

- `registro-usuario.png`: formulario de registro de usuarios desde el frontend.
- `registro-usuario-exitoso.png`: resultado satisfactorio del registro de un usuario.
- `inicio-sesion.png`: formulario de inicio de sesión de la aplicación.
- `inicio-sesion-exitoso.png`: evidencia del acceso satisfactorio al sistema después de la autenticación.

Todas las evidencias se encuentran almacenadas en el directorio `docs/ei/capturas/` del repositorio.

## 9. Conclusiones

La integración end-to-end permitió conectar el frontend desplegado en Vercel con el backend alojado en Render.

Para el despliegue del frontend, se conectó el repositorio de GitHub `gestion-solicitudes-academicas` con Vercel y se seleccionó la carpeta `frontend-react` como directorio raíz del proyecto. Esto permitió publicar la aplicación React y disponer de una dirección pública para acceder al sistema.

Se coordinó con el Integrante 1 la actualización de la variable de entorno `CORS_ORIGIN` en el backend para autorizar el dominio correcto del frontend, solucionando el problema de comunicación entre ambos servicios.

Asimismo, se configuró la variable `VITE_API_URL`, utilizada por el frontend para establecer la dirección del backend desplegado en Render.

También se verificó el proceso de registro e inicio de sesión directamente desde la aplicación desplegada en Vercel, permitiendo que los usuarios creen sus propias cuentas y accedan al sistema mediante el backend en producción.

Estas actividades permitieron integrar los servicios desplegados en la nube y establecer la comunicación entre el frontend, el backend y la base de datos.

---

**Responsable:** Integrante 2 – Integración end-to-end.

**Actividad:** Integración del frontend de Vercel con el backend de Render y verificación del registro e inicio de sesión en producción.