# ZenPause — versión web mejorada

Aplicación web progresiva (PWA) construida con HTML, CSS y JavaScript vanilla. No requiere compilación ni dependencias para ejecutar la interfaz.

## Qué incluye

- **Identidad visual:** logotipo horizontal con fondo transparente (PNG), optimizado para encabezados claros u oscuros. Los íconos de instalación conservan su fondo de aplicación.

- **Inicio:** presentación de ZenPause y accesos a las herramientas.
- **Enfoque:** temporizador configurable, pausa/reanudación, reinicio, pantalla completa y registro de sesiones.
- **Estadísticas:** minutos de enfoque, sesiones, días activos, racha y resumen semanal.
- **Comunidad:** publicaciones con imagen, búsqueda, filtros, reacciones, comentarios y eliminación por autoría.
- **Profesionales:** registro con rol profesional, estado pendiente, directorio de aprobados, búsqueda por especialidad, perfil público con foto/modalidad/ubicación, disponibilidad y solicitud de turnos.
- **Perfil:** edición de datos, foto, consulta/cancelación de turnos y exportación de citas confirmadas al calendario.
- **Administración:** panel local para aprobar/rechazar profesionales, moderar publicaciones, consultar usuarios, reservas y mensajes de soporte.
- **Soporte:** formulario de consultas.
- **Instalación:** PWA, instrucciones móviles y QR.
- **Preferencias:** modo claro/oscuro persistente.

## Ejecutar localmente

1. Descomprimí el ZIP.
2. Abrí la carpeta `tesis2-main` en Visual Studio Code.
3. Iniciá un servidor local desde esa carpeta:

   ```bash
   python -m http.server 5501
   ```

4. Abrí `http://localhost:5501`.

También podés usar la extensión Live Server. No abras el proyecto con `file://`.

## Publicar una demo en Internet

El proyecto es estático y se puede publicar como **demo** en Netlify, Cloudflare Pages o GitHub Pages:

- Subí el contenido de esta carpeta a un repositorio Git o cargá la carpeta en el servicio de hosting.
- Configurá la carpeta de publicación como la raíz del proyecto (`tesis2-main`, donde está `index.html`).
- No hace falta comando de build ni directorio de salida adicional.
- Activá HTTPS en el proveedor. La instalación PWA requiere HTTPS (salvo localhost).
- Probá las rutas `pages/inicio.html`, `pages/profesionales.html`, `pages/perfil.html` y `pages/admin.html` después de publicar.

## IMPORTANTE: antes de abrir el servicio al público

Esta entrega es una **demo funcional local**, no un servicio multiusuario de producción. Los datos se guardan en `localStorage` del navegador. Esto implica:

- Dos personas en dispositivos diferentes no comparten cuentas, publicaciones, reservas ni estadísticas.
- El panel administrador solo ve los datos de ese navegador; la aprobación profesional no se comparte con otros usuarios.
- Las reservas no tienen bloqueo transaccional de horarios en un servidor; dos dispositivos podrían solicitar el mismo horario.
- No se envían emails reales ni notificaciones push desde un servidor.
- La autenticación y los roles locales no son una barrera de seguridad: un usuario puede manipular datos desde las herramientas del navegador.
- La PWA no puede bloquear aplicaciones instaladas ni medir por sí sola el tiempo total de pantalla del teléfono.

**No uses esta versión para gestionar datos personales reales ni la anuncies como plataforma pública de turnos hasta completar el backend.** Para una puesta en producción real hay que integrar autenticación segura, base de datos central, autorización del lado servidor, reservas atómicas, almacenamiento privado de imágenes, correo transaccional, recuperación de contraseña, copias de seguridad, monitoreo y políticas legales/de privacidad. También hay que configurar credenciales y dominio propios; no se incluyen secretos en este ZIP.

## Verificación técnica realizada

- JavaScript validado sintácticamente con `node --check js/app.js`.
- Service worker actualizado a `v10` para renovar el caché tras publicar.
- Encabezados básicos de seguridad y caché definidos en `_headers` (proveedores compatibles, como Netlify).
- Interfaz profesional refinada para pantallas grandes y móviles.

## Estructura

- `index.html`: entrada y redirección a Inicio.
- `pages/`: páginas de cada sección.
- `css/styles.css`: estilos, responsive y temas.
- `js/app.js`: interacciones y almacenamiento local de demostración.
- `js/vendor/qrcode.js`: generación de QR.
- `manifest.webmanifest`: configuración PWA.
- `sw.js`: caché offline.
- `assets/`: logo e íconos.
