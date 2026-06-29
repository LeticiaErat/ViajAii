// Gerenciador da Página de Resultado
class ResultManager {
    constructor() {
        this.itinerary = null;
        this.itineraryId = null;
        this.loadItinerary();
    }

    loadItinerary() {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');

        if (!id) {
            this.loadMockItinerary();
            return;
        }

        this.itineraryId = id;

        if (id.startsWith('local_')) {
            this.fetchLocalItinerary(id);
        } else {
            this.fetchItinerary();
        }
    }

    fetchLocalItinerary(id) {
        try {
            console.log('📦 Buscando roteiro local:', id);

            const savedData = localStorage.getItem(id);

            if (!savedData) {
                console.error('Roteiro local não encontrado');
                this.loadMockItinerary();
                return;
            }

            const data = JSON.parse(savedData);

            this.itinerary = data.roteiro || data;
            this.itinerary.id = data.id || id;
            this.itinerary.interesses = data.interesses || this.itinerary.interesses || [];
            this.itinerary.destino = data.destino || this.itinerary.destino;
            this.itinerary.duracao = data.duracao || this.itinerary.duracao;
            this.itinerary.descricao = data.descricao || this.itinerary.descricao || '';
            this.itinerary.dias = this.itinerary.dias || [];

            console.log('✅ Roteiro local carregado:', this.itinerary);

            this.renderItinerary();

        } catch (error) {
            console.error('Erro ao buscar roteiro local:', error);
            this.loadMockItinerary();
        }
    }

    async fetchItinerary() {
        try {
            console.log('🔥 Buscando roteiro no Firestore...');

            let doc = await db.collection('roteiros').doc(this.itineraryId).get();

            if (doc.exists) {
                const data = doc.data();

                this.itinerary = data.roteiro || data;
                this.itinerary.id = doc.id;
                this.itinerary.interesses = data.interesses || this.itinerary.interesses || [];
                this.itinerary.destino = data.destino || this.itinerary.destino;
                this.itinerary.duracao = data.duracao || this.itinerary.duracao;

                this.renderItinerary();
                return;
            }

            doc = await db.collection('itineraries').doc(this.itineraryId).get();

            if (doc.exists) {
                this.itinerary = doc.data();
                this.itinerary.id = doc.id;
                this.renderItinerary();
                return;
            }

            console.warn('Roteiro não encontrado no Firestore. Carregando exemplo.');
            this.loadMockItinerary();

        } catch (error) {
            console.error('Erro ao buscar roteiro:', error);
            this.loadMockItinerary();
        }
    }

    loadMockItinerary() {
        this.itinerary = {
            titulo: 'Roteiro de Exemplo',
            destino: 'Paris, França',
            duracao: 2,
            descricao: 'Exemplo de roteiro para demonstração.',
            interesses: ['cultura', 'gastronomia'],
            dias: [
                {
                    dia: 1,
                    titulo: 'Imersão Cultural',
                    atividades: [
                        {
                            horario: '09:00',
                            nome: 'Museu do Louvre',
                            descricao: 'Visita a um dos museus mais famosos do mundo.',
                            local: 'Museu do Louvre',
                            rating: 4.8
                        },
                        {
                            horario: '14:00',
                            nome: 'Caminhada pelo Centro',
                            descricao: 'Passeio pelos principais pontos turísticos.',
                            local: 'Centro de Paris',
                            rating: 4.7
                        }
                    ],
                    refeicoes: {
                        cafe: 'Café local',
                        almoco: 'Restaurante tradicional',
                        jantar: 'Bistrô francês'
                    },
                    dicas: 'Use roupas confortáveis e reserve ingressos com antecedência.'
                }
            ]
        };

        this.renderItinerary();
    }

