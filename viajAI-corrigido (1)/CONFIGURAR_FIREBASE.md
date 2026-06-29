# 🔥 Guia Completo: Configurar Firebase no ViajAI

Este guia te mostra passo a passo como configurar o Firebase para o ViajAI funcionar com autenticação e armazenamento de dados.

---

## 📋 Pré-requisitos

- Conta Google (Gmail)
- Navegador web (Chrome, Firefox, Edge, Safari)
- Projeto ViajAI descompactado

---

## 🚀 Passo 1: Criar um Projeto Firebase

### 1.1 Acesse o Console Firebase

1. Abra: **https://console.firebase.google.com/**
2. Clique em **"Entrar"** com sua conta Google
3. Clique em **"Criar um projeto"**

### 1.2 Preencha os Dados do Projeto

1. **Nome do Projeto**: Digite `ViajAI` (ou outro nome que preferir)
2. Clique em **"Continuar"**

### 1.3 Ative o Google Analytics (Opcional)

- Você pode desabilitar se quiser
- Clique em **"Criar projeto"**
- Aguarde alguns segundos...

### 1.4 Acesse seu Projeto

- Quando terminar, clique em **"Continuar"**
- Você verá o Dashboard do Firebase

---

## 🔐 Passo 2: Ativar Autenticação por Email

### 2.1 Abra a Seção de Autenticação

1. No menu esquerdo, clique em **"Autenticação"** (ou "Authentication")
2. Clique na aba **"Provedores de login"**
3. Clique em **"Adicionar novo provedor"** (ou "Add new provider")

### 2.2 Ative Email/Senha

1. Procure por **"Email/Senha"** na lista
2. Clique nele
3. Ative o toggle **"Email/Senha"**
4. Clique em **"Salvar"**

### 2.3 Ative Login com Google

1. Clique em **"Adicionar novo provedor"** novamente
2. Procure por **"Google"**
3. Ative o toggle
4. Preencha:
   - **Nome do projeto**: ViajAI
   - **Email de suporte**: seu@email.com
5. Clique em **"Salvar"**

---

## 🔑 Passo 3: Obter as Credenciais do Firebase

### 3.1 Acesse as Configurações do Projeto

1. No menu esquerdo, clique no ícone de **engrenagem** (⚙️)
2. Clique em **"Configurações do projeto"**

### 3.2 Vá para a Aba "Seu Aplicativo"

1. Clique na aba **"Seus aplicativos"**
2. Procure por um aplicativo web (ícone `</>`), ou clique em **"Adicionar app"**
3. Selecione **"Web"** (ícone `</>`)

### 3.3 Registre seu Aplicativo Web

1. **Nome do aplicativo**: Digite `ViajAI Web`
2. Marque a opção **"Também configurar Firebase Hosting para este app"** (opcional)
3. Clique em **"Registrar app"**

### 3.4 Copie as Credenciais

Você verá um código JavaScript com suas credenciais. Procure por algo assim:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDemoKeyForTesting123456789",
  authDomain: "viajAI-demo.firebaseapp.com",
  projectId: "viajAI-demo",
  storageBucket: "viajAI-demo.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

**Copie EXATAMENTE essas informações!**

---

## 📝 Passo 4: Atualizar o Arquivo de Configuração

### 4.1 Abra o Arquivo de Configuração

1. No VS Code, abra a pasta `viajAI-new`
2. Navegue até: `js/config-firebase.js`
3. Abra o arquivo

### 4.2 Substitua as Credenciais

Você verá algo assim:

```javascript
const firebaseConfig = {
    apiKey: "SUA_API_KEY_AQUI",
    authDomain: "seu-projeto.firebaseapp.com",
    projectId: "seu-projeto",
    storageBucket: "seu-projeto.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};
```

**Substitua pelos valores que você copiou do Firebase!**

Exemplo completo:

```javascript
const firebaseConfig = {
    apiKey: "AIzaSyDemoKeyForTesting123456789",
    authDomain: "viajAI-demo.firebaseapp.com",
    projectId: "viajAI-demo",
    storageBucket: "viajAI-demo.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};
```

### 4.3 Salve o Arquivo

- Pressione `Ctrl + S` (Windows) ou `Cmd + S` (Mac)
- Você verá que o arquivo foi salvo

---

## ✅ Passo 5: Testar a Configuração

### 5.1 Recarregue o Servidor

1. Se o Live Server está aberto, ele vai recarregar automaticamente
2. Caso contrário, pressione `F5` no navegador

### 5.2 Teste o Cadastro

1. Clique em **"Cadastro"** no header
2. Preencha os dados:
   - Nome: Seu Nome
   - Email: seu@email.com
   - Senha: senha123
   - Confirmar Senha: senha123
3. Clique em **"Criar Conta"**

### 5.3 Verifique no Firebase

1. Volte ao Console Firebase
2. Vá em **"Autenticação"** → **"Usuários"**
3. Você deve ver seu usuário criado! ✓

---

## 🎉 Pronto!

Seu Firebase está configurado! Agora você pode:

✅ **Cadastrar novos usuários**
✅ **Fazer login**
✅ **Salvar roteiros**
✅ **Compartilhar roteiros**

---

## 🆘 Solução de Problemas

### Erro: "Firebase não está definido"

**Solução:**
- Verifique se o arquivo `js/config-firebase.js` está correto
- Recarregue a página (F5)
- Abra o Console (F12) e veja se há erros

### Erro: "Credenciais inválidas"

**Solução:**
- Copie novamente as credenciais do Firebase
- Verifique se não há espaços extras
- Salve o arquivo e recarregue

### Erro: "Email já registrado"

**Solução:**
- Use um email diferente
- Ou vá no Firebase e delete o usuário anterior

### Erro: "Popup bloqueado" (Google Login)

**Solução:**
- Verifique se seu navegador está bloqueando popups
- Clique no ícone de bloqueio na barra de endereço
- Permita popups para este site

---

## 📞 Suporte

Se tiver dúvidas:

1. Verifique a [Documentação Oficial do Firebase](https://firebase.google.com/docs)
2. Abra o Console do Navegador (F12) para ver erros
3. Verifique se todas as credenciais foram copiadas corretamente

---

**Parabéns! 🎉 Seu ViajAI está pronto para usar!**
