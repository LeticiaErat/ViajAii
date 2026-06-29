// A OPENAI_API_KEY é obtida de window.OPENAI_API_KEY configurada em config-firebase.js

// Gerenciador de Roteiros
class ItineraryManager {
    constructor() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        const heroForm = document.getElementById('heroForm');
        if (heroForm) {
            heroForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        const btnCTAFinal = document.getElementById('btnCTAFinal');
        if (btnCTAFinal) {
            btnCTAFinal.addEventListener('click', () => {
                if (authManager.currentUser) {
                    this.redirectToCreatePage();
                } else {
                    authManager.showAuthModal('register');
                }
            });
        }
    }

    async handleFormSubmit(e) {
        e.preventDefault();

        // Verificar se usuário está autenticado
        if (!authManager.currentUser) {
            authManager.showAuthModal('login');
            return;
        }

        const destino = document.getElementById('destino').value;
        const data = document.getElementById('data').value;
        const interesses = Array.from(document.getElementById('interesses').selectedOptions).map(opt => opt.value);

        if (!destino || !data || interesses.length === 0) {
            alert('Por favor, preencha todos os campos');
            return;
        }

        // Calcular duração em dias
        const dataInicio = new Date(data);
        const hoje = new Date();
        const duracao = Math.ceil((dataInicio - hoje) / (1000 * 60 * 60 * 24));

        if (duracao <= 0) {
            alert('Por favor, selecione uma data no futuro');
            return;
        }

        // Gerar roteiro
        await this.generateItinerary(destino, duracao, interesses);
    }

    async generateItinerary(destino, duracao, interesses) {
        try {
            // Mostrar loading
            const btn = document.querySelector('#heroForm button');
            this.originalBtnText = btn.textContent;
            btn.textContent = 'Gerando roteiro...';
            btn.disabled = true;

            // Preparar prompt para OpenAI
            const prompt = `Crie um roteiro de viagem detalhado para ${destino} com duração de ${duracao} dias. 
            
Os interesses do viajante são: ${interesses.join(', ')}.

Por favor, forneça um roteiro estruturado em JSON com a seguinte estrutura:
{
    "titulo": "Nome do roteiro",
    "destino": "${destino}",
    "duracao": ${duracao},
    "descricao": "Descrição breve do roteiro",
    "dias": [
        {
            "dia": 1,
            "titulo": "Título do dia",
            "atividades": [
                {
                    "horario": "09:00",
                    "nome": "Nome da atividade",
                    "descricao": "Descrição",
                    "local": "Local",
                    "rating": 4.5
                }
            ],
            "refeicoes": {
                "cafe": "Sugestão de café",
                "almoco": "Sugestão de almoço",
                "jantar": "Sugestão de jantar"
            },
            "dicas": "Dicas importantes para o dia"
        }
    ]
}

Certifique-se de que o JSON é válido e que cada dia tem pelo menos 3 atividades.`;

            // Chamar OpenAI API
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${window.OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: 'gpt-3.5-turbo',
                    messages: [
                        {
                            role: 'system',
                            content: 'Você é um especialista em planejamento de viagens. Sempre forneça respostas em JSON válido.'
                        },
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    temperature: 0.7,
                    max_tokens: 2000
                })
            });

            if (!response.ok) {
                throw new Error(`Erro da API: ${response.status}`);
            }

            const data = await response.json();
            const content = data.choices[0].message.content;

