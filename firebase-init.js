// Configuração do Firebase Power Watts
const firebaseConfig = {
  apiKey: "AIzaSyBDBOKYFKfqHAhYRiNWM1zHntxG_7rRVvM",
  authDomain: "loja-power.firebaseapp.com",
  projectId: "loja-power",
  storageBucket: "loja-power.firebasestorage.app",
  messagingSenderId: "1027638864088",
  appId: "1:1027638864088:web:f7caaf5eb175ffcabe0fad"
};

// Inicializar Firebase apenas uma vez
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
    console.log("Firebase inicializado com sucesso!");
}

// Exportar db para uso global de forma segura
const db = firebase.firestore();
window.db = db;

// Garantir que o db esteja disponível imediatamente
console.log("Banco de dados Firestore pronto.");
