// Cadastro - JavaScript

const cadastroForm = document.getElementById('cadastroForm');
const googleSignupBtn = document.getElementById('googleSignupBtn');
const errorMessage = document.getElementById('errorMessage');
const loadingSpinner = document.getElementById('loadingSpinner');

// Envio do formulário de cadastro
cadastroForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('emailCadastro').value;
    const senha = document.getElementById('senhaCadastro').value;
    const senhaConfirm = document.getElementById('senhaConfirm').value;
    const termos = document.getElementById('termos').checked;

    // Validações
    if (!nome || !email || !senha || !senhaConfirm) {
        mostrarErro('Por favor, preencha todos os campos');
        return;
    }

    if (senha.length < 6) {
        mostrarErro('A senha deve ter no mínimo 6 caracteres');
        return;
    }

    if (senha !== senhaConfirm) {
        mostrarErro('As senhas não conferem');
        return;
    }

    if (!termos) {
        mostrarErro('Você deve concordar com os Termos de Serviço');
        return;
    }

    await fazerCadastro(nome, email, senha);
});

// Cadastro com Google
googleSignupBtn.addEventListener('click', async () => {
    await cadastroComGoogle();
});

// Função de cadastro com email e senha
async function fazerCadastro(nome, email, senha) {
    mostrarCarregamento(true);
    limparErro();

    try {
        // Criar usuário no Firebase
        const resultado = await firebase.auth().createUserWithEmailAndPassword(email, senha);
        
        // Atualizar perfil com nome
        await resultado.user.updateProfile({
            displayName: nome
        });

        console.log('✓ Cadastro realizado com sucesso!', resultado.user);
        
        // Salvar informações do usuário
        localStorage.setItem('usuarioLogado', JSON.stringify({
            uid: resultado.user.uid,
            email: resultado.user.email,
            nome: nome
        }));

        // Mostrar mensagem de sucesso
        mostrarSucesso('Cadastro realizado com sucesso! Redirecionando...');

        // Redirecionar para dashboard
        setTimeout(() => {
            window.location.href = 'painel.html';
        }, 1500);
    } catch (error) {
        console.error('✗ Erro ao fazer cadastro:', error);
        
        let mensagem = 'Erro ao fazer cadastro';
        
        if (error.code === 'auth/email-already-in-use') {
            mensagem = 'Este email já está registrado. Faça login!';
        } else if (error.code === 'auth/invalid-email') {
            mensagem = 'Email inválido';
        } else if (error.code === 'auth/weak-password') {
            mensagem = 'Senha muito fraca. Use uma senha mais forte!';
        } else if (error.code === 'auth/operation-not-allowed') {
            mensagem = 'Cadastro desativado no momento';
        }
        
        mostrarErro(mensagem);
    } finally {
        mostrarCarregamento(false);
    }
}

// Função de cadastro com Google
async function cadastroComGoogle() {
    mostrarCarregamento(true);
    limparErro();

    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        const resultado = await firebase.auth().signInWithPopup(provider);
        
        console.log('✓ Cadastro com Google realizado!', resultado.user);
        
        // Salvar informações do usuário
        localStorage.setItem('usuarioLogado', JSON.stringify({
            uid: resultado.user.uid,
            email: resultado.user.email,
            nome: resultado.user.displayName,
            foto: resultado.user.photoURL
        }));

        // Mostrar mensagem de sucesso
        mostrarSucesso('Bem-vindo! Redirecionando...');

        // Redirecionar para dashboard
        setTimeout(() => {
            window.location.href = 'painel.html';
        }, 1500);
    } catch (error) {
        console.error('✗ Erro ao fazer cadastro com Google:', error);
        
        if (error.code !== 'auth/popup-closed-by-user') {
            mostrarErro('Erro ao fazer cadastro com Google');
        }
    } finally {
        mostrarCarregamento(false);
    }
}

// Funções auxiliares
function mostrarErro(mensagem) {
    errorMessage.textContent = '❌ ' + mensagem;
    errorMessage.classList.remove('hidden');
    errorMessage.classList.add('show');
    errorMessage.style.background = '#fee';
    errorMessage.style.color = '#c33';
}

function mostrarSucesso(mensagem) {
    errorMessage.textContent = '✓ ' + mensagem;
    errorMessage.classList.remove('hidden');
    errorMessage.classList.add('show');
    errorMessage.style.background = '#efe';
    errorMessage.style.color = '#3c3';
}

function limparErro() {
    errorMessage.classList.add('hidden');
    errorMessage.classList.remove('show');
}

function mostrarCarregamento(ativo) {
    if (ativo) {
        loadingSpinner.classList.add('show');
        cadastroForm.style.opacity = '0.5';
        cadastroForm.style.pointerEvents = 'none';
    } else {
        loadingSpinner.classList.remove('show');
        cadastroForm.style.opacity = '1';
        cadastroForm.style.pointerEvents = 'auto';
    }
}

// Verificar se já está logado
window.addEventListener('load', () => {
    const usuarioLogado = localStorage.getItem('usuarioLogado');
    if (usuarioLogado) {
        window.location.href = 'painel.html';
    }
});

console.log('✓ Script de cadastro carregado');
