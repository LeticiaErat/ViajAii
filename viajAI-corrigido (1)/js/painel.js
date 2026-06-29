// Gerenciador do Dashboard
class DashboardManager {
    constructor() {
        this.currentUser = null;
        this.itineraries = [];
        this.checkAuth();
        this.setupEventListeners();
    }

    checkAuth() {
        // Verificar se usuário está autenticado
        if (!authManager.currentUser) {
            // Redirecionar para home se não autenticado
            window.location.href = 'indice.html';

            return;
        }
        this.currentUser = authManager.currentUser;
        this.loadItineraries();
    }

    setupEventListeners() {
        const btnCreateNew = document.getElementById('btnCreateNew');
        const btnLogout = document.getElementById('btnLogout');

        if (btnCreateNew) {
            btnCreateNew.addEventListener('click', () => {
                window.location.href = 'indice.html';

            });
        }

        if (btnLogout) {
            btnLogout.addEventListener('click', async () => {
                await authManager.logout();
                window.location.href = 'indice.html';

            });
        }

        // Setup sidebar navigation
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                if (item.href && item.href.includes('#')) {
                    e.preventDefault();
                    const section = item.getAttribute('href');
                    console.log('Navegando para:', section);
                }
            });
        });
    }

    async loadItineraries() {
        try {
            // Buscar roteiros do usuário no Firestore
            const querySnapshot = await db.collection('itineraries')
                .where('userId', '==', this.currentUser.uid)
                .orderBy('createdAt', 'desc')
                .get();

            this.itineraries = [];
            querySnapshot.forEach(doc => {
                this.itineraries.push({
                    id: doc.id,
                    ...doc.data()
                });
            });

            this.renderItineraries();
        } catch (error) {
            console.error('Erro ao carregar roteiros:', error);
            this.renderMockItineraries();
        }
    }

    renderMockItineraries() {
        // Dados de exemplo para demonstração
        this.itineraries = [
            {
                id: '1',
                titulo: 'Dolomitas, Itália',
                destino: 'Dolomitas',
                data: 'Setembro 2024',
                status: 'EM PLANEJAMENTO',
                imagem: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
            },
            {
                id: '2',
                titulo: 'Santorini, Grécia',
                destino: 'Santorini',
                data: 'Maio 2024',
                status: 'CONCLUÍDO',
                imagem: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&h=300&fit=crop'
            },
            {
                id: '3',
                titulo: 'Tóquio, Japão',
                destino: 'Tóquio',
                data: 'Novembro 2024',
                status: 'EM PLANEJAMENTO',
                imagem: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=400&h=300&fit=crop'
            },
            {
                id: '4',
                titulo: 'Machu Picchu, Peru',
                destino: 'Machu Picchu',
                data: 'Março 2023',
                status: 'CONCLUÍDO',
                imagem: 'https://images.unsplash.com/photo-1587595431973-160550652147?w=400&h=300&fit=crop'
            }
        ];

        this.renderItineraries();
    }

    renderItineraries() {
        const tripsGrid = document.getElementById('tripsGrid');
        tripsGrid.innerHTML = '';

        // Renderizar roteiros existentes
        this.itineraries.slice(0, 3).forEach(itinerary => {
            const tripCard = document.createElement('div');
            tripCard.className = 'trip-card';
            tripCard.innerHTML = `
                <img src="${itinerary.imagem || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'}" alt="${itinerary.titulo}" class="trip-image">
                <div class="trip-overlay">
                    <div class="trip-badge">${itinerary.status || 'EM PLANEJAMENTO'}</div>
                    <div class="trip-info">
                        <div class="trip-date">${itinerary.data || new Date().toLocaleDateString('pt-BR')}</div>
                        <h3 class="trip-title">${itinerary.titulo}</h3>
                    </div>
                </div>
            `;
            tripCard.addEventListener('click', () => {
                window.location.href = `resultado.html?id=${itinerary.id}`;

            });
            tripsGrid.appendChild(tripCard);
        });

        // Adicionar card "Novo Destino"
        const newDestinationCard = document.createElement('div');
        newDestinationCard.className = 'new-destination';
        newDestinationCard.innerHTML = `
            <div class="new-destination-icon">➕</div>
            <div class="new-destination-text">Novo Destino</div>
            <div class="new-destination-desc">Para onde será sua próxima aventura?</div>
        `;
        newDestinationCard.addEventListener('click', () => {
            window.location.href = 'indice.html';

        });
        tripsGrid.appendChild(newDestinationCard);
    }
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new DashboardManager();
});
