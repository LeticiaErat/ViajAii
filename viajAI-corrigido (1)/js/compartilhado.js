// Gerenciador da Página Compartilhada
class SharedItineraryManager {
    constructor() {
        this.itinerary = null;
        this.itineraryId = null;
        this.loadItinerary();
        this.setupEventListeners();
    }

    loadItinerary() {
        // Obter ID do roteiro da URL
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');

        if (!id) {
            this.loadMockItinerary();
            return;
        }

        this.itineraryId = id;
        this.fetchItinerary();
    }

    async fetchItinerary() {
        try {
            // Buscar roteiro no Firestore
            const docRef = db.collection('itineraries').doc(this.itineraryId);
            const doc = await docRef.get();

            if (doc.exists) {
                this.itinerary = doc.data();
                this.itinerary.id = doc.id;
                this.renderItinerary();
            } else {
                this.loadMockItinerary();
            }
        } catch (error) {
            console.error('Erro ao buscar roteiro:', error);
            this.loadMockItinerary();
        }
    }

    loadMockItinerary() {
        // Dados de exemplo para demonstração
        this.itinerary = {
            titulo: 'Primavera em Paris',
            destino: 'Paris, França',
            duracao: 5,
            descricao: '5 dias explorando os segredos do 3º arrondissement. Bistros autênticos e galerias escondidas.',
            interesses: ['cultura', 'gastronomia'],
            dias: [
                {
                    dia: 1,
                    titulo: 'Imersão Artística',
                    atividades: [
                        {
                            horario: '09:00',
                            nome: 'Museu do Louvre',
                            descricao: 'Comece com a obra-prima do Louvre, a Mona Lisa, e explore as galerias de arte francesa.',
                            local: 'Museu do Louvre',
                            rating: 4.8
                        },
                        {
                            horario: '13:00',
                            nome: 'Le Petit Marché',
                            descricao: 'Almoço em um café tradicional com vista para o Sena.',
                            local: 'Le Petit Marché',
                            rating: 4.5
                        }
                    ],
                    refeicoes: {
                        cafe: 'Café da manhã no hotel',
                        almoco: 'Restaurante de frutos do mar',
                        jantar: 'Churrascaria tradicional'
                    },
                    dicas: 'Chegue cedo para evitar filas. Leve roupas leves e um casaco para o topo.'
                },
                {
                    dia: 2,
                    titulo: 'Vista & Vinhos',
                    atividades: [
                        {
                            horario: '10:00',
                            nome: 'Torre Eiffel',
                            descricao: 'Suba até o topo para vistas panorâmicas de Paris.',
                            local: 'Torre Eiffel',
                            rating: 4.7
                        },
                        {
                            horario: '15:00',
                            nome: 'Degustação de Vinhos',
                            descricao: 'Visite uma adega tradicional e aprenda sobre os vinhos franceses.',
                            local: 'Adega Le Marais',
                            rating: 4.6
                        }
                    ],
                    refeicoes: {
                        cafe: 'Croissants e café',
                        almoco: 'Brasserie tradicional',
                        jantar: 'Restaurante Michelin'
                    },
                    dicas: 'Reserve a degustação com antecedência.'
                }
            ]
        };

        this.renderItinerary();
    }

    renderItinerary() {
        // Preencher header
        document.getElementById('itineraryTitle').textContent = this.itinerary.titulo;
        document.getElementById('itineraryDescription').textContent = this.itinerary.descricao;

        // Preencher interesses
        const interestChips = document.getElementById('interestChips');
        this.itinerary.interesses.forEach(interesse => {
            const chip = document.createElement('div');
            chip.className = 'interest-chip';
            chip.textContent = interesse.charAt(0).toUpperCase() + interesse.slice(1);
            interestChips.appendChild(chip);
        });

        // Preencher dias
        const itineraryDays = document.getElementById('itineraryDays');
        itineraryDays.innerHTML = '';

        this.itinerary.dias.forEach(dia => {
            const daySection = document.createElement('div');
            daySection.className = 'day-section';

            let activitiesHTML = '<div class="activities-grid">';
            dia.atividades.forEach(atividade => {
                activitiesHTML += `
                    <div class="activity-card">
                        <div class="activity-image">
                            <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&h=100&fit=crop" alt="${atividade.nome}">
                        </div>
                        <div class="activity-info">
                            <div class="activity-time">${atividade.horario}</div>
                            <div class="activity-name">${atividade.nome}</div>
                            <div class="activity-location">📍 ${atividade.local}</div>
                            <div class="activity-rating">⭐ ${atividade.rating} (${Math.floor(Math.random() * 100) + 50} avaliações)</div>
                        </div>
                    </div>
                `;
            });
            activitiesHTML += '</div>';

            daySection.innerHTML = `
                <div class="day-header">
                    <div class="day-badge">Dia ${dia.dia}</div>
                    <h2>${dia.titulo}</h2>
                </div>
                ${activitiesHTML}
                <div class="meals-section">
                    <h4>Refeições</h4>
                    <div class="meals-grid">
                        <div class="meal-item">
                            <div class="meal-label">Café</div>
                            <div class="meal-name">${dia.refeicoes.cafe}</div>
                        </div>
                        <div class="meal-item">
                            <div class="meal-label">Almoço</div>
                            <div class="meal-name">${dia.refeicoes.almoco}</div>
                        </div>
                        <div class="meal-item">
                            <div class="meal-label">Jantar</div>
                            <div class="meal-name">${dia.refeicoes.jantar}</div>
                        </div>
                    </div>
                </div>
                <div class="tips-section">
                    <h4>💡 Dicas Importantes</h4>
                    <p>${dia.dicas}</p>
                </div>
            `;

            itineraryDays.appendChild(daySection);
        });
    }

