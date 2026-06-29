# 🔧 GUIA DE TROUBLESHOOTING - GERAÇÃO DE ROTEIROS NÃO FUNCIONA

## ✅ VERIFICAÇÃO PASSO A PASSO

### Passo 1: Verifique se a chave OpenAI está configurada

**Arquivo:** `js/config-firebase.js`

Procure por esta linha:
```javascript
window.OPENAI_API_KEY = "sk-proj-...";
```

✅ **Se encontrou:** Vá para o Passo 2  
❌ **Se NÃO encontrou:** 

1. Abra `js/config-firebase.js`
2. DEPOIS da configuração do Firebase, adicione:
```javascript
// OpenAI API Key (adicionar DEPOIS de firebase.initializeApp)
window.OPENAI_API_KEY = "sk-sua-chave-aqui";

console.log('✅ OpenAI API Key configurada');
```
3. Salve o arquivo

---

### Passo 2: Verifique se a chave é VÁLIDA

Abra o Console do navegador (F12) e execute:

```javascript
console.log(window.OPENAI_API_KEY);
```

✅ **Se mostrar `sk-proj-...`:** A chave está carregada  
❌ **Se mostrar `undefined`:** A chave NÃO está sendo carregada

**Se undefined, verifique:**
1. O arquivo `config-firebase.js` foi salvo?
2. A chave foi copiada COMPLETA do OpenAI?
3. Está na ordem correta (DEPOIS de `firebase.initializeApp`)?

---

### Passo 3: Verifique se tem CRÉDITOS na OpenAI

1. Vá para: https://platform.openai.com/account/billing/overview
2. Procure por "Credits" ou "Saldo"
3. Se mostrar $0.00, você NÃO tem créditos

**Se não tem créditos:**
1. Clique em "Set up paid account"
2. Adicione um método de pagamento
3. Espere 5-10 minutos para ser ativado

---

### Passo 4: Teste a chave da API

No terminal (ou CMD), execute:

```bash
curl -X POST https://api.openai.com/v1/chat/completions \
  -H "Authorization: Bearer sk-sua-chave-aqui" \
  -H "Content-Type: application/json" \
  -d '{"model":"gpt-3.5-turbo","messages":[{"role":"user","content":"Olá"}]}'
```

✅ **Se receber JSON como resposta:** Chave funciona  
❌ **Se receber erro 401:** Chave inválida

---

### Passo 5: Teste no Navegador

1. Abra `criar.html` (página de criação)
2. Abra o Console (F12)
3. Procure por mensagens de erro
4. Tente gerar um roteiro

**Possíveis mensagens de erro:**

#### Erro: "window.OPENAI_API_KEY não está definida"
```
❌ ERRO CRÍTICO: window.OPENAI_API_KEY não está definida!
```
**Solução:** Verifique o Passo 1

#### Erro: "401 Unauthorized"
```
401: Unauthorized
```
**Solução:** Chave OpenAI inválida ou expirada (Passo 2 e 3)

#### Erro: "429 Too Many Requests"
```
429: Too Many Requests
```
**Solução:** Muitas requisições. Espere alguns minutos

#### Erro: "Não foi possível extrair o JSON"
```
Não foi possível extrair o JSON da resposta
```
**Solução:** IA retornou resposta mal formatada. Tente novamente

#### Erro: "Formato inválido"
```
JSON inválido recebido da IA
```
**Solução:** Atualize o prompt em `criar.js` para ser mais específico

---

## 🛠️ DIAGNÓSTICO COMPLETO

Copie e execute este código no Console (F12):

