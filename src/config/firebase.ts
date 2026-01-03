import admin from "firebase-admin";

function initFirebaseAdmin() {
  if (admin.apps.length) return;

  try {
    // Prefer local service account JSON when available
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const serviceAccount = require("./firebase-key.json");
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount as admin.ServiceAccount)
    });
    return;
  } catch (e) {
    // Fallback to application default credentials (e.g., GOOGLE_APPLICATION_CREDENTIALS)
    try {
      admin.initializeApp({
        credential: admin.credential.applicationDefault()
      });
      console.warn("Initialized Firebase Admin with application default credentials.");
      return;
    } catch (e2) {
      console.warn("Firebase Admin initialization failed. Provide src/config/firebase-key.json or set GOOGLE_APPLICATION_CREDENTIALS.");
      throw e2;
    }
  }
}

initFirebaseAdmin();

export default admin;
