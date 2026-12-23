// Optional Firebase Realtime Config for cross-device Rider <-> Captain live sync.
// Paste your Firebase Web App credentials below when ready.
window.JHOOMZY_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  databaseURL: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
window.JHOOMZY_SYNC_ENABLED = Boolean(window.JHOOMZY_FIREBASE_CONFIG.apiKey);
