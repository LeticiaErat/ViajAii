// CONFIGURAÇÃO DO FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyAWtkSqWiUt942xIfmh06QhVm9sXVG7H_g",
  authDomain: "viajai-4413b.firebaseapp.com",
  projectId: "viajai-4413b",
  storageBucket: "viajai-4413b.firebasestorage.app",
  messagingSenderId: "983468661218",
  appId: "1:983468661218:web:dfffe8980bb3c55e18c1bb",
  measurementId: "G-RXRZN4P6M4"
};

// Inicializar Firebase
let app;
let auth;

try {
    app = firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    
    // Configurar persistência de autenticação
    auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
        .catch((error) => {
            console.error("Erro ao configurar persistência:", error);
        });
    
    console.log('✓ Firebase inicializado com sucesso!');
} catch (error) {
    console.error('✗ Erro ao inicializar Firebase:', error);
    console.warn('⚠️ Configure suas credenciais do Firebase em js/config-firebase.js');
    console.warn('📖 Veja o arquivo CONFIGURAR_FIREBASE.md para instruções');
}

// Exportar para uso em outros arquivos
window.firebaseApp = app;
window.firebaseAuth = auth;

// Configuração da OpenAI API (Global)
window.OPENAI_API_KEY = "";
console.log('✅ OpenAI API Key configurada');