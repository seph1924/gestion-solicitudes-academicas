# Plataforma de Gestión de Solicitudes Académicas
## Evaluación Integral (EI) – Programación Web II

**Institución:** ISIL  
**Curso:** Programación Web II  
**Código:** 30690  
**Periodo académico:** 202620  
**Evaluación:** Evaluación Integral (EI)  
**Sesión:** 16  

---

## 1. Integrantes y responsabilidades

| Parte | Integrante | Responsabilidad |
|---|---|---|
| 1 | Samuel Pacheco | Despliegue full-stack e infraestructura |
| 2 | Danny Posadas | Integración funcional y configuración remota |
| 3 | Josep Palacios | Seguridad de la aplicación |
| 4 | Miguel Villa | Integración y preparación de evidencias del proyecto |
| 5 | Juan Cáceres | Auditoría Lighthouse, pruebas funcionales y conclusiones |

## 2. Descripción del proyecto

La Plataforma de Gestión de Solicitudes Académicas es una aplicación web que permite a los estudiantes registrar y consultar solicitudes académicas, como rectificación de notas, reserva de matrícula, cartas de presentación y exámenes extemporáneos.

En esta Evaluación Integral se consolida el desarrollo realizado durante el curso, integrando frontend, backend y base de datos remota, además de implementar medidas de seguridad, despliegue en la nube, auditorías y pruebas funcionales.

## 3. Objetivos

### Objetivo general

Implementar y desplegar una aplicación web full-stack que permita gestionar solicitudes académicas de manera segura y eficiente.

### Objetivos específicos

- Desplegar el frontend en Vercel.
- Desplegar el backend en Render.
- Configurar MongoDB Atlas como base de datos remota.
- Integrar los servicios para garantizar el funcionamiento de extremo a extremo.
- Implementar mecanismos de seguridad mediante HTTPS, protección XSS y CSRF y Helmet.js.
- Ejecutar auditorías mediante Lighthouse.
- Realizar pruebas funcionales y documentar los resultados.

## 4. Tecnologías utilizadas

| Tecnología | Utilización |
|---|---|
| React | Desarrollo del frontend |
| Next.js | Renderizado SSR, SSG y rutas dinámicas |
| Node.js | Entorno de ejecución del backend |
| Express | Desarrollo de API REST |
| MongoDB Atlas | Base de datos en la nube |
| Mongoose | Gestión de datos en MongoDB |
| JWT | Autenticación |
| Axios | Comunicación HTTP |
| Helmet.js | Protección de cabeceras HTTP |
| Vercel | Despliegue del frontend |
| Render | Despliegue del backend |
| GitHub | Control de versiones y documentación |
| Lighthouse | Auditoría de calidad y rendimiento |

## 5. Estructura del proyecto

```text
gestion-solicitudes-academicas/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   └── utils/
│   └── package.json
│
├── frontend-react/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
│
├── frontend-nextjs/
│   ├── app/
│   ├── data/
│   └── package.json
│
├── docs/
│   └── ei/
│       ├── 01-atlas-render.md
│       ├── 02-integracion-end-to-end.md
│       ├── 03-https-helmet.md
│       ├── 04-lighthouse-pruebas.md
│       └── capturas/
│
├── README.md
└── package.json
```

## 6. Desarrollo de la Evaluación Integral

### Parte 1. Despliegue full-stack en la nube

Se realizó la configuración de los servicios necesarios para ejecutar la aplicación en un entorno de producción.

- Frontend desplegado en Vercel.
- Backend desplegado en Render.
- Base de datos configurada mediante MongoDB Atlas.
- Configuración de variables de entorno para la comunicación entre servicios.

**Enlaces de producción:**

- Frontend: https://gestion-solicitudes-academicas-puce.vercel.app
- Backend: https://gestion-solicitudes-api.onrender.com

Documentación: `docs/ei/01-atlas-render.md`

### Parte 2. Integración funcional y configuración remota

Se trabajó en la comunicación entre frontend, backend y base de datos remota para permitir el funcionamiento de las principales funcionalidades de la plataforma.

Se consideraron los siguientes procesos:

- Autenticación de usuarios.
- Consulta de solicitudes académicas.
- Registro de solicitudes.
- Actualización de información.
- Comunicación entre los servicios desplegados.

