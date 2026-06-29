# Configuração de Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

```
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# OpenAI Configuration
VITE_OPENAI_API_KEY=sk-your-openai-api-key

# Application Configuration
VITE_APP_NAME=ViajAI
VITE_APP_URL=http://localhost:8000
```

## Onde Obter as Credenciais

### Firebase
1. Acesse https://console.firebase.google.com
2. Selecione seu projeto
3. Vá para Settings → Project Settings
4. Desça até "Your apps"
5. Copie o objeto de configuração

### OpenAI
1. Acesse https://platform.openai.com/api-keys
2. Clique em "Create new secret key"
3. Copie a chave

## ⚠️ Importante

- **Nunca commite o arquivo `.env.local`** no Git
- O arquivo `.env.local` está no `.gitignore`
- Use este arquivo apenas para desenvolvimento local
- Em produção, configure as variáveis diretamente na plataforma de hospedagem (Vercel, etc)
