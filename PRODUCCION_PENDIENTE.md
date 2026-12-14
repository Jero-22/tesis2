# ZenPause — requisitos para producción multiusuario

El ZIP actual se puede publicar como demostración estática. Para que personas reales usen la misma plataforma desde distintos teléfonos y computadoras, estos puntos deben implementarse antes de lanzar el servicio:

1. **Backend y base de datos:** usuarios, perfiles, profesionales, disponibilidad, reservas, publicaciones, comentarios, reacciones y tickets de soporte.
2. **Autenticación:** proveedor seguro, verificación de correo, recuperación de contraseña y sesiones administradas por servidor.
3. **Autorización:** permisos verificados en el servidor para usuario, profesional y administrador. Nunca confiar en roles guardados en el navegador.
4. **Aprobación profesional:** flujo de revisión administrativo centralizado, registro de auditoría y publicación solo después de aprobar.
5. **Agenda:** disponibilidad centralizada, bloqueo transaccional de horarios, zonas horarias, cancelaciones y estados de cita.
6. **Correo:** confirmaciones, rechazos, cancelaciones y avisos al profesional mediante proveedor transaccional.
7. **Archivos:** almacenamiento de imágenes con límites de tamaño, validación de tipo y reglas de acceso.
8. **Privacidad y seguridad:** política de privacidad, términos, consentimiento, retención/eliminación de datos, HTTPS, copias de seguridad y monitoreo.
9. **Pruebas:** concurrencia de reservas, permisos, recuperación de cuenta, accesibilidad, navegadores móviles y carga.

No se incluyen claves privadas ni credenciales de servicios externos. La conexión real requiere migrar el registro/inicio de sesión a Firebase Authentication y guardar perfiles, profesionales y turnos en Firestore; el módulo js/firebase.js configura Authentication y Firestore, pero app.js todavía utiliza localStorage para esos flujos. Hasta completar estos pasos, mantener el sitio identificado como demo.
