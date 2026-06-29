// Gerenciamento de Autenticação Firebase

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.setupAuthStateListener();
    }

    setupAuthStateListener() {
        auth.onAuthStateChanged((user) => {
            this.currentUser = user;
            this.updateUIBasedOnAuth();
        });
    }

    async registerWithEmail(email, password, displayName) {
        try {
            // Criar usuário
            const userCredential = await auth.createUserWithEmailAndPassword(email, password);
            
            // Atualizar perfil com nome
            await userCredential.user.updateProfile({
                displayName: displayName
            });

            // Salvar dados adicionais no Firestore
            await db.collection('users').doc(userCredential.user.uid).set({
                email: email,
                displayName: displayName,
                createdAt: new Date(),
                itineraries: []
            });

            console.log("Usuário registrado com sucesso!");
            return userCredential.user;
        } catch (error) {
            console.error("Erro ao registrar:", error.message);
            throw error;
        }
    }

    async loginWithEmail(email, password) {
        try {
            const userCredential = await auth.signInWithEmailAndPassword(email, password);
            console.log("Login realizado com sucesso!");
            return userCredential.user;
        } catch (error) {
            console.error("Erro ao fazer login:", error.message);
            throw error;
        }
    }

    async logout() {
        try {
            await auth.signOut();
            console.log("Logout realizado com sucesso!");
        } catch (error) {
            console.error("Erro ao fazer logout:", error.message);
            throw error;
        }
    }

    async loginWithGoogle() {
        try {
            const provider = new firebase.auth.GoogleAuthProvider();
            const result = await auth.signInWithPopup(provider);
            
            // Verificar se é novo usuário
            if (result.additionalUserInfo.isNewUser) {
                await db.collection('users').doc(result.user.uid).set({
                    email: result.user.email,
                    displayName: result.user.displayName,
                    photoURL: result.user.photoURL,
                    createdAt: new Date(),
                    itineraries: []
                });
            }

            console.log("Login com Google realizado com sucesso!");
            return result.user;
        } catch (error) {
            console.error("Erro ao fazer login com Google:", error.message);
            throw error;
        }
    }

    updateUIBasedOnAuth() {
        const btnLogin = document.getElementById('btnLogin');
        const btnCadastro = document.getElementById('btnCadastro');

        if (this.currentUser) {
            // Usuário autenticado
            if (btnLogin) btnLogin.textContent = this.currentUser.displayName || 'Minha Conta';
            if (btnCadastro) {
                btnCadastro.textContent = 'Sair';
                btnCadastro.onclick = () => this.logout();
            }
        } else {
            // Usuário não autenticado
            if (btnLogin) {
                btnLogin.textContent = 'Login';
                btnLogin.onclick = () => this.showAuthModal('login');
            }
            if (btnCadastro) {
                btnCadastro.textContent = 'Cadastro';
                btnCadastro.onclick = () => this.showAuthModal('register');
            }
        }
    }

    showAuthModal(type) {
        const modal = document.getElementById('authModal');
        const container = document.getElementById('authContainer');

        if (type === 'login') {
            container.innerHTML = `
                <h2>Fazer Login</h2>
                <form id="loginForm">
                    <div class="form-group">
                        <label for="loginEmail">Email:</label>
                        <input type="email" id="loginEmail" required>
                    </div>
                    <div class="form-group">
                        <label for="loginPassword">Senha:</label>
                        <input type="password" id="loginPassword" required>
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%;">Entrar</button>
                    <button type="button" class="btn-secondary" style="width: 100%; margin-top: 12px;" id="googleLoginBtn">
                        Entrar com Google
                    </button>
                    <p style="text-align: center; margin-top: 16px; font-size: 14px;">
                        Não tem conta? <a href="#" onclick="authManager.showAuthModal('register'); return false;" style="color: var(--primary); cursor: pointer;">Cadastre-se</a>
                    </p>
                </form>
            `;

            document.getElementById('loginForm').onsubmit = async (e) => {
                e.preventDefault();
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;
                
                try {
                    await this.loginWithEmail(email, password);
                    modal.classList.add('hidden');
                } catch (error) {
                    alert('Erro ao fazer login: ' + error.message);
                }
            };

            document.getElementById('googleLoginBtn').onclick = async () => {
                try {
                    await this.loginWithGoogle();
                    modal.classList.add('hidden');
                } catch (error) {
                    alert('Erro ao fazer login com Google: ' + error.message);
                }
            };
        } else {
            container.innerHTML = `
                <h2>Criar Conta</h2>
                <form id="registerForm">
                    <div class="form-group">
                        <label for="registerName">Nome:</label>
                        <input type="text" id="registerName" required>
                    </div>
                    <div class="form-group">
                        <label for="registerEmail">Email:</label>
                        <input type="email" id="registerEmail" required>
                    </div>
                    <div class="form-group">
                        <label for="registerPassword">Senha:</label>
                        <input type="password" id="registerPassword" required>
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%;">Cadastrar</button>
                    <button type="button" class="btn-secondary" style="width: 100%; margin-top: 12px;" id="googleRegisterBtn">
                        Cadastrar com Google
                    </button>
                    <p style="text-align: center; margin-top: 16px; font-size: 14px;">
                        Já tem conta? <a href="#" onclick="authManager.showAuthModal('login'); return false;" style="color: var(--primary); cursor: pointer;">Faça login</a>
                    </p>
                </form>
            `;

            document.getElementById('registerForm').onsubmit = async (e) => {
                e.preventDefault();
                const name = document.getElementById('registerName').value;
                const email = document.getElementById('registerEmail').value;
                const password = document.getElementById('registerPassword').value;
                
                try {
                    await this.registerWithEmail(email, password, name);
                    modal.classList.add('hidden');
                } catch (error) {
                    alert('Erro ao cadastrar: ' + error.message);
                }
            };

            document.getElementById('googleRegisterBtn').onclick = async () => {
                try {
                    await this.loginWithGoogle();
                    modal.classList.add('hidden');
                } catch (error) {
                    alert('Erro ao cadastrar com Google: ' + error.message);
                }
            };
        }

        modal.classList.remove('hidden');
    }
}

// Inicializar gerenciador de autenticação
const authManager = new AuthManager();

// Fechar modal ao clicar no X
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('authModal');
    const closeBtn = document.querySelector('.modal-close');
    
    if (closeBtn) {
        closeBtn.onclick = () => modal.classList.add('hidden');
    }

    // Fechar modal ao clicar fora
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    };
});

// Adicionar estilos para o modal
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    #authContainer h2 {
        font-size: 24px;
        font-weight: 700;
        margin-bottom: 24px;
        color: var(--text-primary);
    }

    #authContainer .form-group {
        margin-bottom: 16px;
        display: flex;
        flex-direction: column;
    }

    #authContainer label {
        font-weight: 600;
        margin-bottom: 8px;
        color: var(--text-primary);
        font-size: 14px;
    }

    #authContainer input {
        padding: 12px 16px;
        border: 1px solid var(--neutral-gray);
        border-radius: var(--border-radius);
        font-size: 14px;
        font-family: 'Plus Jakarta Sans', sans-serif;
    }

    #authContainer input:focus {
        outline: none;
        border-color: var(--primary);
        box-shadow: 0 0 0 3px rgba(45, 134, 89, 0.1);
    }

    #authContainer p a {
        text-decoration: none;
        font-weight: 600;
    }

    #authContainer p a:hover {
        text-decoration: underline;
    }
`;
document.head.appendChild(styleSheet);
