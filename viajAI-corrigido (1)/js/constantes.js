// js/constantes.js
// Constantes globais do projeto ViajAI

// ============================================
// 🔧 CONFIGURAÇÃO DA OPENAI
// ============================================
const OPENAI_CONFIG = {
    API_KEY: 'sk-sua-chave-aqui', // SUBSTITUIR COM SUA CHAVE APÓS CONFIGURAR OPENAI
    MODEL: 'gpt-3.5-turbo',
    MAX_TOKENS: 2000,
    TEMPERATURE: 0.7
};

// ============================================
// 📱 CONFIGURAÇÃO DO APLICATIVO
// ============================================
const APP_CONFIG = {
    APP_NAME: 'ViajAI',
    VERSION: '1.0.0',
    BASE_URL: window.location.origin,
    AMBIENTE: 'desenvolvimento' // ou 'producao'
};

// ============================================
// ✔️ REGRAS DE VALIDAÇÃO
// ============================================
const VALIDACAO = {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    SENHA_MIN: 8,
    DESTINO_MIN: 3,
    DESTINO_MAX: 50,
    DURACAO_MIN: 1,
    DURACAO_MAX: 365
};

// ============================================
// 💬 MENSAGENS DO APLICATIVO
// ============================================
const MENSAGENS = {
    // Cadastro
    CADASTRO_SUCESSO: '✅ Cadastro realizado com sucesso!',
    CADASTRO_ERRO: '❌ Erro ao realizar cadastro',
    EMAIL_JA_EXISTE: '⚠️ Este email já está cadastrado',
    SENHA_FRACA: '⚠️ Senha deve ter mínimo 8 caracteres, 1 maiúscula e 1 número',
    
    // Login
    LOGIN_SUCESSO: '✅ Logado com sucesso!',
    LOGIN_ERRO: '❌ Email ou senha incorretos',
    USUARIO_NAO_ENCONTRADO: '⚠️ Usuário não encontrado',
    SENHA_INCORRETA: '⚠️ Senha incorreta',
    
    // Roteiros
    ROTEIRO_GERANDO: '⏳ Gerando seu roteiro...',
    ROTEIRO_SUCESSO: '✅ Roteiro gerado com sucesso!',
    ROTEIRO_ERRO: '❌ Erro ao gerar roteiro',
    ROTEIRO_SALVO: '💾 Roteiro salvo com sucesso!',
    ROTEIRO_COMPARTILHADO: '📤 Link copiado para o clipboard!',
    ROTEIRO_EXPORTADO: '📥 PDF gerado com sucesso!',
    
    // Genéricos
    ERRO_GENERICO: '❌ Ocorreu um erro. Tente novamente.',
    SUCESSO_GENERICO: '✅ Operação realizada com sucesso!',
    PRECISA_LOGAR: '⚠️ Você precisa estar logado para isso.',
    PRECISA_DESTINO: '⚠️ Selecione um destino válido.',
    PRECISA_DURACAO: '⚠️ Selecione uma duração válida.',
    PRECISA_INTERESSES: '⚠️ Selecione pelo menos um interesse.'
};

// ============================================
// 🎯 LISTA DE INTERESSES
// ============================================
const INTERESSES_LISTA = [
    { value: 'cultura', icon: '🏛️', label: 'Cultura', emoji: '🏛️' },
    { value: 'gastronomia', icon: '🍽️', label: 'Gastronomia', emoji: '🍽️' },
    { value: 'natureza', icon: '🌿', label: 'Natureza', emoji: '🌿' },
    { value: 'aventura', icon: '🧗', label: 'Aventura', emoji: '🧗' },
    { value: 'compras', icon: '🛍️', label: 'Compras', emoji: '🛍️' },
    { value: 'praia', icon: '🏖️', label: 'Praia', emoji: '🏖️' },
    { value: 'musica', icon: '🎵', label: 'Música', emoji: '🎵' },
    { value: 'arte', icon: '🎨', label: 'Arte', emoji: '🎨' },
    { value: 'fotografia', icon: '📸', label: 'Fotografia', emoji: '📸' },
    { value: 'esportes', icon: '⚽', label: 'Esportes', emoji: '⚽' },
    { value: 'bem-estar', icon: '🧘', label: 'Bem-estar', emoji: '🧘' },
    { value: 'noturna', icon: '🌙', label: 'Vida Noturna', emoji: '🌙' }
];

// ============================================
// 🗺️ DESTINOS POPULARES
// ============================================
const DESTINOS_POPULARES = [
    { nome: 'Paris, França', emoji: '🗼' },
    { nome: 'Rio de Janeiro, Brasil', emoji: '🏖️' },
    { nome: 'Tóquio, Japão', emoji: '🗾' },
    { nome: 'Barcelona, Espanha', emoji: '🏛️' },
    { nome: 'Nova York, EUA', emoji: '🗽' },
    { nome: 'Bali, Indonésia', emoji: '🏝️' },
    { nome: 'Roma, Itália', emoji: '🏛️' },
    { nome: 'Amsterdã, Holanda', emoji: '🚲' },
    { nome: 'Estocolmo, Suécia', emoji: '❄️' },
    { nome: 'Singapura', emoji: '🌃' }
];

console.log('✅ Constantes carregadas com sucesso');