```javascript
// Diagnóstico ViajAI
console.group('🔍 DIAGNÓSTICO VIAJAI');

// 1. Verificar OpenAI
console.log('1️⃣ OpenAI API Key:');
console.log(window.OPENAI_API_KEY ? '✅ Configurada' : '❌ NÃO configurada');

// 2. Verificar Firebase
console.log('2️⃣ Firebase:');
console.log(firebase ? '✅ Carregado' : '❌ NÃO carregado');

// 3. Verificar Autenticação
console.log('3️⃣ Usuário Autenticado:');
firebase.auth().onAuthStateChanged(user => {
    console.log(user ? '✅ Logado como: ' + user.email : '❌ NÃO logado');
});

// 4. Verificar Firestore
console.log('4️⃣ Firestore:');
console.log(firebase.firestore ? '✅ Configurado' : '❌ NÃO configurado');

// 5. Executar teste de API
console.log('5️⃣ Testando conexão OpenAI...');
fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${window.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{role: 'user', content: 'Teste'}],
        max_tokens: 10
    })
})
.then(r => r.json())
.then(d => {
    if (d.choices) {
        console.log('✅ OpenAI respondendo corretamente');
    } else {
        console.log('❌ Erro:', d.error?.message || 'Desconhecido');
    }
})
.catch(e => console.log('❌ Erro de conexão:', e.message));

console.groupEnd();
```

---

## 📋 CHECKLIST DE CONFIGURAÇÃO

- [ ] Firebase está configurado (vê "Firebase inicializado com sucesso" no console)
- [ ] OpenAI API Key está em `config-firebase.js`
- [ ] A chave começa com `sk-proj-`
- [ ] A chave tem créditos disponíveis
- [ ] Você está logado em `criar.html`
- [ ] Abriu o Console (F12) para ver mensagens
- [ ] Preencheu TODOS os campos do formulário
- [ ] Clicou em "Gerar Roteiro"

---

## 🆘 ERROS COMUNS E SOLUÇÕES

### Erro 1: "Chave OpenAI não configurada"
```
❌ ERRO: Chave OpenAI não configurada
```

**Causa:** Chave não foi adicionada em `config-firebase.js`

**Solução:**
```javascript
// Em config-firebase.js, DEPOIS de firebase.initializeApp()
window.OPENAI_API_KEY = "sk-proj-abc123def456...";
```

---

### Erro 2: "Chave inválida" (401)
```
401 Unauthorized
```

**Causa:** 
- Chave foi copiada incompleta
- Chave foi revogada
- Créditos zerados

**Solução:**
1. Vá para https://platform.openai.com/api-keys
2. Clique em "Create new secret key"
3. Copie COMPLETAMENTE (use Ctrl+C/Cmd+C)
4. Atualize em `config-firebase.js`

---

### Erro 3: "Muitas requisições" (429)
```
429 Too Many Requests
```

**Causa:** Enviou muitos roteiros muito rápido

**Solução:** 
- Espere 1-2 minutos antes de tentar novamente
- Verifique se tem créditos suficientes

---

### Erro 4: "Servidor OpenAI indisponível" (500)
```
500 Internal Server Error
```

**Causa:** Servidor OpenAI está fora do ar

**Solução:**
- Verifique: https://status.openai.com
- Tente novamente em alguns minutos

---

### Erro 5: "JSON inválido"
```
JSON inválido recebido da IA
```

**Causa:** IA retornou resposta que não é JSON válido

**Solução:**
1. Tente novamente (às vezes a IA erra)
2. Se persistir, verifique o Prompt em `criar.js` (linha ~250)
3. O prompt DEVE solicitar JSON válido

---

## 💡 DICAS

1. **Sempre abra o Console (F12)** para ver mensagens de erro
2. **Verifique a seção "Network"** para ver o que a API retorna
3. **Use um destino simples** (tipo "Paris") para testes
4. **Não deixe a página carregando** enquanto gera
5. **Espere 30-60 segundos** para a resposta da IA

---

## 📞 SUPORTE

Se ainda não funcionar:

1. **Verifique o Diagnóstico** (execute no Console)
2. **Leia a mensagem de erro** com atenção
3. **Procure na tabela de Erros Comuns** acima
4. **Tente novamente** após alguns minutos

---

## ✅ COMO SABER QUE ESTÁ FUNCIONANDO

Quando tudo estiver correto, você verá:

```
✅ Firebase inicializado com sucesso
✅ OpenAI API Key carregada: sk-proj-...
📍 Iniciando geração de roteiro...
Destino: Paris, França
Duração: 5
Interesses: cultura, gastronomia
API Response Status: 200
✅ Resposta OpenAI recebida
✅ JSON parseado com sucesso
✅ Roteiro salvo com ID: abc123def456
```

E você será redirecionado para a página de resultado com seu roteiro! 🎉

---

**Última atualização:** Junho 2026  
**Versão:** 1.0
