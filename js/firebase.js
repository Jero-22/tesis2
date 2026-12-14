/*
 * Configuración Firebase de ZenPause.
 * Spark: usamos Authentication y Firestore. No inicializamos Firebase Storage,
 * porque las fotografías se alojan en un proveedor externo en el plan gratuito.
 * IMPORTANTE: este módulo es la conexión base; la versión actual de app.js
 * todavía conserva cuentas/turnos locales y requiere migrar esos flujos a
 * Firebase Auth + Firestore antes de funcionar entre distintos dispositivos.
 */
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBYk6X5XzPSPdLYR2Fck7rvskkbZThksAg",
  authDomain: "zenpause-10a68.firebaseapp.com",
  projectId: "zenpause-10a68",
  messagingSenderId: "367369535154",
  appId: "1:367369535154:web:15b12efed0d69c8e2213ab"
};

const required = ["apiKey", "authDomain", "projectId", "appId"];
const missing = required.filter(key => !String(firebaseConfig[key] || "").trim());
if (missing.length) {
  throw new Error(`Configuración Firebase incompleta. Revisá: ${missing.join(", ")}.`);
}

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const firebaseProjectId = firebaseConfig.projectId;
