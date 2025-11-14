// Dados das plantas
const plantas = [
    {
        id: 1,
        nome: "Copaíba",
        nomeCientifico: "Copaifera langsdorffii",
        regiao: "amazonia",
        imagem: "https://i.postimg.cc/N03K0Pgj/Copaiba.png",
        descricao: "Amplamente reconhecida por suas propriedades terapêuticas e anti-inflamatórias. Seu óleo resinoso é utilizado há séculos na medicina tradicional.",
        propriedades: "anti-inflamatória cicatrizante antisséptica"
    },
    {
        id: 2,
        nome: "Pracaxi",
        nomeCientifico: "Pentaclethra macroloba",
        regiao: "amazonia",
        imagem: "https://i.postimg.cc/zBq1pnp1/Pracaxi.png",
        descricao: "Planta amazônica valorizada por seu óleo de alto potencial medicinal e cosmético. Rico em ácidos graxos essenciais.",
        propriedades: "anti-inflamatória inseticida hidratante"
    },
    {
        id: 3,
        nome: "Guarapuvu",
        nomeCientifico: "Schizolobium parahyba",
        regiao: "santa-catarina",
        imagem: "https://i.postimg.cc/W3xwT7yG/Guarapuvu.png",
        descricao: "Espécie nativa estudada por suas propriedades fitoterápicas e potencial sustentável. Conhecida como 'árvore-da-pólvora'.",
        propriedades: "antioxidante antimicrobiana ornamental"
    },
    {
        id: 4,
        nome: "Erva-baleeira",
        nomeCientifico: "Cordia verbenacea",
        regiao: "santa-catarina",
        imagem: "https://i.postimg.cc/SQtGGmNL/Erva-baleeira.png",
        descricao: "Planta do litoral catarinense, muito usada na medicina popular para tratar inflamações e dores musculares.",
        propriedades: "anti-inflamatória analgésica cicatrizante"
    },
    {
        id: 5,
        nome: "Mulungu",
        nomeCientifico: "Erythrina mulungu",
        regiao: "santa-catarina",
        imagem: "https://i.postimg.cc/JhkwRp6b/Mulungu.png",
        descricao: "Conhecida por suas propriedades calmantes e ansiolíticas. Tradicionalmente usada para tratar insônia e ansiedade.",
        propriedades: "ansiolítica sedativa anticonvulsivante"
    }
];

// Dados da timeline
const eventosTimeline = [
    {
        data: "Semana 1",
        titulo: "Inicialização do Projeto",
        descricao: "Início do projeto e pesquisa sobre óleos essenciais, suas propriedades e métodos de extração.",
        lado: "esquerda"
    },
    {
        data: "Semana 2",
        titulo: "Desenvolvimento da Ideia",
        descricao: "Início do desenvolvimento da nossa ideia, definição do escopo e planejamento das atividades.",
        lado: "direita"
    },
    {
        data: "Semana 3",
        titulo: "Documentação e Orientação",
        descricao: "Construção dos documentos com as orientações dos professores e organização do material de pesquisa.",
        lado: "esquerda"
    },
    {
        data: "Semana 4",
        titulo: "Desenvolvimento do Site",
        descricao: "Início do desenvolvimento do site do projeto Arandu, implementação do design e funcionalidades.",
        lado: "direita"
    }
];

// Dados da equipe
const equipe = [
    {
        nome: "Maria Julia Magalhães de Almeida",
        imagem: "https://i.postimg.cc/zBzVW1Y0/Whats-App-Image-2025-11-12-at-08-27-50.jpg"
    },
    {
        nome: "Enzo Mori Branco",
        imagem: "https://i.postimg.cc/FHRPDMft/enzo.png"
    },
    {
        nome: "Yuri Correia Zwirtes",
        imagem: "https://i.postimg.cc/59TXRLSB/image-736519.jpg"
    }
];