    renderItinerary() {
        if (!this.itinerary) {
            this.loadMockItinerary();
            return;
        }

        const title = document.getElementById('itineraryTitle');
        const description = document.getElementById('itineraryDescription');
        const interestChips = document.getElementById('interestChips');
        const itineraryDays = document.getElementById('itineraryDays');

        if (title) {
            title.textContent = this.itinerary.titulo || 'Roteiro gerado';
        }

        if (description) {
            description.textContent = this.itinerary.descricao || '';
        }

        if (interestChips) {
            interestChips.innerHTML = '';

            const interesses = this.itinerary.interesses || [];

            interesses.forEach(interesse => {
                const chip = document.createElement('div');
                chip.className = 'interest-chip';
                chip.textContent = interesse.charAt(0).toUpperCase() + interesse.slice(1);
                interestChips.appendChild(chip);
            });
        }

        if (!itineraryDays) return;

        itineraryDays.innerHTML = '';

        const dias = this.itinerary.dias || [];

        dias.forEach(dia => {
            const daySection = document.createElement('div');
            daySection.className = 'day-section';

            let activitiesHTML = '<div class="activities-grid">';

            const atividades = dia.atividades || [];

            atividades.forEach(atividade => {
                const rating = atividade.rating || '4.8';

                activitiesHTML += `
                    <div class="activity-card">
                        <div class="activity-image">
                            <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&h=100&fit=crop" alt="${atividade.nome || 'Atividade'}">
                        </div>
                        <div class="activity-info">
                            <div class="activity-time">${atividade.horario || ''}</div>
                            <div class="activity-name">${atividade.nome || 'Atividade'}</div>
                            <div class="activity-location">📍 ${atividade.local || 'Local não informado'}</div>
                            <div class="activity-rating">⭐ ${rating} (${Math.floor(Math.random() * 100) + 50} avaliações)</div>
                        </div>
                    </div>
                `;
            });

            activitiesHTML += '</div>';

            const refeicoes = dia.refeicoes || {};

            daySection.innerHTML = `
                <div class="day-header">
                    <div class="day-badge">Dia ${dia.dia || ''}</div>
                    <h2>${dia.titulo || 'Dia do roteiro'}</h2>
                </div>

                ${activitiesHTML}

                <div class="meals-section">
                    <h4>Refeições</h4>
                    <div class="meals-grid">
                        <div class="meal-item">
                            <div class="meal-label">Café</div>
                            <div class="meal-name">${refeicoes.cafe || 'Sugestão não informada'}</div>
                        </div>
                        <div class="meal-item">
                            <div class="meal-label">Almoço</div>
                            <div class="meal-name">${refeicoes.almoco || 'Sugestão não informada'}</div>
                        </div>
                        <div class="meal-item">
                            <div class="meal-label">Jantar</div>
                            <div class="meal-name">${refeicoes.jantar || 'Sugestão não informada'}</div>
                        </div>
                    </div>
                </div>

                <div class="tips-section">
                    <h4>💡 Dicas Importantes</h4>
                    <p>${dia.dicas || 'Sem dicas adicionais.'}</p>
                </div>
            `;

            itineraryDays.appendChild(daySection);
        });

        this.setupEventListeners();
    }

    setupEventListeners() {
        const btnSave = document.getElementById('btnSave');
        const btnShare = document.getElementById('btnShare');
        const btnExport = document.getElementById('btnExport');
        const btnFinalize = document.getElementById('btnFinalize');
        const btnEdit = document.getElementById('btnEdit');
        const btnNewItinerary = document.getElementById('btnNewItinerary');

        if (btnSave) {
            btnSave.onclick = () => this.saveItinerary();
        }

        if (btnShare) {
            btnShare.onclick = () => this.shareItinerary();
        }

        if (btnExport) {
            btnExport.onclick = () => this.exportToPDF();
        }

        if (btnFinalize) {
            btnFinalize.onclick = () => this.finalizeAndBook();
        }

        if (btnEdit) {
            btnEdit.onclick = () => this.editItinerary();
        }

        if (btnNewItinerary) {
            btnNewItinerary.onclick = () => window.location.href = 'indice.html';
        }
    }

    async saveItinerary() {
        try {
            const btn = document.getElementById('btnSave');

            if (btn) {
                btn.textContent = 'Salvando...';
                btn.disabled = true;
            }

            const localId = this.itinerary.id || 'local_' + Date.now();

            this.itinerary.id = localId;

            localStorage.setItem(localId, JSON.stringify({
                id: localId,
                roteiro: this.itinerary,
                interesses: this.itinerary.interesses || [],
                destino: this.itinerary.destino || '',
                duracao: this.itinerary.duracao || '',
                descricao: this.itinerary.descricao || '',
                dataAtualizacao: new Date().toISOString()
            }));

            alert('Roteiro salvo localmente com sucesso!');

            if (btn) {
                btn.textContent = '💾 Roteiro Salvo';
                btn.disabled = false;
            }

        } catch (error) {
            console.error('Erro ao salvar:', error);
            alert('Erro ao salvar roteiro');

            const btn = document.getElementById('btnSave');

            if (btn) {
                btn.textContent = 'Salvar';
                btn.disabled = false;
            }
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
        `;

        const dias = this.itinerary.dias || [];

        dias.forEach(dia => {
            htmlContent += `
                <div class="day">
                    <h2>Dia ${dia.dia}: ${dia.titulo}</h2>
                    <h3>Atividades:</h3>
            `;

            const atividades = dia.atividades || [];

            atividades.forEach(atividade => {
                htmlContent += `
                    <div class="activity">
                        <strong>${atividade.horario || ''} - ${atividade.nome || ''}</strong><br>
                        📍 ${atividade.local || ''}<br>
                        ${atividade.descricao || ''}
                    </div>
                `;
            });

            const refeicoes = dia.refeicoes || {};

            htmlContent += `
                    <h3>Refeições:</h3>
                    <ul>
                        <li><strong>Café:</strong> ${refeicoes.cafe || ''}</li>
                        <li><strong>Almoço:</strong> ${refeicoes.almoco || ''}</li>
                        <li><strong>Jantar:</strong> ${refeicoes.jantar || ''}</li>
                    </ul>
                    <p><strong>Dicas:</strong> ${dia.dicas || ''}</p>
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
        a.download = `${this.itinerary.titulo || 'roteiro'}.html`;

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        URL.revokeObjectURL(url);
    }

    finalizeAndBook() {
        alert('Funcionalidade de reserva será implementada em breve!');
    }

    editItinerary() {
        alert('Funcionalidade de edição será implementada em breve!');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ResultManager();
});