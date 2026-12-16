
# 4. Auditoría Lighthouse, pruebas y conclusiones

## 4.1. Auditoría con Lighthouse

Se realizó una auditoría utilizando la herramienta Lighthouse de Google Chrome sobre la aplicación desplegada en Vercel.

La evaluación se ejecutó en modo Desktop, considerando las categorías de rendimiento, accesibilidad, buenas prácticas y SEO.

### Resultados obtenidos

| Categoría | Puntuación |
|---|---:|
| Performance (Rendimiento) | 99 |
| Accessibility (Accesibilidad) | 95 |
| Best Practices (Buenas prácticas) | 96 |
| SEO | 90 |

### Análisis de resultados

- **Performance (99):** la aplicación obtuvo un resultado sobresaliente en rendimiento.
- **Accessibility (95):** presenta un buen nivel de accesibilidad.
- **Best Practices (96):** obtuvo una puntuación favorable en las buenas prácticas evaluadas.
- **SEO (90):** presenta un buen resultado de optimización para motores de búsqueda.

Los resultados reflejan un buen nivel general de calidad en la aplicación. Se recomienda revisar las oportunidades de mejora identificadas por Lighthouse para continuar optimizando la solución.

### Evidencia de auditoría

![Resultados de Lighthouse](./capturas/lighthouse-auditoria-desktop.png)

## 4.2. Pruebas funcionales

Se realizaron pruebas funcionales sobre la aplicación desplegada para verificar el correcto funcionamiento de sus principales características.

| N.º | Prueba realizada | Resultado |
|---|---|---|
| 1 | Inicio de sesión con usuario de prueba | Correcto |
| 2 | Visualización del listado de solicitudes | Correcto |
| 3 | Filtrado de solicitudes por estado | Correcto |
| 4 | Registro de una nueva solicitud | Correcto |
| 5 | Actualización del estado de una solicitud | Correcto |
| 6 | Eliminación de una solicitud | Correcto |

### 4.2.1. Inicio de sesión

Se verificó el acceso al sistema mediante las credenciales de prueba, comprobando el ingreso al panel principal.

![Prueba de inicio de sesión](./capturas/prueba-login.png)

### 4.2.2. Visualización de solicitudes

Se comprobó que el sistema mostrara las solicitudes registradas y sus respectivos datos.

![Listado de solicitudes](./capturas/prueba-listado.png)

### 4.2.3. Filtro por estado

Se verificó que el filtro permitiera visualizar las solicitudes según el estado seleccionado.

![Filtro de solicitudes](./capturas/prueba-filtro-solicitudes.png)

### 4.2.4. Registro de solicitudes

Se creó una solicitud de prueba con datos ficticios y se comprobó su aparición en el listado.

![Confirmación del registro](./capturas/prueba-registro-confirmacion.png)

![Solicitud registrada en el listado](./capturas/prueba-registro-listado.png)

### 4.2.5. Actualización de estado

Se modificó el estado de la solicitud registrada, comprobando que el cambio se reflejara correctamente.

![Actualización de estado](./capturas/prueba-actualizacion-estado.png)

### 4.2.6. Eliminación de solicitudes

Se eliminó la solicitud de prueba y se verificó que desapareciera del listado.

![Confirmación de eliminación](./capturas/prueba-confirmacion-eliminacion.png)

![Listado después de eliminar](./capturas/prueba-listado-despues-eliminar.png)

## 4.3. Oportunidades de mejora

A partir de los resultados de Lighthouse, se proponen las siguientes oportunidades de mejora:

- Mantener la optimización de recursos para conservar el rendimiento.
- Continuar mejorando la accesibilidad de los componentes y formularios.
- Revisar periódicamente las buenas prácticas de desarrollo y seguridad.
- Mejorar los elementos SEO para facilitar la indexación del contenido.

Estas recomendaciones representan oportunidades de mejora y no implican que se hayan detectado errores específicos en la auditoría.

## 4.4. Conclusiones

La auditoría realizada mediante Lighthouse permitió evaluar el rendimiento, la accesibilidad, las buenas prácticas y el SEO de la plataforma, obteniendo puntuaciones de 99, 95, 96 y 90, respectivamente.

Asimismo, las pruebas funcionales permitieron comprobar el funcionamiento del inicio de sesión, la visualización y filtrado de solicitudes, el registro, la actualización y la eliminación de información.

En conclusión, las pruebas realizadas evidencian que las principales funcionalidades evaluadas de la plataforma responden correctamente en el entorno desplegado.

Se recomienda continuar aplicando mejoras para mantener la calidad, seguridad y experiencia de usuario del sistema.