// Informações das plantas para o mapa
const infoPlantas = {
    'Copaíba': {
        titulo: 'Copaíba (Copaifera langsdorffii)',
        descricao: 'Árvore nativa da Amazônia, conhecida por seu óleo-resina com propriedades anti-inflamatórias, antissépticas e cicatrizantes. Utilizada tradicionalmente por comunidades indígenas há séculos.'
    },
    'Pracaxi': {
        titulo: 'Pracaxi (Pentaclethra macroloba)',
        descricao: 'Planta típica da região amazônica, cujo óleo é rico em ácidos graxos essenciais. Possui propriedades anti-inflamatórias, inseticidas e é amplamente utilizado na cosmética natural.'
    },
    'Guarapuvu': {
        titulo: 'Guarapuvu (Schizolobium parahyba)',
        descricao: 'Árvore nativa da Mata Atlântica, comum em Santa Catarina. Estudos recentes indicam propriedades antioxidantes e antimicrobianas em suas folhas e cascas.'
    },
    'Erva-baleeira': {
        titulo: 'Erva-baleeira (Cordia verbenacea)',
        descricao: 'Planta medicinal do litoral catarinense, tradicionalmente usada para tratar inflamações, dores musculares e reumatismo. Seu óleo essencial possui comprovada ação anti-inflamatória.'
    },
    'Mulungu': {
        titulo: 'Mulungu (Erythrina mulungu)',
        descricao: 'Árvore nativa de Santa Catarina com propriedades calmantes e ansiolíticas. Sua casca é utilizada na medicina popular para tratar ansiedade, insônia e distúrbios nervosos.'
    }
};

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    inicializarGaleriaPlantas();
    inicializarTimeline();
    inicializarEquipe();
    inicializarMapa();
    inicializarFiltros();
    inicializarBusca();
    inicializarScrollSuave();
});

// Inicializar galeria de plantas
function inicializarGaleriaPlantas() {
    const galeria = document.getElementById('galeria-plantas');
    
    plantas.forEach(planta => {
        const cardPlanta = criarCardPlanta(planta);
        galeria.appendChild(cardPlanta);
    });
}

// Criar card de planta
function criarCardPlanta(planta) {
    const card = document.createElement('div');
    card.className = 'card-planta';
    card.setAttribute('data-regiao', planta.regiao);
    card.setAttribute('data-nome', planta.nome.toLowerCase());
    card.setAttribute('data-propriedades', planta.propriedades);
    
    const classeBadge = planta.regiao === 'amazonia' ? 'badge-amazonia' : 'badge-sc';
    const textoBadge = planta.regiao === 'amazonia' ? 'Amazônia' : 'Santa Catarina';
    
    card.innerHTML = `
        <div class="imagem-planta">
            <img src="${planta.imagem}" alt="${planta.nome}">
            <div class="badge-planta ${classeBadge}">${textoBadge}</div>
        </div>
        <div class="conteudo-planta">
            <h3 class="nome-planta">${planta.nome}</h3>
            <span class="nome-cientifico">(${planta.nomeCientifico})</span>
            <p class="descricao-planta">${planta.descricao}</p>
            <div class="propriedades-planta">
                <i class="fas fa-leaf mr-2"></i>
                <span>Propriedades: ${formatarPropriedades(planta.propriedades)}</span>
            </div>
        </div>
    `;
    
    return card;
}

// Formatar propriedades para exibição
function formatarPropriedades(propriedades) {
    return propriedades.split(' ').map(prop => {
        return prop.charAt(0).toUpperCase() + prop.slice(1);
    }).join(', ');
}

// Inicializar timeline
function inicializarTimeline() {
    const timeline = document.querySelector('.timeline');
    
    eventosTimeline.forEach(evento => {
        const itemTimeline = criarItemTimeline(evento);
        timeline.appendChild(itemTimeline);
    });
}

// Criar item da timeline
function criarItemTimeline(evento) {
    const itemDiv = document.createElement('div');
    itemDiv.className = `item-timeline item-${evento.lado}`;
    
    itemDiv.innerHTML = `
        <div class="conteudo-timeline">
            <div class="data-timeline">${evento.data}</div>
            <h3>${evento.titulo}</h3>
            <p>${evento.descricao}</p>
        </div>
    `;
    
    return itemDiv;
}

