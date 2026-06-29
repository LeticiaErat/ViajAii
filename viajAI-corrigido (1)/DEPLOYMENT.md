# Guia de Deployment - ViajAI

## 🚀 Opção 1: Vercel (Recomendado)

### Pré-requisitos:
- Conta no GitHub
- Conta no Vercel (https://vercel.com)
- Projeto já em um repositório Git

### Passos:

1. **Fazer push para GitHub:**
```bash
git remote add origin https://github.com/seu-usuario/viajAI.git
git branch -M main
git push -u origin main
```

2. **Conectar ao Vercel:**
   - Acesse https://vercel.com/new
   - Clique em "Import Git Repository"
   - Selecione seu repositório `viajAI`
   - Vercel detectará automaticamente que é um projeto estático

3. **Configurar Variáveis de Ambiente:**
   - Na dashboard do Vercel, vá para Settings → Environment Variables
   - Adicione as variáveis necessárias (se houver):
     - `VITE_FIREBASE_API_KEY`
     - `VITE_FIREBASE_AUTH_DOMAIN`
     - etc.

4. **Deploy:**
   - Clique em "Deploy"
   - Seu site estará disponível em `https://seu-projeto.vercel.app`

---

## 🌐 Opção 2: GitHub Pages

### Pré-requisitos:
- Repositório público no GitHub

### Passos:

1. **Ativar GitHub Pages:**
   - Vá para Settings do repositório
   - Desça até "Pages"
   - Em "Source", selecione "Deploy from a branch"
   - Selecione `main` como branch
   - Clique em Save

2. **Seu site estará disponível em:**
   ```
   https://seu-usuario.github.io/viajAI
   ```

3. **Atualizar links (se necessário):**
   - Se usar GitHub Pages com subdiretório, atualize os caminhos relativos

---

## 🔐 Configurar Firebase

### 1. Criar Projeto Firebase:
   - Acesse https://console.firebase.google.com
   - Clique em "Criar projeto"
   - Dê um nome (ex: "viajAI")
   - Desative o Google Analytics (opcional)
   - Clique em "Criar projeto"

### 2. Ativar Autenticação:
   - No menu lateral, vá para "Build" → "Authentication"
   - Clique em "Get started"
   - Ative "Email/Password"
   - Ative "Google" (opcional)

### 3. Criar Firestore Database:
   - No menu lateral, vá para "Build" → "Firestore Database"
   - Clique em "Create database"
   - Selecione "Start in test mode" (para desenvolvimento)
   - Selecione a região mais próxima
   - Clique em "Create"

### 4. Obter Credenciais:
   - Vá para Settings do projeto (ícone de engrenagem)
   - Clique em "Project settings"
   - Na aba "General", desça até "Your apps"
   - Clique em "Add app" → "Web"
   - Copie o objeto de configuração

### 5. Atualizar firebase-config.js:
```javascript
const firebaseConfig = {
    apiKey: "SUA_API_KEY",
    authDomain: "seu-projeto.firebaseapp.com",
    projectId: "seu-projeto",
    storageBucket: "seu-projeto.appspot.com",
    messagingSenderId: "SEU_MESSAGING_SENDER_ID",
    appId: "SEU_APP_ID"
};
```

---

## 🔑 Configurar OpenAI API

### 1. Obter Chave da API:
   - Acesse https://platform.openai.com/api-keys
   - Clique em "Create new secret key"
   - Copie a chave

### 2. Adicionar à Aplicação:
   - A chave já está configurada em `js/main.js` e `js/create.js`
   - Para usar sua própria chave, substitua:
   ```javascript
   const OPENAI_API_KEY = 'sua-chave-aqui';
   ```

⚠️ **Atenção:** Nunca commite a chave da API no GitHub. Use variáveis de ambiente em produção.

---

## 🛡️ Segurança em Produção

### 1. Mover Chave OpenAI para Variáveis de Ambiente:
   - Crie um arquivo `.env.local` (não commitar):
   ```
   VITE_OPENAI_API_KEY=sua-chave-aqui
   ```

### 2. Usar Backend para Chamadas OpenAI:
   - Para máxima segurança, crie um backend simples (Node.js/Express)
   - Chame o backend do frontend
   - O backend chama a OpenAI com a chave protegida

### 3. Firestore Security Rules:
   - Vá para Firestore → Rules
   - Configure regras de acesso apropriadas:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read, write: if request.auth.uid == userId;
       }
       match /itineraries/{document=**} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```

---

## ✅ Checklist de Deployment

- [ ] Firebase configurado e credenciais atualizadas
- [ ] OpenAI API key configurada
- [ ] Repositório no GitHub
- [ ] Variáveis de ambiente configuradas
- [ ] Teste local funcionando
- [ ] Teste de autenticação Firebase
- [ ] Teste de geração de roteiros
- [ ] Links responsivos testados
- [ ] Performance otimizada
- [ ] Deploy em Vercel/GitHub Pages

---

## 🧪 Testar Antes de Deploy

```bash
# Servidor local
python3 -m http.server 8000

# Ou com Node.js
npx http-server
```

Acesse: http://localhost:8000

---

## 📞 Troubleshooting

### Firebase não inicializa:
- Verifique as credenciais em `firebase-config.js`
- Certifique-se de que o Firestore está ativado

### OpenAI retorna erro:
- Verifique se a chave da API está correta
- Confirme que tem créditos na conta OpenAI
- Verifique se o modelo `gpt-3.5-turbo` está disponível

### Autenticação não funciona:
- Verifique se Email/Password está ativado no Firebase
- Confirme que o domínio está autorizado

---

## 📚 Recursos Úteis

- [Documentação Vercel](https://vercel.com/docs)
- [Documentação Firebase](https://firebase.google.com/docs)
- [Documentação OpenAI](https://platform.openai.com/docs)
- [GitHub Pages](https://pages.github.com/)

---

**Pronto para deploy? Boa sorte! 🚀**
