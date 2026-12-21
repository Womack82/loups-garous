/* Configuration Firebase pour le mode « Chacun son téléphone ».
   Ces clés ne sont pas secrètes : ce sont les règles de la base (database.rules.json) qui protègent les données. */
window.FIREBASE_CONFIG = { config: {
  apiKey: "AIzaSyA4eR_q168MGQSho3S7TGfV0yGsKgOGZuI",
  authDomain: "loups-garous-4f777.firebaseapp.com",
  databaseURL: "https://loups-garous-4f777-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "loups-garous-4f777",
  storageBucket: "loups-garous-4f777.firebasestorage.app",
  messagingSenderId: "296130312205",
  appId: "1:296130312205:web:e0a90698f3fb4c4ba8fd44"
} };

/* Clé Google Cloud Text-to-Speech pour les voix naturelles (facultatif).
   Mettez la clé entre guillemets, par exemple "AIza…". Elle doit être restreinte au site womack82.github.io
   et à l'API Cloud Text-to-Speech (voir le README). Sans clé (null), l’app utilise la voix de l’appareil. */
window.GOOGLE_TTS_KEY = "AIzaSyD-TBjm4w6ZS3iutDAaDiKFO7Xao06PqI4";
