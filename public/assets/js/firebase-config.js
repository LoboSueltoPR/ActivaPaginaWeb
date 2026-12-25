// ============================================
//  CONFIGURACIÓN DE FIREBASE — Ensayos Activá
// ============================================
// Proyecto "activapage". Los ensayos se guardan en la colección "ensayos".

const firebaseConfig = {
    apiKey: "AIzaSyC2w8XLMkqgIsZ5UBaSUdSpty9MPfvmqkg",
  authDomain: "activapage.firebaseapp.com",
  projectId: "activapage",
  storageBucket: "activapage.firebasestorage.app",
  messagingSenderId: "1051911459899",
  appId: "1:1051911459899:web:c183886df6ed493460f81e"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Nombre de la colección donde viven los ensayos
const ENSAYOS_COL = 'ensayos';

// ============================================
//  USUARIOS DEL PANEL (Firebase Auth)
// ============================================
// Acá no van usuarios ni contraseñas: este archivo es público. Las cuentas se
// crean en la consola de Firebase, y qué autor es cada una sale de la colección
// "autores". El paso a paso está en el README; los permisos, en firestore.rules.
const auth = firebase.auth();
const AUTORES_COL = 'autores';
