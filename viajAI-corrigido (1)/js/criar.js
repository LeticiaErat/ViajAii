// js/criar.js - VERSÃO COM QUANTIDADE DE PESSOAS AJUSTADA NA IA

class CreateItineraryManager {
    constructor() {
        this.currentStep = 1;
        this.formData = {
            destino: '',
            duracao: '',
            pessoas: '',
            interesses: []
        };

        this.setupEventListeners();
        this.updateProgressBar();
        this.debugApiKey();
    }

    debugApiKey() {
        if (!window.OPENAI_API_KEY) {
            console.error('❌ ERRO: window.OPENAI_API_KEY não está definida!');
        } else {
            const keyPreview = window.OPENAI_API_KEY.substring(0, 10) + '...';
            console.log('✅ OpenAI API Key carregada:', keyPreview);
        }
    }

    setupEventListeners() {
        const form = document.getElementById('createForm');

        const nextButtons = document.querySelectorAll('.next-step');
        const prevButtons = document.querySelectorAll('.prev-step');

        nextButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();

                if (this.validateStep(this.currentStep)) {
                    const nextStep = parseInt(btn.getAttribute('data-next'));
                    this.goToStep(nextStep);
                }
            });
        });

        prevButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();

                const prevStep = parseInt(btn.getAttribute('data-prev'));
                this.goToStep(prevStep);
            });
        });

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.generateItinerary();
            });
        }

        const destinoInput = document.getElementById('destino');

        if (destinoInput) {
            destinoInput.addEventListener('input', (e) => {
                this.showSuggestions(e.target.value);
                this.formData.destino = e.target.value;
                this.updateSummary();
            });
        }

        const durationCustom = document.getElementById('durationCustom');

        if (durationCustom) {
            durationCustom.addEventListener('change', (e) => {
                if (e.target.value) {
                    this.formData.duracao = e.target.value;

                    document.querySelectorAll('input[name="duracao"]').forEach(radio => {
                        radio.checked = false;
                    });

                    this.updateSummary();
                }
            });
        }

        const qtdPessoas = document.getElementById('qtdPessoas');

        if (qtdPessoas) {
            qtdPessoas.addEventListener('input', (e) => {
                this.formData.pessoas = e.target.value;
                this.updateSummary();
            });
        }

        document.querySelectorAll('input[name="interesses"]').forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                this.formData.interesses = Array.from(
                    document.querySelectorAll('input[name="interesses"]:checked')
                ).map(cb => cb.value);

                this.updateSummary();
            });
        });

        document.querySelectorAll('input[name="duracao"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.formData.duracao = e.target.value;

                if (durationCustom) {
                    durationCustom.value = '';
                }

                this.updateSummary();
            });
        });

        this.updateSummary();
    }

    showSuggestions(value) {
        const suggestionsDiv = document.getElementById('suggestions');

        if (!suggestionsDiv) return;

        suggestionsDiv.innerHTML = '';

        if (value.length < 2) return;

        const popularDestinos = [
            'Paris, França',
            'Rio de Janeiro, Brasil',
            'Tóquio, Japão',
            'Barcelona, Espanha',
            'Nova York, EUA',
            'Roma, Itália',
            'Londres, Reino Unido',
            'Amsterdã, Holanda',
            'Dubai, EAU',
            'Singapura',
            'Curitiba, Brasil',
            'Florianópolis, Brasil',
            'Gramado, Brasil',
            'Buenos Aires, Argentina',
            'Santiago, Chile'
        ];

        const filtered = popularDestinos.filter(destino =>
            destino.toLowerCase().includes(value.toLowerCase())
        );

        filtered.forEach(destino => {
            const div = document.createElement('div');
            div.className = 'suggestion-item';
            div.textContent = destino;

            div.addEventListener('click', () => {
                const destinoInput = document.getElementById('destino');

                if (destinoInput) {
                    destinoInput.value = destino;
                }

                this.formData.destino = destino;
                suggestionsDiv.innerHTML = '';
                this.updateSummary();
            });

            suggestionsDiv.appendChild(div);
        });
    }

    validateStep(step) {
        switch (step) {
            case 1:
                return this.validateDestino();

            case 2:
                return this.validateDuracaoEPessoas();

            case 3:
                return this.validateInteresses();

            default:
                return true;
        }
    }

    validateDestino() {
        const destino = document.getElementById('destino')?.value.trim() || '';

        if (!destino || destino.length < 3) {
            this.showError('Destino deve ter pelo menos 3 caracteres');
            return false;
        }

        this.formData.destino = destino;
        this.updateSummary();
        return true;
    }

    validateDuracaoEPessoas() {
        const selectedRadio = document.querySelector('input[name="duracao"]:checked');
        const custom = document.getElementById('durationCustom')?.value || '';
        const pessoas = document.getElementById('qtdPessoas')?.value || '';

        const duracao = selectedRadio ? selectedRadio.value : custom;

        if (!duracao || isNaN(duracao) || Number(duracao) < 1 || Number(duracao) > 365) {
            this.showError('Duração deve estar entre 1 e 365 dias');
            return false;
        }

        if (!pessoas || isNaN(pessoas) || Number(pessoas) < 1 || Number(pessoas) > 50) {
            this.showError('Informe a quantidade de pessoas que vão viajar');
            return false;
        }

        this.formData.duracao = duracao;
        this.formData.pessoas = pessoas;
        this.updateSummary();
        return true;
    }

    validateInteresses() {
        const interesses = Array.from(
            document.querySelectorAll('input[name="interesses"]:checked')
        ).map(cb => cb.value);

        if (interesses.length === 0) {
            this.showError('Selecione pelo menos um interesse');
            return false;
        }

        this.formData.interesses = interesses;
        this.updateSummary();
        return true;
    }

    goToStep(step) {
        const formSteps = document.querySelectorAll('.form-step');
        const maxStep = formSteps.length;

        if (step < 1 || step > maxStep) return;

        formSteps.forEach(formStep => {
            formStep.classList.remove('active');
        });

        const targetStep = document.querySelector(`.form-step[data-step="${step}"]`);

        if (targetStep) {
            targetStep.classList.add('active');
        }

        this.currentStep = step;
        this.updateProgressBar();
        this.updateSummary();

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    updateProgressBar() {
        const progressSteps = document.querySelectorAll('.progress-steps .step');

        progressSteps.forEach(stepElement => {
            const stepNumber = parseInt(stepElement.getAttribute('data-step'));

            stepElement.classList.remove('active', 'completed');

            if (stepNumber < this.currentStep) {
                stepElement.classList.add('completed');
            } else if (stepNumber === this.currentStep) {
                stepElement.classList.add('active');
            }
        });
    }

    updateSummary() {
        const summaryDestino = document.getElementById('summaryDestino');
        const summaryDuracao = document.getElementById('summaryDuracao');
        const summaryPessoas = document.getElementById('summaryPessoas');
        const summaryInteresses = document.getElementById('summaryInteresses');

        if (summaryDestino) {
            summaryDestino.textContent = this.formData.destino || '-';
        }

        if (summaryDuracao) {
            summaryDuracao.textContent = this.formData.duracao
                ? `${this.formData.duracao} dia${Number(this.formData.duracao) > 1 ? 's' : ''}`
                : '-';
        }

        if (summaryPessoas) {
            summaryPessoas.textContent = this.formData.pessoas
                ? `${this.formData.pessoas} pessoa${Number(this.formData.pessoas) > 1 ? 's' : ''}`
                : '-';
        }

        if (summaryInteresses) {
            summaryInteresses.textContent = this.formData.interesses.length > 0
                ? this.formData.interesses.join(', ')
                : '-';
        }
    }

    showError(message) {
        alert('⚠️ ' + message);
    }

    async generateItinerary() {
        const user = firebase.auth().currentUser;

        if (!user) {
            alert('Você precisa estar logado para gerar um roteiro');
            window.location.href = 'login.html';
            return;
        }

        if (!window.OPENAI_API_KEY) {
            alert('❌ ERRO: Chave OpenAI não configurada. Verifique config-firebase.js');
            console.error('window.OPENAI_API_KEY não está definida');
            return;
        }

        try {
            const btnGenerate = document.getElementById('btnGenerate');
            const generateText = document.getElementById('generateText');
            const generateLoader = document.getElementById('generateLoader');

            if (btnGenerate) {
                btnGenerate.disabled = true;
            }

            if (generateText) {
                generateText.classList.add('hidden');
            }

            if (generateLoader) {
                generateLoader.classList.remove('hidden');
            }

            console.log('📍 Iniciando geração de roteiro...');
            console.log('Usuário logado:', user.uid);
            console.log('Destino:', this.formData.destino);
            console.log('Duração:', this.formData.duracao);
            console.log('Pessoas:', this.formData.pessoas);
            console.log('Interesses:', this.formData.interesses);

            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${window.OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: 'gpt-4o-mini',
                    messages: [
                        {
                            role: 'system',
                            content: 'Você é um especialista em planejamento de viagens. Responda somente com JSON válido, sem markdown, sem texto antes ou depois.'
                        },
                        {
                            role: 'user',
                            content: this.buildPrompt()
                        }
                    ],
                    response_format: {
                        type: 'json_object'
                    },
                    temperature: 0.7,
                    max_tokens: 3000
                })
            });

            console.log('API Response Status:', response.status);

            if (!response.ok) {
                const errorData = await response.json();
                console.error('Erro da API:', errorData);

                let errorMessage = 'Erro ao gerar roteiro';

                if (errorData.error?.message) {
                    errorMessage = errorData.error.message;
                }

                if (response.status === 401) {
                    errorMessage = '❌ Chave OpenAI inválida ou expirada';
                } else if (response.status === 429) {
                    errorMessage = '⚠️ Limite de requisições atingido. Tente novamente em alguns minutos.';
                } else if (response.status === 500) {
                    errorMessage = '⚠️ Servidor OpenAI indisponível. Tente novamente.';
                }

                throw new Error(errorMessage);
            }

            const data = await response.json();
            console.log('✅ Resposta OpenAI recebida');

            const content = data.choices[0].message.content;
            console.log('Conteúdo recebido da IA:', content);

            let itinerary;

            try {
                let cleanContent = content.trim();

                cleanContent = cleanContent
                    .replace(/^```json/i, '')
                    .replace(/^```/i, '')
                    .replace(/```$/i, '')
                    .trim();

                itinerary = JSON.parse(cleanContent);
            } catch (e) {
                console.error('Erro ao fazer parse JSON:', e);
                console.error('Conteúdo que veio da IA:', content);
                throw new Error('JSON inválido recebido da IA. Veja o console para conferir a resposta.');
            }

            console.log('✅ JSON parseado com sucesso');

            const docId = await this.saveItinerary(itinerary);
            console.log('✅ Roteiro salvo com ID:', docId);

            window.location.href = `resultado.html?id=${docId}`;

        } catch (error) {
            console.error('❌ Erro ao gerar roteiro:', error);
            alert('❌ Erro: ' + error.message);

        } finally {
            const btnGenerate = document.getElementById('btnGenerate');
            const generateText = document.getElementById('generateText');
            const generateLoader = document.getElementById('generateLoader');

            if (btnGenerate) {
                btnGenerate.disabled = false;
            }

            if (generateText) {
                generateText.classList.remove('hidden');
            }

            if (generateLoader) {
                generateLoader.classList.add('hidden');
            }
        }
    }

    buildPrompt() {
        return `Crie um roteiro de viagem para ${this.formData.destino} com duração de ${this.formData.duracao} dias, para ${this.formData.pessoas} pessoa${Number(this.formData.pessoas) > 1 ? 's' : ''}.

Os interesses do viajante são: ${this.formData.interesses.join(', ')}.

A quantidade de pessoas DEVE aparecer e influenciar o roteiro.
Na descrição do roteiro, mencione claramente que ele foi pensado para ${this.formData.pessoas} pessoa${Number(this.formData.pessoas) > 1 ? 's' : ''}.
Nas atividades, refeições e dicas, considere se a viagem é individual, em casal, família ou grupo.

Retorne somente um JSON válido, sem markdown, sem explicação e sem texto antes ou depois.

IMPORTANTE:
- Gere exatamente ${this.formData.duracao} dias.
- Para cada dia, gere no máximo 3 atividades.
- Use descrições curtas.
- Não escreva textos longos.
- O JSON precisa estar completo e válido.
- A descrição precisa citar a quantidade de pessoas.
- As dicas precisam considerar a quantidade de pessoas.
- As refeições precisam ser adequadas para ${this.formData.pessoas} pessoa${Number(this.formData.pessoas) > 1 ? 's' : ''}.

Use exatamente esta estrutura:

{
    "titulo": "Nome do roteiro",
    "destino": "${this.formData.destino}",
    "duracao": ${this.formData.duracao},
    "pessoas": ${this.formData.pessoas},
    "descricao": "Descrição breve mencionando que o roteiro foi pensado para ${this.formData.pessoas} pessoa${Number(this.formData.pessoas) > 1 ? 's' : ''}",
    "dias": [
        {
            "dia": 1,
            "titulo": "Título do dia",
            "atividades": [
                {
                    "horario": "09:00",
                    "nome": "Nome da atividade",
                    "descricao": "Descrição curta considerando a viagem para ${this.formData.pessoas} pessoa${Number(this.formData.pessoas) > 1 ? 's' : ''}",
                    "local": "Local específico"
                }
            ],
            "refeicoes": {
                "cafe": "Sugestão curta adequada para ${this.formData.pessoas} pessoa${Number(this.formData.pessoas) > 1 ? 's' : ''}",
                "almoco": "Sugestão curta adequada para ${this.formData.pessoas} pessoa${Number(this.formData.pessoas) > 1 ? 's' : ''}",
                "jantar": "Sugestão curta adequada para ${this.formData.pessoas} pessoa${Number(this.formData.pessoas) > 1 ? 's' : ''}"
            },
            "dicas": "Dica curta considerando a viagem para ${this.formData.pessoas} pessoa${Number(this.formData.pessoas) > 1 ? 's' : ''}"
        }
    ]
}

Retorne APENAS o JSON puro.`;
    }

    async saveItinerary(itinerary) {
        try {
            console.log('💾 Salvando roteiro no localStorage...');

            const localId = 'local_' + Date.now();

            const roteiroData = {
                id: localId,
                titulo: itinerary.titulo || 'Roteiro sem título',
                destino: this.formData.destino,
                duracao: Number(this.formData.duracao),
                pessoas: Number(this.formData.pessoas),
                interesses: this.formData.interesses,
                descricao: itinerary.descricao || '',
                dias: itinerary.dias || [],
                roteiro: {
                    ...itinerary,
                    id: localId,
                    destino: this.formData.destino,
                    duracao: Number(this.formData.duracao),
                    pessoas: Number(this.formData.pessoas),
                    interesses: this.formData.interesses
                },
                dataCriacao: new Date().toISOString(),
                compartilhado: false
            };

            localStorage.setItem(localId, JSON.stringify(roteiroData));

            console.log('✅ Roteiro salvo localmente com ID:', localId);

            return localId;

        } catch (erro) {
            console.error('❌ Erro ao salvar localmente:', erro);
            throw new Error('Erro ao salvar roteiro localmente: ' + erro.message);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.createManager = new CreateItineraryManager();
    console.log('✅ CreateItineraryManager inicializado');
});