    setupEventListeners() {
        const btnCreateOwn = document.getElementById('btnCreateOwn');
        const btnCreateNow = document.getElementById('btnCreateNow');
        const btnSaveToMyAccount = document.getElementById('btnSaveToMyAccount');
        const btnShareAgain = document.getElementById('btnShareAgain');
        const btnShare = document.getElementById('btnShare');
        const btnExport = document.getElementById('btnExport');

        if (btnCreateOwn) {
            btnCreateOwn.addEventListener('click', () => window.location.href = 'indice.html');

        }

        if (btnCreateNow) {
            btnCreateNow.addEventListener('click', () => window.location.href = 'indice.html');

        }

        if (btnSaveToMyAccount) {
            btnSaveToMyAccount.addEventListener('click', () => this.saveToMyAccount());
        }

        if (btnShareAgain) {
            btnShareAgain.addEventListener('click', () => this.shareItinerary());
        }

        if (btnShare) {
            btnShare.addEventListener('click', () => this.shareItinerary());
        }

        if (btnExport) {
            btnExport.addEventListener('click', () => this.exportToPDF());
        }
    }

    async saveToMyAccount() {
        if (!authManager.currentUser) {
            authManager.showAuthModal('register');
            return;
        }

        try {
            const btn = document.getElementById('btnSaveToMyAccount');
            btn.textContent = 'Salvando...';
            btn.disabled = true;

            // Criar cópia do roteiro para o usuário
            const newItinerary = {
                ...this.itinerary,
                userId: authManager.currentUser.uid,
                favorito: true,
                createdAt: new Date(),
                originalSharedBy: this.itinerary.userId || 'Usuário anônimo'
            };

            const docRef = await db.collection('itineraries').add(newItinerary);

            // Atualizar array de roteiros do usuário
            await db.collection('users').doc(authManager.currentUser.uid).update({
                itineraries: firebase.firestore.FieldValue.arrayUnion(docRef.id)
            });

            alert('Roteiro salvo na sua conta com sucesso!');
            window.location.href = 'painel.html';
        } catch (error) {
            console.error('Erro ao salvar:', error);
            alert('Erro ao salvar roteiro');
        }
    }

    shareItinerary() {
        const shareUrl = window.location.href;

        if (navigator.share) {
            navigator.share({
                title: this.itinerary.titulo,
                text: `Confira meu roteiro de viagem para ${this.itinerary.destino}!`,
                url: shareUrl
            });
        } else {
            navigator.clipboard.writeText(shareUrl);
            alert('Link copiado para a área de transferência!');
        }
    }

    exportToPDF() {
        let htmlContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <title>${this.itinerary.titulo}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    h1 { color: #2D8659; }
                    h2 { color: #B85C1F; margin-top: 20px; }
                    .day { page-break-inside: avoid; margin-bottom: 30px; }
                    .activity { margin: 10px 0; padding: 10px; background: #f0f0f0; border-radius: 5px; }
                </style>
            </head>
            <body>
                <h1>${this.itinerary.titulo}</h1>
                <p><strong>Destino:</strong> ${this.itinerary.destino}</p>
                <p><strong>Duração:</strong> ${this.itinerary.duracao} dias</p>
                <p>${this.itinerary.descricao}</p>
                <p><em>Roteiro compartilhado via ViajAI</em></p>
        `;

        this.itinerary.dias.forEach(dia => {
            htmlContent += `
                <div class="day">
                    <h2>Dia ${dia.dia}: ${dia.titulo}</h2>
                    <h3>Atividades:</h3>
            `;

            dia.atividades.forEach(atividade => {
                htmlContent += `
                    <div class="activity">
                        <strong>${atividade.horario} - ${atividade.nome}</strong><br>
                        📍 ${atividade.local} (⭐ ${atividade.rating})<br>
                        ${atividade.descricao}
                    </div>
                `;
            });

            htmlContent += `
                    <h3>Refeições:</h3>
                    <ul>
                        <li><strong>Café:</strong> ${dia.refeicoes.cafe}</li>
                        <li><strong>Almoço:</strong> ${dia.refeicoes.almoco}</li>
                        <li><strong>Jantar:</strong> ${dia.refeicoes.jantar}</li>
                    </ul>
                    <p><strong>Dicas:</strong> ${dia.dicas}</p>
                </div>
            `;
        });

        htmlContent += `
            </body>
            </html>
        `;

        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.itinerary.titulo}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new SharedItineraryManager();
});
