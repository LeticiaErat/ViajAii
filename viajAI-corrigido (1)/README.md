# ViajAI - Gerador de Roteiros com IA

Plataforma web que gera roteiros de viagem personalizados usando inteligência artificial (ChatGPT), com autenticação Firebase e hospedagem em Vercel.

## 🚀 Tecnologias

- **Frontend:** HTML5 + CSS3 + JavaScript puro (sem frameworks)
- **IA:** OpenAI API (ChatGPT)
- **Autenticação:** Firebase Authentication
- **Banco de Dados:** Firebase Firestore
- **Hospedagem:** Vercel ou GitHub Pages

## 📋 Funcionalidades

✅ Landing page responsiva com formulário de entrada
✅ Geração de roteiros com IA (dia por dia)
✅ Autenticação com email/senha e Google
✅ Salvamento de roteiros favoritos
✅ Compartilhamento de roteiros por link
✅ Exportação em PDF
✅ Dashboard com histórico de viagens
✅ Anúncios fictícios de hotéis

## 🔧 Configuração

### 1. Clonar o repositório
```bash
git clone https://github.com/seu-usuario/viajAI.git
cd viajAI
```

### 2. Configurar Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com)
2. Crie um novo projeto
3. Ative autenticação (Email/Senha e Google)
4. Crie um banco Firestore
5. Copie as credenciais do projeto

### 3. Atualizar credenciais

Edite `js/firebase-config.js` com suas credenciais Firebase:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### 4. Configurar OpenAI API

A chave da API OpenAI já está configurada em `js/main.js`. Para usar sua própria chave:

```javascript
const OPENAI_API_KEY = 'sua-chave-aqui';
```

## 📁 Estrutura do Projeto

```
viajAI/
├── index.html              # Landing page
├── result.html             # Página de resultado do roteiro
├── dashboard.html          # Dashboard de roteiros salvos
├── shared.html             # Página de compartilhamento
├── styles/
│   ├── main.css           # Estilos globais
│   ├── landing.css        # Estilos da landing page
│   └── result.css         # Estilos da página de resultado
├── js/
│   ├── firebase-config.js # Configuração Firebase
│   ├── auth.js            # Gerenciamento de autenticação
│   ├── main.js            # Lógica principal
│   └── result.js          # Lógica da página de resultado
├── .gitignore
├── README.md
└── package.json
```

## 🌐 Hospedagem

### Vercel (Recomendado)

1. Faça push do código para GitHub
2. Acesse [Vercel](https://vercel.com)
3. Conecte seu repositório GitHub
4. Configure as variáveis de ambiente
5. Deploy automático

### GitHub Pages

1. Ative GitHub Pages nas configurações do repositório
2. Selecione a branch `main` como source
3. Seu site estará disponível em `https://seu-usuario.github.io/viajAI`

## 🔐 Variáveis de Ambiente

Crie um arquivo `.env.local` (não commitar):

```
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_OPENAI_API_KEY=your_openai_key
```

## 💡 Como Usar

1. **Acesse a landing page** em `index.html`
2. **Preencha o formulário** com:
   - Destino desejado
   - Data de partida
   - Seus interesses (cultura, gastronomia, natureza, etc)
3. **Clique em "Gerar roteiro"**
4. **Aguarde** a IA gerar seu roteiro personalizado
5. **Salve, compartilhe ou exporte** seu roteiro

## 📱 Responsividade

O site é totalmente responsivo e funciona em:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🐛 Troubleshooting

### Erro de CORS com OpenAI
- Certifique-se de que a chave da API está correta
- Verifique se a chave tem permissões para usar o modelo gpt-3.5-turbo

### Firebase não inicializa
- Verifique as credenciais em `firebase-config.js`
- Certifique-se de que o Firestore está ativado no console

### Roteiros não salvam
- Verifique se o usuário está autenticado
- Confirme que o Firestore tem as permissões corretas

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👨‍💻 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Para suporte, abra uma issue no repositório GitHub.

---

Desenvolvido com ❤️ por ViajAI Team
