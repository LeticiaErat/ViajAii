// Login - JavaScript

const loginForm = document.getElementById('loginForm');
const googleLoginBtn = document.getElementById('googleLoginBtn');
const errorMessage = document.getElementById('errorMessage');
const loadingSpinner = document.getElementById('loadingSpinner');

// Envio do formulário de login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (!email || !senha) {
        mostrarErro('Por favor, preencha todos os campos');
        return;
    }

    await fazerLogin(email, senha);
});

// Login com Google
googleLoginBtn.addEventListener('click', async () => {
    await loginComGoogle();
});

// Função de login com email e senha
async function fazerLogin(email, senha) {
    mostrarCarregamento(true);
    limparErro();

    try {
        const resultado = await firebase.auth().signInWithEmailAndPassword(email, senha);
        console.log('✓ Login realizado com sucesso!', resultado.user);
        
        // Salvar informações do usuário
        localStorage.setItem('usuarioLogado', JSON.stringify({
            uid: resultado.user.uid,
            email: resultado.user.email,
            nome: resultado.user.displayName || email.split('@')[0]
        }));

        // Redirecionar para dashboard
        setTimeout(() => {
            window.location.href = 'painel.html';
        }, 500);
    } catch (error) {
        console.error('✗ Erro ao fazer login:', error);
        
        let mensagem = 'Erro ao fazer login';
        
        if (error.code === 'auth/user-not-found') {
            mensagem = 'Usuário não encontrado. Crie uma conta!';
        } else if (error.code === 'auth/wrong-password') {
            mensagem = 'Senha incorreta. Tente novamente!';
        } else if (error.code === 'auth/invalid-email') {
            mensagem = 'Email inválido';
        } else if (error.code === 'auth/user-disabled') {
            mensagem = 'Usuário desativado';
        }
        
        mostrarErro(mensagem);
    } finally {
        mostrarCarregamento(false);
    }
}

// Função de login com Google
async function loginComGoogle() {
    mostrarCarregamento(true);
    limparErro();

    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        const resultado = await firebase.auth().signInWithPopup(provider);
        
        console.log('✓ Login com Google realizado!', resultado.user);
        
        // Salvar informações do usuário
        localStorage.setItem('usuarioLogado', JSON.stringify({
            uid: resultado.user.uid,
            email: resultado.user.email,
            nome: resultado.user.displayName,
            foto: resultado.user.photoURL
        }));

        // Redirecionar para dashboard
        setTimeout(() => {
            window.location.href = 'painel.html';
        }, 500);
    } catch (error) {
        console.error('✗ Erro ao fazer login com Google:', error);
        
        if (error.code !== 'auth/popup-closed-by-user') {
            mostrarErro('Erro ao fazer login com Google');
        }
    } finally {
        mostrarCarregamento(false);
    }
}

// Funções auxiliares
function mostrarErro(mensagem) {
    errorMessage.textContent = mensagem;
    errorMessage.classList.remove('hidden');
    errorMessage.classList.add('show');
}

function limparErro() {
    errorMessage.classList.add('hidden');
    errorMessage.classList.remove('show');
}

function mostrarCarregamento(ativo) {
    if (ativo) {
        loadingSpinner.classList.add('show');
        loginForm.style.opacity = '0.5';
        loginForm.style.pointerEvents = 'none';
    } else {
        loadingSpinner.classList.remove('show');
        loginForm.style.opacity = '1';
        loginForm.style.pointerEvents = 'auto';
    }
}

// Verificar se já está logado
window.addEventListener('load', () => {
    const usuarioLogado = localStorage.getItem('usuarioLogado');
    if (usuarioLogado) {
        window.location.href = 'painel.html';
    }
});

console.log('✓ Script de login carregado');
