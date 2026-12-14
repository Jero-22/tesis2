# Firebase y directorio de profesionales — ZenPause

## Corrección aplicada en este ZIP

- Se quitó la inicialización de Firebase Storage del módulo de conexión. ZenPause conserva Firebase Spark para Authentication/Firestore y puede alojar fotos en un proveedor externo.
- Se agregó validación de la configuración Firebase y reutilización de la instancia de Firebase para evitar inicializaciones duplicadas.
- Se documentó el estado real de la aplicación: `app.js` aún usa `localStorage` para cuentas, perfiles y turnos. Por eso, los datos no se comparten entre navegadores, equipos ni usuarios. La presencia de `firebase.js` por sí sola no sincroniza nada.
- El directorio público solo presenta profesionales que completaron días y horarios. Un profesional debe iniciar sesión, entrar en **Mi perfil**, completar especialidad, días y horarios, y guardar el perfil.

## Verificación de Firebase Console

1. En Authentication → Sign-in method, habilitar **Correo electrónico/contraseña**.
2. En Firestore Database, crear la base de datos en la región elegida.
3. En Configuración del proyecto → Tus aplicaciones → Aplicación web, verificar que `apiKey`, `authDomain`, `projectId`, `messagingSenderId` y `appId` correspondan exactamente al proyecto.
4. En Authentication → Settings → Authorized domains, agregar el dominio donde se publica ZenPause. Para desarrollo usar `localhost` (no abrir los HTML con `file://`).
5. No habilitar Storage si se mantiene el almacenamiento externo de fotografías.

## Importante: antes de trabajar con usuarios reales

La autenticación propia basada en `localStorage` que conserva esta versión es solo una demostración local. No es seguro usarla como autenticación de producción. Para que el directorio y los turnos sean multiusuario hay que migrar el registro/inicio de sesión a Firebase Authentication y guardar perfiles/turnos en Firestore, con reglas que comprueben `request.auth.uid`. No se debe publicar una regla abierta de lectura/escritura.

## Cómo probar esta versión corregida

Ejecutar desde un servidor local (por ejemplo, Live Server) y mantener el mismo origen/puerto en todas las páginas. No abrir `index.html` directamente como archivo. Registrar un profesional, iniciar sesión con esa cuenta, abrir **Mi perfil**, completar especialidad, al menos un día y un horario válido (HH:MM), y guardar. Después cerrar sesión, entrar como usuario común y abrir **Profesionales**.