            // Extrair JSON da resposta
            const jsonMatch = content.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('Não foi possível extrair o JSON da resposta');
            }

            const itinerary = JSON.parse(jsonMatch[0]);

            // Salvar no Firestore
            await this.saveItinerary(itinerary, interesses);

            // Redirecionar para página de resultado
            window.location.href = `resultado.html?id=${itinerary.titulo.replace(/\s+/g, '-').toLowerCase()}`;

        } catch (error) {
            console.error('Erro ao gerar roteiro:', error);
            alert('Erro ao gerar roteiro: ' + error.message);
        } finally {
            const btn = document.querySelector('#heroForm button');
            if (this.originalBtnText) {
                btn.textContent = this.originalBtnText;
            }
            btn.disabled = false;
        }
    }

    async saveItinerary(itinerary, interesses) {
        try {
            if (!authManager.currentUser) {
                throw new Error('Usuário não autenticado');
            }

            const itineraryData = {
                ...itinerary,
                interesses: interesses,
                createdAt: new Date(),
                userId: authManager.currentUser.uid,
                favorito: false
            };

            // Salvar no Firestore
            const docRef = await db.collection('itineraries').add(itineraryData);
            
            // Atualizar array de roteiros do usuário
            await db.collection('users').doc(authManager.currentUser.uid).update({
                itineraries: firebase.firestore.FieldValue.arrayUnion(docRef.id)
            });

            console.log('Roteiro salvo com sucesso!');
            return docRef.id;
        } catch (error) {
            console.error('Erro ao salvar roteiro:', error);
            throw error;
        }
    }

    redirectToCreatePage() {
        window.location.href = 'criar.html';
    }
}

// Inicializar gerenciador de roteiros quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    const itineraryManager = new ItineraryManager();
});

// Função auxiliar para formatar data
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('pt-BR', options);
}

// Função auxiliar para formatar moeda
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Função para salvar roteiro como favorito
async function toggleFavorite(itineraryId) {
    try {
        if (!authManager.currentUser) {
            authManager.showAuthModal('login');
            return;
        }

        const docRef = db.collection('itineraries').doc(itineraryId);
        const doc = await docRef.get();
        
        if (doc.exists) {
            await docRef.update({
                favorito: !doc.data().favorito
            });
            
            console.log('Favorito atualizado!');
            location.reload();
        }
    } catch (error) {
        console.error('Erro ao atualizar favorito:', error);
    }
}

// Função para compartilhar roteiro
function shareItinerary(itineraryId) {
    const shareUrl = `${window.location.origin}/compartilhado.html?id=${itineraryId}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Confira meu roteiro de viagem!',
            text: 'Gerado com IA pela ViajAI',
            url: shareUrl
        });
    } else {
        // Fallback: copiar para clipboard
        navigator.clipboard.writeText(shareUrl);
        alert('Link copiado para a área de transferência!');
    }
}

// Função para exportar roteiro em PDF
async function exportToPDF(itineraryId) {
    try {
        const doc = await db.collection('itineraries').doc(itineraryId).get();
        
        if (!doc.exists) {
            throw new Error('Roteiro não encontrado');
        }

        const itinerary = doc.data();
        
        // Criar conteúdo HTML para PDF
        let htmlContent = `
            <h1>${itinerary.titulo}</h1>
            <p><strong>Destino:</strong> ${itinerary.destino}</p>
            <p><strong>Duração:</strong> ${itinerary.duracao} dias</p>
            <p>${itinerary.descricao}</p>
        `;

        itinerary.dias.forEach(dia => {
            htmlContent += `
                <h2>Dia ${dia.dia}: ${dia.titulo}</h2>
                <h3>Atividades:</h3>
                <ul>
            `;
            
            dia.atividades.forEach(atividade => {
                htmlContent += `
                    <li>
                        <strong>${atividade.horario} - ${atividade.nome}</strong><br>
                        ${atividade.descricao}<br>
                        Local: ${atividade.local} (Rating: ${atividade.rating}⭐)
                    </li>
                `;
            });

            htmlContent += `
                </ul>
                <h3>Refeições:</h3>
                <ul>
                    <li><strong>Café:</strong> ${dia.refeicoes.cafe}</li>
                    <li><strong>Almoço:</strong> ${dia.refeicoes.almoco}</li>
                    <li><strong>Jantar:</strong> ${dia.refeicoes.jantar}</li>
                </ul>
                <p><strong>Dicas:</strong> ${dia.dicas}</p>
            `;
        });

        // Criar blob e download
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(htmlContent));
        element.setAttribute('download', `${itinerary.titulo}.html`);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);

        console.log('Roteiro exportado com sucesso!');
    } catch (error) {
        console.error('Erro ao exportar roteiro:', error);
        alert('Erro ao exportar roteiro: ' + error.message);
    }
}