Documentación: `docs/ei/02-integracion-end-to-end.md`

### Parte 3. Seguridad de la aplicación

Se incorporaron mecanismos de seguridad para proteger la aplicación y reducir riesgos asociados a su exposición en Internet.

Se trabajaron los siguientes aspectos:

- HTTPS y certificados SSL.
- Protección contra ataques XSS.
- Protección contra ataques CSRF.
- Implementación de Helmet.js en Express.
- Configuración de seguridad y manejo de solicitudes.

Documentación: `docs/ei/03-https-helmet.md`

### Parte 4. Integración y revisión del proyecto

Se consolidaron los componentes desarrollados por el equipo y se organizaron las evidencias y documentación necesarias para la revisión de la solución.

### Parte 5. Auditoría Lighthouse, pruebas y conclusiones

Se realizó una auditoría utilizando Lighthouse de Google Chrome sobre la aplicación desplegada, en modo Desktop.

**Resultados obtenidos:**

| Categoría | Puntuación |
|---|---:|
| Performance | 99 |
| Accessibility | 95 |
| Best Practices | 96 |
| SEO | 90 |

Los resultados reflejan un desempeño favorable en las cuatro categorías evaluadas.

**Pruebas funcionales realizadas:**

| N.º | Prueba | Resultado |
|---|---|---|
| 1 | Inicio de sesión | Correcto |
| 2 | Visualización de solicitudes | Correcto |
| 3 | Filtro por estado | Correcto |
| 4 | Registro de solicitudes | Correcto |
| 5 | Actualización de estado | Correcto |
| 6 | Eliminación de solicitudes | Correcto |

Se verificó el funcionamiento de estas operaciones utilizando datos de prueba y comprobando los resultados directamente en la aplicación desplegada.

Documentación: `docs/ei/04-lighthouse-pruebas.md`

## 7. Evidencias del proyecto

Las evidencias de la Evaluación Integral se encuentran organizadas en `docs/ei/capturas/`.

Entre ellas se incluyen:

- Despliegue del frontend en Vercel.
- Despliegue del backend en Render.
- Configuración de la API.
- Comunicación entre frontend y backend.
- Registro e inicio de sesión.
- Configuración de seguridad.
- Resultados de Lighthouse.
- Pruebas funcionales de solicitudes.

## 8. Instalación y ejecución

### Requisitos

- Node.js.
- npm.
- MongoDB local para ejecución en entorno de desarrollo, o una URI de MongoDB Atlas configurada.

### Instalación

Clonar el repositorio:

```bash
git clone https://github.com/seph1924/gestion-solicitudes-academicas.git
cd gestion-solicitudes-academicas
```

Instalar dependencias:

```bash
npm install
npm install --prefix frontend-react
npm install --prefix backend
```

Configurar las variables de entorno utilizando los archivos `.env.example` correspondientes.

No publicar credenciales, contraseñas, tokens ni archivos `.env` reales.

### Ejecución

Para iniciar los servicios, utilizar los comandos definidos en los respectivos archivos `package.json`.

Frontend React:

```bash
cd frontend-react
npm run dev
```

Backend:

```bash
cd backend
npm run dev
```

Next.js:

```bash
cd frontend-nextjs
npm install
npm run dev
```

## 9. Conclusiones

La Evaluación Integral permitió consolidar los conocimientos adquiridos durante el curso mediante el desarrollo y despliegue de una aplicación web full-stack.

La integración de React, Node.js, Express y MongoDB Atlas permitió disponer de una solución que conecta sus principales componentes en un entorno remoto.

Asimismo, la incorporación de mecanismos de seguridad contribuye a proteger la aplicación y sus comunicaciones.

La auditoría Lighthouse permitió evaluar el rendimiento, la accesibilidad, las buenas prácticas y el SEO, obteniendo puntuaciones de 99, 95, 96 y 90, respectivamente.

Finalmente, las pruebas funcionales permitieron comprobar el comportamiento de las operaciones principales de la plataforma, incluyendo autenticación, consulta, registro, actualización y eliminación de solicitudes.

## 10. Video de exposición

**Video público de YouTube:** https://youtu.be/LL6kxBIghzU

Todos los integrantes participan en la exposición y presentan sus respectivas responsabilidades, procedimientos y resultados del proyecto.