// Inicializar equipe
function inicializarEquipe() {
    const gridEquipe = document.querySelector('.grid-equipe');
    
    equipe.forEach(membro => {
        const membroDiv = criarMembroEquipe(membro);
        gridEquipe.appendChild(membroDiv);
    });
}

// Criar card de membro da equipe
function criarMembroEquipe(membro) {
    const membroDiv = document.createElement('div');
    membroDiv.className = 'membro-equipe';
    
    membroDiv.innerHTML = `
        <div class="foto-membro">
            <img src="${membro.imagem}" alt="Foto de ${membro.nome}">
        </div>
        <h3 class="nome-membro">${membro.nome}</h3>
        <div class="links-membro">
            <a href="#" class="link-social"><i class="fab fa-instagram"></i></a>
            <a href="#" class="link-social"><i class="fab fa-linkedin"></i></a>
        </div>
    `;
    
    return membroDiv;
}

// Inicializar mapa interativo
function inicializarMapa() {
    const pontosMapa = document.querySelectorAll('.ponto-mapa');
    const infoMapa = document.getElementById('info-mapa');
    const tituloInfo = document.getElementById('titulo-info');
    const descricaoInfo = document.getElementById('descricao-info');

    pontosMapa.forEach(ponto => {
        ponto.addEventListener('click', function() {
            const nomePlanta = this.getAttribute('data-planta');
            const info = infoPlantas[nomePlanta];

            if (info) {
                tituloInfo.textContent = info.titulo;
                descricaoInfo.textContent = info.descricao;
                
                // Animação suave
                infoMapa.style.opacity = '0';
                infoMapa.style.transform = 'translateY(10px)';
                infoMapa.classList.remove('oculto');
                
                setTimeout(() => {
                    infoMapa.style.opacity = '1';
                    infoMapa.style.transform = 'translateY(0)';
                }, 10);
            }
        });
    });

    // Fechar informação do mapa ao clicar fora
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.ponto-mapa') && !e.target.closest('#info-mapa')) {
            infoMapa.classList.add('oculto');
        }
    });
}

// Inicializar filtros
function inicializarFiltros() {
    const botoesFiltro = document.querySelectorAll('.botao-filtro');
    const cardsPlantas = document.querySelectorAll('.card-planta');

    botoesFiltro.forEach(botao => {
        botao.addEventListener('click', function() {
            // Remove classe ativo de todos os botões
            botoesFiltro.forEach(btn => btn.classList.remove('ativo'));
            // Adiciona classe ativo ao botão clicado
            this.classList.add('ativo');

            const filtro = this.getAttribute('data-filtro');

            cardsPlantas.forEach(card => {
                if (filtro === 'todos') {
                    card.classList.remove('oculto');
                } else {
                    if (card.getAttribute('data-regiao') === filtro) {
                        card.classList.remove('oculto');
                    } else {
                        card.classList.add('oculto');
                    }
                }
            });
        });
    });
}

// Inicializar busca
function inicializarBusca() {
    const inputBusca = document.getElementById('busca-plantas');
    const cardsPlantas = document.querySelectorAll('.card-planta');

    inputBusca.addEventListener('input', function() {
        const termoBusca = this.value.toLowerCase();

        cardsPlantas.forEach(card => {
            const nomePlanta = card.getAttribute('data-nome').toLowerCase();
            const propriedadesPlanta = card.getAttribute('data-propriedades').toLowerCase();

            if (nomePlanta.includes(termoBusca) || propriedadesPlanta.includes(termoBusca)) {
                card.classList.remove('oculto');
            } else {
                card.classList.add('oculto');
            }
        });
    });
}

// Inicializar scroll suave
function inicializarScrollSuave() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const alvo = document.querySelector(this.getAttribute('href'));
            if (alvo) {
                alvo.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}