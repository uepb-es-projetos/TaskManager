const fs = require('fs');

// Definition of TEAMS for Turma da Manhã
const TEAMS_MANHA = {
  E1: {
    id: "E1",
    name: "ConectaPro",
    description: "Plataforma acessível para conectar pessoas em situação de vulnerabilidade e grupos desfavorecidos (PCDs, 1º emprego, baixa renda) a oportunidades de trabalho centralizadas.",
    po: "Alexander Gabriel da Silva Nascimento",
    integrantes: "Alexander Gabriel (PO), Erika Tainá (UX), Lorranny Keylla (UX), Lucas Medeiros (Requisitos), Marina Pereira (Qualidade e Doc), Zaqueu Dos Santos (Qualidade e Doc)",
    trello: "https://trello.com/b/MjDflejf/conectapro-backlog"
  },
  E2: {
    id: "E2",
    name: "Veil",
    description: "Plataforma de recrutamento às cegas focada em mitigar vieses inconscientes e promover oportunidades equitativas no mercado de tecnologia, avaliando puramente competências técnicas e comportamentais.",
    po: "Jhulia Medeiros de Queiroz",
    integrantes: "Jhulia Medeiros (PO), Alessandro Viana (Requisitos e UX), Laryssa Albuquerque (Requisitos e UX), Bárbara Alves (Qualidade e Doc), Davi Argemiro (Qualidade e Doc), Rafaela Bezerra (Qualidade e Doc)",
    prototipo: "https://www.figma.com/design/4VmacdpoD7OVWSeBJb7Grf/Prototipo-Veil?node-id=0-1&t=qDH7iNMh0lc1fZKD-1",
    trello: "https://github.com/users/Jhuliamq/projects/2"
  },
  E3: {
    id: "E3",
    name: "ConnectLAB",
    description: "Conexão entre pessoas em início de carreira e empresas por meio de microexperiências profissionais orientadas (Labs práticos) com avaliação e feedback de competências.",
    po: "Luan Alves do Nascimento",
    integrantes: "Luan Alves (PO), Kayke Ryan (Requisitos e UX), Vilmar Gomes (Requisitos), Dinaldo do Nascimento (Qualidade e Doc), Luís Felipe Gonçalves (Qualidade e Doc)",
    prototipo: "https://www.figma.com/design/DacA0zF3Rop523hhsADxGu/ConnectLAB?node-id=0-1&t=ohF6ukAMWjYn8WTX-1",
    trello: "https://trello.com/invite/b/HbXtndXN/ATTI3e3d2b8d844b6dae48e31bacb02501213BAB9741/projeto-eng-software"
  },
  E4: {
    id: "E4",
    name: "Conecta Estágio Patos",
    description: "Conexão entre estudantes universitários de Patos-PB e oportunidades de estágio locais compatíveis com seu curso, suas habilidades e a disponibilidade de horário.",
    po: "Abdon Werner",
    integrantes: "Abdon Werner (PO), Gustavo Barbosa (Requisitos e UX), Filipe Medeiros (Requisitos e UX), Júlio César (Qualidade e Doc), Tarcísio Fontes (Qualidade e Doc)"
  },
  E5: {
    id: "E5",
    name: "ConectaCarreiras",
    description: "Tecnologia com situações simuladas do mercado de trabalho para autodescoberta de habilidades, identificação de pontos fortes e orientação vocacional de jovens.",
    po: "Marcos Gustavo de Andrade Ferreira",
    integrantes: "Marcos Gustavo (PO e Doc), Alef William (Requisitos e UX), Joel Feitosa (Requisitos e UX), Kayky Gomes (Qualidade e Doc)",
    prototipo: "https://v0.app/chat/q6iLHBNoZAt",
    trello: "https://trello.com/invite/b/6abc678f84667ab1c513d79b/ATTIa55538495667f07e358b32316ad8af6c12D2FB49/projeto-de-laboratorio-de-engenharia-de-software"
  }
};

// Examples for Turma da Manhã
const EXAMPLES_MANHA = {
  E1: [
    {
      code: "R1",
      teamKey: "E1",
      risco: "Dificuldade na centralização e filtragem correta das vagas dispersas",
      causaConsequencia: "As oportunidades de emprego estão distribuídas em múltiplos canais informais. Pode dificultar a localização de vagas compatíveis com a realidade do candidato.",
      probabilidade: "50%",
      impacto: "Alto",
      nivel: "Alto",
      resposta: "Definir campos padronizados para curso, habilidades e localização, e validar os filtros prioritários logo no primeiro ciclo.",
      responsavel: "Lucas Medeiros (Requisitos)",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ],
  E2: [
    {
      code: "R1",
      teamKey: "E2",
      risco: "Vazamento acidental de dados sensíveis na triagem às cegas",
      causaConsequencia: "Nome, e-mail, foto ou dados de identificação aparecendo na tela ou resposta da triagem às cegas, quebrando a proposta de anonimato do processo.",
      probabilidade: "50%",
      impacto: "Muito Alto",
      nivel: "Alto",
      resposta: "Separar claramente os dados privados da conta dos dados públicos da triagem e testar o retorno das rotas/telas antes de fechar cada tarefa.",
      responsavel: "Jhulia Medeiros (PO) e QA",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    },
    {
      code: "R2",
      teamKey: "E2",
      risco: "Inconsistência no cálculo de compatibilidade por falta de padronização nas habilidades",
      causaConsequencia: "Escrita não padronizada de habilidades (ex: Node, NodeJS, Node.js) prejudicando o cruzamento de compatibilidade entre candidato e vaga.",
      probabilidade: "70%",
      impacto: "Moderado",
      nivel: "Médio",
      resposta: "Implementar catálogo controlado de skills com autocomplete e normalização de sinônimos no backend antes do matchmaking.",
      responsavel: "Alessandro Viana (Requisitos e UX)",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    },
    {
      code: "R3",
      teamKey: "E2",
      risco: "Quebra de anonimato por inferência indireta em campos de texto livre",
      causaConsequencia: "Candidatos citando nomes de empresas, projetos ou faculdades nas descrições de experiência.",
      probabilidade: "70%",
      impacto: "Muito Alto",
      nivel: "Alto",
      resposta: "Estruturar o perfil prioritariamente por tags padronizadas de hard/soft skills e aplicar sanitização nos campos descritivos.",
      responsavel: "Bárbara Alves e Davi Argemiro (QA)",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    },
    {
      code: "R4",
      teamKey: "E2",
      risco: "Análise de linguagem excludente genérica ou com falsos positivos",
      causaConsequencia: "Errar sugestões de termos capacitistas, etaristas ou de gênero nas descrições de vagas cadastradas pelas empresas.",
      probabilidade: "50%",
      impacto: "Moderado",
      nivel: "Médio",
      resposta: "Começar com lista objetiva de termos mais comuns em português para apoiar a revisão humana do recrutador.",
      responsavel: "Laryssa Albuquerque e Rafaela Bezerra",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ],
  E3: [
    {
      code: "R1",
      teamKey: "E3",
      risco: "Empresas cadastrarem Labs com duração ou exigências desproporcionais",
      causaConsequencia: "Falta de limitação clara no escopo dos desafios práticos pode desvirtuar a proposta pedagógica e sobrecarregar os estudantes.",
      probabilidade: "50%",
      impacto: "Alto",
      nivel: "Alto",
      resposta: "Limitar o tempo de duração e exigir objetivos e entregas bem definidos no formulário de criação de Labs.",
      responsavel: "Kayke Ryan (Requisitos e UX)",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ],
  E4: [
    {
      code: "R1",
      teamKey: "E4",
      risco: "Incompatibilidade entre horários das vagas e turnos de aulas dos estudantes",
      causaConsequencia: "Ausência de informação clara sobre turnos de trabalho pode levar a candidaturas inviáveis e desistência precoce dos universitários.",
      probabilidade: "70%",
      impacto: "Alto",
      nivel: "Alto",
      resposta: "Tornar obrigatória a indicação de horário/turno no cadastro da vaga e no perfil do estudante para permitir filtragem direta.",
      responsavel: "Gustavo Barbosa e Filipe Medeiros (Requisitos e UX)",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ],
  E5: [
    {
      code: "R1",
      teamKey: "E5",
      risco: "Usuários confundirem catálogo de orientação vocacional com painel de vagas imediatas",
      causaConsequencia: "Nomenclatura ambígua na interface pode gerar frustração no estudante que procura contratação direta em vez de simulação prática.",
      probabilidade: "50%",
      impacto: "Moderado",
      nivel: "Médio",
      resposta: "Ajustar o nome da seção para 'Catálogo de Carreiras / Trilhas' e esclarecer no topo da tela o objetivo didático de autoavaliação.",
      responsavel: "Alef William e Joel Feitosa (Requisitos e UX)",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ]
};

// Definition of TEAMS for Turma da Noite
const TEAMS_NOITE = {
  E1: {
    id: "E1",
    name: "Sertão Ágil",
    description: "Plataforma marketplace de serviços domiciliares no sertão para conectar profissionais autônomos (encanadores, eletricistas, pedreiros, diaristas) a clientes da região.",
    po: "Amélia de Morais Queiroes",
    integrantes: "Amélia de Morais Queiroes (PO), Lorena dos Santos Tavares (Requisitos e UX), Luka Yuri Gomes Tavares (Requisitos e UX), Marcos Vinicios Alves Farias (Qualidade e Doc), Stephany Galvão de Oliveira (Qualidade e Doc)",
    prototipo: "https://canva.link/wwx2iuh45df7aii",
    trello: "https://trello.com/invite/b/6abcedd2622a9e8723359470/ATTIf0ceb04f3b6eda4a983cbf06d9ed7b4d01E8FF2B/les-projeto"
  },
  E2: {
    id: "E2",
    name: "DuckTrampos",
    description: "Aplicativo de divulgação e acesso a vagas de emprego em Patos-PB para quem busca o primeiro emprego ou recolocação, com informações padronizadas e contato direto.",
    po: "Isaque Batista Nobrega e Pedro Ferreira de Lima Neto",
    integrantes: "Isaque Batista Nobrega (PO), Pedro Ferreira de Lima Neto (PO), Mariana Alves de Souza (Requisitos e UX), Raimundo Nobrega De Sousa Segundo (Requisitos e UX), Alice Germano Monteiro (QA), Giovanni Miguel Vieira Lucas Costa (QA)",
    trello: "https://trello.com/invite/b/6acfb0fc991084f78ea27e37/ATTI228095fcf88aa71a423954dca9376fbfE6F84717/titulo-provisorio"
  },
  E3: {
    id: "E3",
    name: "VagaCerta",
    description: "Aplicação web para avaliação prévia da qualidade e do alinhamento ao mercado local de vagas elaboradas por PMEs de Patos-PB antes de sua publicação.",
    po: "Thadeu Alves Lima",
    integrantes: "Thadeu Alves Lima (PO), Brendon Sobral Matias (Requisitos e UX), Fabio de Caldas Batista Filho (Requisitos e UX), Júlio César Morais de Carvalho (Qualidade e Doc), Gustavo Benjamin Carreiro (Qualidade e Doc)",
    trello: "https://github.com/thadeu-alves/vaga-certa"
  },
  E4: {
    id: "E4",
    name: "Primeira Oportunidade",
    description: "Plataforma que conecta candidatos sem experiência profissional a oportunidades de primeiro emprego por meio de cursos preparatórios (bootcamps) e avaliações práticas.",
    po: "Deivid Mamede",
    integrantes: "Deivid Mamede (PO), Hudson Clementino (UX), Arthur Fernandes (Requisitos), Amanda do Nascimento (Documentação), Lewis Christian (Qualidade)",
    prototipo: "https://canva.link/1nhj52ley5tyuo0"
  },
  E5: {
    id: "E5",
    name: "StarTI",
    description: "Plataforma voltada para estudantes de Tecnologia da Informação que buscam vagas de estágio e oportunidades práticas no mercado de TI da Paraíba e Sertão.",
    po: "Pedro Henrique Oliveira Nascimento",
    integrantes: "Pedro Henrique Oliveira Nascimento (PO), Glaubert Emanuel Guedes Furtado (Requisitos e UX), Victor Thadeu Silva Barreto (Scrum Master), Claudio Henrique Almeida da Silva (Qualidade), Guilherme Ferreira Costa (Qualidade), Luis Eduardo Gomes Marculino (Documentação)",
    prototipo: "https://canva.link/104oif9vigyjti2",
    trello: "https://trello.com/b/UarqyiOh"
  }
};

// Examples for Turma da Noite
const EXAMPLES_NOITE = {
  E1: [
    {
      code: "R1",
      teamKey: "E1",
      risco: "Dificuldade para integrar a API de mapas e localização",
      causaConsequencia: "A equipe ainda não usou a biblioteca de mapas. Isso pode impedir a busca de serviços por proximidade.",
      probabilidade: "50%",
      impacto: "Alto",
      nivel: "Alto",
      resposta: "Testar a API logo na primeira semana e tirar dúvidas com a documentação oficial.",
      responsavel: "Desenvolvedor Front-end",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ],
  E2: [
    {
      code: "R1",
      teamKey: "E2",
      risco: "Problemas na criação do login e níveis de acesso",
      causaConsequencia: "Pouca experiência com autenticação de usuários. Pode deixar o sistema vulnerável ou atrasar as telas principais.",
      probabilidade: "70%",
      impacto: "Alto",
      nivel: "Alto",
      resposta: "Escolher uma biblioteca pronta de login e implementar essa parte primeiro.",
      responsavel: "Desenvolvedor Back-end",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ],
  E3: [
    {
      code: "R1",
      teamKey: "E3",
      risco: "Dúvidas na modelagem do banco de dados das vagas",
      causaConsequencia: "Incerteza em como relacionar candidatos, empresas e vagas. Pode gerar retrabalho nas tabelas do banco.",
      probabilidade: "50%",
      impacto: "Moderado",
      nivel: "Médio",
      resposta: "Revisar o diagrama do banco com a professora antes de começar a criar as tabelas.",
      responsavel: "Responsável pelo Banco",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ],
  E4: [
    {
      code: "R1",
      teamKey: "E4",
      risco: "Telas e formulários desconfigurados no celular",
      causaConsequencia: "Formulários de cadastro longos podem ficar ruins de preencher em telas pequenas de celular.",
      probabilidade: "70%",
      impacto: "Baixo",
      nivel: "Médio",
      resposta: "Desenvolver pensando primeiro na tela do celular e usar componentes prontos de interface.",
      responsavel: "Desenvolvedor Front-end",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ],
  E5: [
    {
      code: "R1",
      teamKey: "E5",
      risco: "Baixa adesão inicial de empresas parceiras com vagas de tecnologia",
      causaConsequencia: "Estudantes não encontrarem projetos práticos suficientes cadastrados na plataforma.",
      probabilidade: "50%",
      impacto: "Alto",
      nivel: "Alto",
      resposta: "Cadastrar projetos pilotos da própria universidade e parcerias acadêmicas antes do lançamento.",
      responsavel: "Product Owner",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ]
};

const MASTER_CSS = `
  /* ==========================================================================
     SISTEMA DE DESIGN INSTITUCIONAL UEPB
     Inspirado no portal oficial da Universidade Estadual da Paraíba (uepb.edu.br)
     Design profissional, sóbrio, acessível e funcional
     ========================================================================== */

  :root {
    --uepb-red: #A81A24;
    --uepb-red-hover: #8B1515;
    --uepb-red-dark: #700C14;
    --uepb-red-subtle: #FDF2F2;
    --uepb-blue: #1E3A5F;
    --uepb-blue-hover: #142842;
    --uepb-blue-subtle: #F0F4F8;
    --bg-page: #F4F6F8;
    --bg-surface: #FFFFFF;
    --border-subtle: #E5E7EB;
    --border-strong: #D1D5DB;
    --text-primary: #1F2937;
    --text-secondary: #4B5563;
    --text-muted: #6B7280;

    /* Matriz de Riscos: cores suaves e funcionais */
    --risk-low-bg: #EDF7ED;
    --risk-low-border: #C8E6C9;
    --risk-low-text: #1E4620;
    --risk-low-dot: #2E7D32;

    --risk-med-bg: #FFF8E1;
    --risk-med-border: #FFE082;
    --risk-med-text: #5D4037;
    --risk-med-dot: #F57F17;

    --risk-high-bg: #FFEBEE;
    --risk-high-border: #FFCDD2;
    --risk-high-text: #7F1D1D;
    --risk-high-dot: #C62828;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background-color: var(--bg-page);
    color: var(--text-primary);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* BARRA DE TOPO INSTITUCIONAL GOV / UEPB */
  .uepb-top-bar {
    background-color: #F9FAFB;
    border-bottom: 1px solid var(--border-subtle);
    font-size: 11.5px;
    color: var(--text-muted);
  }

  .uepb-top-bar-inner {
    max-width: 1160px;
    margin: 0 auto;
    padding: 6px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }

  .uepb-top-bar-left {
    font-weight: 600;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: var(--text-secondary);
  }

  .uepb-top-bar-right {
    display: flex;
    gap: 16px;
    align-items: center;
  }

  .uepb-top-link {
    color: var(--uepb-red);
    text-decoration: none;
    font-weight: 600;
    font-size: 11.5px;
  }

  .uepb-top-link:hover {
    text-decoration: underline;
    color: var(--uepb-red-hover);
  }

  /* CABECALHO PRINCIPAL UEPB */
  .uepb-main-header {
    background-color: var(--bg-surface);
    border-bottom: 1px solid var(--border-strong);
  }

  .uepb-header-inner {
    max-width: 1160px;
    margin: 0 auto;
    padding: 14px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
  }

  .uepb-brand {
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    color: inherit;
  }

  .uepb-brand-logo {
    width: 42px;
    height: 42px;
    flex-shrink: 0;
  }

  .uepb-brand-titles {
    display: flex;
    flex-direction: column;
  }

  .uepb-brand-acronym {
    font-size: 24px;
    font-weight: 900;
    color: var(--uepb-red);
    line-height: 1;
    letter-spacing: -0.02em;
  }

  .uepb-brand-fullname {
    font-size: 12px;
    font-weight: 600;
    color: var(--text-secondary);
    line-height: 1.3;
  }

  .uepb-nav {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .uepb-nav-item {
    font-size: 13px;
    font-weight: 600;
    color: var(--text-secondary);
    text-decoration: none;
    padding: 6px 12px;
    border-radius: 4px;
    border: 1px solid transparent;
    transition: background-color 0.15s, color 0.15s;
  }

  .uepb-nav-item:hover {
    background-color: #F3F4F6;
    color: var(--text-primary);
  }

  .uepb-nav-item.active {
    color: var(--uepb-red);
    font-weight: 700;
    border-bottom: 2px solid var(--uepb-red);
    border-radius: 0;
  }

  .uepb-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 4px;
    border: 1px solid var(--border-strong);
    background-color: var(--bg-surface);
    color: var(--text-secondary);
    cursor: pointer;
    text-decoration: none;
    transition: background-color 0.15s, border-color 0.15s;
    line-height: 1.4;
  }

  .uepb-btn:hover {
    background-color: #F9FAFB;
    border-color: #9CA3AF;
    color: var(--text-primary);
  }

  .uepb-btn-primary {
    background-color: var(--uepb-red);
    border-color: var(--uepb-red);
    color: #FFFFFF;
  }

  .uepb-btn-primary:hover {
    background-color: var(--uepb-red-hover);
    border-color: var(--uepb-red-hover);
    color: #FFFFFF;
  }

  /* FAIXA VERMELHA INSTITUCIONAL (IDENTIDADE UEPB) */
  .uepb-red-strip {
    background-color: var(--uepb-red);
    color: #FFFFFF;
  }

  .uepb-strip-inner {
    max-width: 1160px;
    margin: 0 auto;
    padding: 10px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }

  .uepb-strip-info {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .uepb-turma-pill {
    background-color: rgba(255, 255, 255, 0.18);
    border: 1px solid rgba(255, 255, 255, 0.35);
    color: #FFFFFF;
    font-size: 11.5px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 3px;
    letter-spacing: 0.03em;
  }

  .uepb-strip-label {
    font-size: 13px;
    font-weight: 500;
    color: #FFFFFF;
  }

  .uepb-strip-search {
    display: flex;
    align-items: center;
  }

  .uepb-search-box {
    background-color: #FFFFFF;
    border: 1px solid rgba(0, 0, 0, 0.2);
    border-radius: 4px;
    padding: 6px 12px;
    font-size: 13px;
    color: var(--text-primary);
    width: 270px;
    outline: none;
  }

  .uepb-search-box:focus {
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.4);
  }

  /* CONTAINER PRINCIPAL */
  .main-container {
    max-width: 1160px;
    margin: 0 auto;
    padding: 24px 20px 60px;
  }

  .status-message {
    background-color: #EFF6FF;
    border: 1px solid #BFDBFE;
    border-left: 4px solid #2563EB;
    border-radius: 4px;
    padding: 10px 14px;
    margin-bottom: 20px;
    font-size: 13.5px;
    color: #1E40AF;
  }

  .save-feedback-banner {
    background-color: var(--risk-low-bg);
    border: 1px solid var(--risk-low-border);
    border-left: 4px solid var(--risk-low-dot);
    border-radius: 4px;
    padding: 10px 14px;
    margin-bottom: 18px;
    font-size: 13.5px;
    color: var(--risk-low-text);
    font-weight: 600;
  }

  /* BLOCOS E PAINEIS */
  .panel-header-block {
    margin-bottom: 18px;
    padding-bottom: 10px;
    border-bottom: 2px solid var(--border-subtle);
  }

  .panel-title {
    font-size: 19px;
    font-weight: 700;
    color: var(--uepb-blue);
    margin: 0 0 4px;
    letter-spacing: -0.01em;
  }

  .panel-desc {
    font-size: 13.5px;
    color: var(--text-secondary);
    margin: 0;
  }

  .count-tag {
    font-size: 12px;
    font-weight: 600;
    color: var(--text-secondary);
    background-color: #E5E7EB;
    padding: 3px 8px;
    border-radius: 3px;
  }

  /* GRADE DE PROJETOS */
  .projects-cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 18px;
    margin-top: 8px;
  }

  .project-card {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-top: 3px solid var(--uepb-red);
    border-radius: 4px;
    padding: 18px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
    transition: border-color 0.15s, box-shadow 0.15s;
  }

  .project-card:hover {
    border-color: var(--border-strong);
    border-top-color: var(--uepb-red);
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.06);
  }

  .project-card-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
  }

  .team-code-tag {
    font-size: 11px;
    font-weight: 700;
    color: #FFFFFF;
    background-color: var(--uepb-blue);
    padding: 2px 7px;
    border-radius: 3px;
    letter-spacing: 0.04em;
  }

  .project-card-title {
    font-size: 17px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0;
  }

  .project-card-scope {
    font-size: 13.5px;
    color: var(--text-secondary);
    line-height: 1.5;
    margin: 0 0 12px;
  }

  .project-card-po-box {
    background-color: #F9FAFB;
    border: 1px solid var(--border-subtle);
    border-radius: 4px;
    padding: 8px 10px;
    font-size: 12.5px;
    color: var(--text-secondary);
    margin-bottom: 10px;
    line-height: 1.4;
  }

  .po-label {
    font-weight: 700;
    color: var(--uepb-red);
    margin-right: 4px;
  }

  .project-card-links-box {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 14px;
  }

  .card-shortcut-link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 600;
    color: var(--uepb-blue);
    background-color: #F0F4F8;
    border: 1px solid #D9E2EC;
    padding: 3px 8px;
    border-radius: 3px;
    text-decoration: none;
    transition: background-color 0.15s;
  }

  .card-shortcut-link:hover {
    background-color: #DBEAFE;
    color: #1E40AF;
  }

  .project-card-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: var(--text-muted);
    margin-bottom: 12px;
    padding-top: 10px;
    border-top: 1px solid var(--border-subtle);
  }

  .btn-open-matrix {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    width: 100%;
    padding: 8px 14px;
    background-color: var(--uepb-red);
    color: #FFFFFF;
    border: 1px solid var(--uepb-red);
    border-radius: 4px;
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    transition: background-color 0.15s;
  }

  .btn-open-matrix:hover {
    background-color: var(--uepb-red-hover);
    border-color: var(--uepb-red-hover);
    color: #FFFFFF;
  }

  /* BANNER DA EQUIPE */
  .team-banner {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-strong);
    border-top: 3px solid var(--uepb-red);
    border-radius: 4px;
    padding: 20px;
    margin-bottom: 24px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 16px;
  }

  .team-banner-left {
    flex: 1;
    min-width: 300px;
  }

  .breadcrumb-nav {
    margin-bottom: 12px;
  }

  .breadcrumb-back-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--uepb-blue);
    text-decoration: none;
    padding: 4px 10px;
    border-radius: 3px;
    background-color: #F0F4F8;
    border: 1px solid #D9E2EC;
    transition: background-color 0.15s;
  }

  .breadcrumb-back-link:hover {
    background-color: #DBEAFE;
    color: #1E40AF;
  }

  .team-banner-title {
    font-size: 21px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0 0 6px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .team-banner-desc {
    font-size: 14px;
    color: var(--text-secondary);
    line-height: 1.5;
    margin: 0 0 14px;
  }

  .team-members-box {
    background-color: #F9FAFB;
    border: 1px solid var(--border-subtle);
    border-radius: 4px;
    padding: 12px 14px;
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.6;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .member-row strong {
    color: var(--uepb-blue);
  }

  .team-external-links {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-top: 6px;
    padding-top: 8px;
    border-top: 1px solid var(--border-subtle);
  }

  .ext-link-btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 600;
    color: var(--uepb-red);
    background-color: #FFFFFF;
    border: 1px solid #FCA5A5;
    padding: 4px 10px;
    border-radius: 3px;
    text-decoration: none;
    transition: background-color 0.15s;
  }

  .ext-link-btn:hover {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    border-color: var(--uepb-red);
  }

  .team-banner-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
  }

  /* MATRIZ DE PROBABILIDADE X IMPACTO (5x5) */
  .matrix-wrapper {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-strong);
    border-radius: 4px;
    padding: 22px;
    margin-bottom: 24px;
  }

  .matrix-legend-bar {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
    margin: 10px 0 16px;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--text-secondary);
  }

  .matrix-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .legend-dot {
    width: 10px;
    height: 10px;
    border-radius: 2px;
    display: inline-block;
  }

  .dot-baixa {
    background-color: var(--risk-low-dot);
  }

  .dot-media {
    background-color: var(--risk-med-dot);
  }

  .dot-alta {
    background-color: var(--risk-high-dot);
  }

  .matrix-table-container {
    width: 100%;
    overflow-x: auto;
    padding: 4px 0;
  }

  table.matrix-grid {
    width: 100%;
    min-width: 760px;
    border-collapse: separate;
    border-spacing: 4px;
    table-layout: fixed;
    background: transparent;
  }

  .matrix-grid th.matrix-corner-header {
    background-color: #F3F4F6;
    color: var(--text-secondary);
    font-size: 11.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    text-align: center;
    vertical-align: middle;
    padding: 10px 8px;
    border: 1px solid var(--border-strong);
    border-radius: 3px;
    width: 110px;
  }

  .matrix-grid th.matrix-axis-x-title {
    background-color: var(--uepb-blue);
    color: #FFFFFF;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    text-align: center;
    padding: 10px 14px;
    border-radius: 3px;
  }

  .matrix-grid th.matrix-col-header {
    background-color: #F9FAFB;
    color: var(--uepb-blue);
    font-size: 12.5px;
    font-weight: 700;
    text-align: center;
    vertical-align: middle;
    padding: 10px 6px;
    border: 1px solid var(--border-strong);
    border-radius: 3px;
    width: 17.6%;
    line-height: 1.3;
  }

  .matrix-grid th.matrix-prob-label {
    background-color: #F9FAFB;
    color: var(--uepb-blue);
    font-size: 13.5px;
    font-weight: 700;
    text-align: center;
    vertical-align: middle;
    padding: 8px;
    border: 1px solid var(--border-strong);
    border-radius: 3px;
    width: 110px;
  }

  .matrix-grid td {
    height: auto;
    min-height: 76px;
    vertical-align: middle;
    text-align: center;
    padding: 6px;
    border-radius: 3px;
    box-sizing: border-box;
    overflow: visible;
  }

  .matrix-grid td.cell-baixa {
    background-color: var(--risk-low-bg) !important;
    border: 1px solid var(--risk-low-border) !important;
  }

  .matrix-grid td.cell-media {
    background-color: var(--risk-med-bg) !important;
    border: 1px solid var(--risk-med-border) !important;
  }

  .matrix-grid td.cell-alta {
    background-color: var(--risk-high-bg) !important;
    border: 1px solid var(--risk-high-border) !important;
  }

  .matrix-cell-content {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 56px;
    width: 100%;
    padding: 4px;
    box-sizing: border-box;
    overflow: visible;
  }

  .matrix-risk-tag {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 36px;
    height: 28px;
    padding: 2px 8px;
    background-color: #FFFFFF;
    color: var(--text-primary);
    border: 1.5px solid var(--text-primary);
    border-radius: 4px;
    font-size: 12.5px;
    font-weight: 700;
    text-decoration: none;
    line-height: 1;
    transition: background-color 0.15s, color 0.15s, border-color 0.15s;
    cursor: pointer;
  }

  .matrix-risk-tag:hover {
    background-color: var(--uepb-blue);
    color: #FFFFFF;
    border-color: var(--uepb-blue);
  }

  /* TABELA DE RISCOS (ESTILO ACADEMICO / FUNCIONAL) */
  .table-panel {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-strong);
    border-radius: 4px;
    padding: 22px;
    margin-bottom: 24px;
  }

  .table-panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--border-subtle);
  }

  .table-panel-actions {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    align-items: center;
  }

  .table-responsive {
    width: 100%;
    overflow-x: auto;
    border: 1px solid var(--border-strong);
    border-radius: 3px;
  }

  table.academic-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13.5px;
    background-color: var(--bg-surface);
  }

  table.academic-table th {
    background-color: #F3F4F6;
    color: var(--text-secondary);
    font-size: 11.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-strong);
    text-align: left;
  }

  table.academic-table td {
    padding: 8px 10px;
    border-bottom: 1px solid var(--border-subtle);
    vertical-align: top;
  }

  table.academic-table tr:hover td {
    background-color: #F9FAFB;
  }

  table.academic-table tr:target td {
    background-color: var(--risk-med-bg) !important;
  }

  .cell-input {
    width: 100%;
    background-color: #FFFFFF;
    border: 1px solid var(--border-subtle);
    border-radius: 3px;
    padding: 6px 8px;
    font-family: inherit;
    font-size: 13px;
    color: var(--text-primary);
    line-height: 1.4;
  }

  .cell-input:focus {
    border-color: var(--uepb-blue);
    outline: none;
    box-shadow: 0 0 0 1px var(--uepb-blue);
  }

  textarea.cell-input {
    resize: vertical;
    min-height: 44px;
  }

  select.select-criteria {
    width: 100%;
    background-color: #FFFFFF;
    border: 1px solid var(--border-subtle);
    border-radius: 3px;
    padding: 6px 8px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    cursor: pointer;
  }

  select.select-criteria:focus {
    border-color: var(--uepb-blue);
    outline: none;
    box-shadow: 0 0 0 1px var(--uepb-blue);
  }

  .level-badge {
    display: inline-block;
    font-size: 11.5px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 3px;
    text-align: center;
  }

  .badge-baixa {
    background-color: var(--risk-low-bg);
    color: var(--risk-low-text);
    border: 1px solid var(--risk-low-border);
  }

  .badge-media {
    background-color: var(--risk-med-bg);
    color: var(--risk-med-text);
    border: 1px solid var(--risk-med-border);
  }

  .badge-alta {
    background-color: var(--risk-high-bg);
    color: var(--risk-high-text);
    border: 1px solid var(--risk-high-border);
  }

  .btn-save-row {
    background-color: var(--risk-low-bg);
    color: var(--risk-low-text);
    border: 1px solid var(--risk-low-border);
    font-size: 12px;
    font-weight: 600;
    padding: 4px 8px;
    border-radius: 3px;
    cursor: pointer;
  }

  .btn-save-row:hover {
    background-color: #DCFCE7;
  }

  .btn-delete-row {
    background-color: var(--risk-high-bg);
    color: var(--risk-high-text);
    border: 1px solid var(--risk-high-border);
    font-size: 12px;
    font-weight: 600;
    padding: 4px 8px;
    border-radius: 3px;
    cursor: pointer;
  }

  .btn-delete-row:hover {
    background-color: #FEE2E2;
  }

  /* TABELAS DE REFERENCIA DIDATICA */
  .scales-section {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-strong);
    border-radius: 4px;
    padding: 22px;
    margin-bottom: 24px;
  }

  .scales-tables-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
    gap: 20px;
    margin-top: 14px;
  }

  .scale-table-title {
    font-size: 13.5px;
    font-weight: 700;
    color: var(--uepb-blue);
    margin: 0 0 8px;
  }

  table.reference-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12.5px;
    border: 1px solid var(--border-strong);
    background-color: var(--bg-surface);
  }

  table.reference-table th {
    background-color: #F3F4F6;
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    padding: 8px 10px;
    border-bottom: 1px solid var(--border-strong);
    text-align: left;
  }

  table.reference-table td {
    padding: 7px 10px;
    border-bottom: 1px solid var(--border-subtle);
    color: var(--text-secondary);
  }

  /* MODAL DE EXCLUSAO */
  .modal-backdrop {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    padding: 16px;
  }

  .modal-box {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-strong);
    border-radius: 4px;
    padding: 24px;
    max-width: 420px;
    width: 100%;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  }

  .modal-title {
    font-size: 16px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0 0 8px;
  }

  .modal-desc {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.5;
    margin-bottom: 18px;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .btn-danger-solid {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    border: 1px solid var(--uepb-red);
    border-radius: 3px;
    padding: 6px 14px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
  }

  .btn-danger-solid:hover {
    background-color: var(--uepb-red-hover);
  }

  /* RODA-PE INSTITUCIONAL UEPB */
  .uepb-footer {
    background-color: var(--uepb-blue);
    color: #FFFFFF;
    border-top: 4px solid var(--uepb-red);
    margin-top: 48px;
  }

  .uepb-footer-inner {
    max-width: 1160px;
    margin: 0 auto;
    padding: 28px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
    font-size: 13px;
    line-height: 1.6;
  }

  .uepb-footer-titles strong {
    font-size: 14px;
    letter-spacing: 0.02em;
    display: block;
    margin-bottom: 2px;
  }

  .uepb-footer-titles p {
    color: #CBD5E1;
    font-size: 12.5px;
  }

  .uepb-footer-tag {
    font-size: 12px;
    color: #CBD5E1;
    text-align: right;
  }

  @media print {
    .noprint, .uepb-top-bar, .uepb-red-strip, .table-panel-actions, .project-card-actions { display: none !important; }
    .main-container { max-width: 100%; padding: 0; }
    .team-banner, .matrix-wrapper, .table-panel, .scales-section {
      border: 1px solid #999;
      box-shadow: none;
      margin-bottom: 14px;
      padding: 10px;
    }
  }
`;

function generateHtml(turmaKey) {
  const isManha = (turmaKey === 'manha');
  const badgeLabel = isManha ? 'Turma da Manhã' : 'Turma da Noite';
  const repoName = isManha ? 'TaskManager-Manha' : 'TaskManager';
  const teamsObj = isManha ? TEAMS_MANHA : TEAMS_NOITE;
  const examplesObj = isManha ? EXAMPLES_MANHA : EXAMPLES_NOITE;
  const storagePrefix = isManha ? 'taskmanager_manha_' : 'taskmanager_noite_';

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Laboratório de Engenharia de Software I - UEPB - ${badgeLabel}</title>
<style>
${MASTER_CSS}
</style>
</head>
<body>

<!-- Barra de Topo Institucional (Acesso à Informação, Transparência, Ouvidoria) -->
<div class="uepb-top-bar noprint">
  <div class="uepb-top-bar-inner">
    <div class="uepb-top-bar-left">
      Universidade Estadual da Paraíba &middot; Campus VII &middot; CCT
    </div>
    <div class="uepb-top-bar-right">
      <a href="https://uepb.edu.br/acesso-a-informacao/" target="_blank" rel="noopener" class="uepb-top-link">Acesso à Informação</a>
      <a href="https://transparencia.uepb.edu.br/" target="_blank" rel="noopener" class="uepb-top-link">Transparência</a>
      <a href="https://ouvidoria.uepb.edu.br/" target="_blank" rel="noopener" class="uepb-top-link">Ouvidoria</a>
    </div>
  </div>
</div>

<!-- Cabeçalho Institucional com Logomarca UEPB -->
<header class="uepb-main-header">
  <div class="uepb-header-inner">
    <a href="index.html" class="uepb-brand">
      <svg class="uepb-brand-logo" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Logo UEPB">
        <path d="M50 8C48 20 40 28 40 40C40 52 50 58 50 68C50 58 60 52 60 40C60 28 52 20 50 8Z" fill="#a81a24"/>
        <path d="M38 25C34 32 30 38 30 46C30 55 37 62 44 65C38 58 36 50 38 42C39 36 41 30 38 25Z" fill="#c8232c"/>
        <path d="M62 25C66 32 70 38 70 46C70 55 63 62 56 65C62 58 64 50 62 42C61 36 59 30 62 25Z" fill="#88121a"/>
        <path d="M22 45C22 66 34 82 50 82C66 82 78 66 78 45" stroke="#a81a24" stroke-width="7" stroke-linecap="round"/>
      </svg>
      <div class="uepb-brand-titles">
        <span class="uepb-brand-acronym">UEPB</span>
        <span class="uepb-brand-fullname">Universidade Estadual da Paraíba</span>
      </div>
    </a>
    <nav class="uepb-nav noprint">
      <a href="index.html" class="uepb-nav-item active" id="btn-home-nav">Projetos</a>
      <a href="${isManha ? 'https://uepb-es-projetos.github.io/TaskManager/' : 'https://uepb-es-projetos.github.io/TaskManager-Manha/'}" class="uepb-nav-item" title="Alternar para a outra turma">${isManha ? 'Ir para Turma da Noite' : 'Ir para Turma da Manhã'}</a>
      <button id="btn-refresh" class="uepb-btn" onclick="fetchIssues(true)">Atualizar Dados</button>
      <button id="btn-new-risk-header" class="uepb-btn uepb-btn-primary" style="display:none;">+ Adicionar Risco</button>
    </nav>
  </div>
</header>

<!-- Faixa Vermelha Institucional com Campo de Filtro -->
<div class="uepb-red-strip noprint">
  <div class="uepb-strip-inner">
    <div class="uepb-strip-info">
      <span class="uepb-turma-pill">${badgeLabel}</span>
      <span class="uepb-strip-label">Laboratório de Engenharia de Software I &middot; Semestre 2026.2</span>
    </div>
    <div class="uepb-strip-search">
      <input type="text" id="uepb-search-input" class="uepb-search-box" placeholder="Filtrar projeto, PO ou equipe..." oninput="handleSearchFilter(this.value)">
    </div>
  </div>
</div>

<div class="main-container">
  <div id="status-bar" style="display:none;" class="status-message"></div>

  <!-- Conteudo Principal -->
  <main id="app-content"></main>
</div>

<!-- Rodapé Institucional UEPB -->
<footer class="uepb-footer">
  <div class="uepb-footer-inner">
    <div class="uepb-footer-titles">
      <strong>UNIVERSIDADE ESTADUAL DA PARAÍBA &middot; UEPB</strong>
      <p>Centro de Ciências e Tecnologia (CCT) &middot; Campus VII &middot; Patos-PB</p>
      <p>Laboratório de Engenharia de Software I &middot; Professora Rebeca Barbosa Lourenço</p>
    </div>
    <div class="uepb-footer-tag">
      ${badgeLabel} &middot; Semestre 2026.2
    </div>
  </div>
</footer>

<!-- Modal de Exclusao de Risco -->
<div id="delete-modal" class="modal-backdrop" style="display:none;" onclick="if(event.target===this) closeDeleteModal()" role="dialog" aria-modal="true" aria-labelledby="modal-delete-title">
  <div class="modal-box">
    <h3 class="modal-title" id="modal-delete-title">Remover Risco</h3>
    <div id="modal-delete-desc" class="modal-desc"></div>
    <div class="modal-actions">
      <button type="button" id="modal-btn-cancel" class="uepb-btn" onclick="closeDeleteModal()">Cancelar</button>
      <button type="button" id="modal-btn-confirm" class="btn-danger-solid" onclick="confirmDelete()">Remover da tela</button>
    </div>
  </div>
</div>

<script>
// CONFIGURAÇÕES EXCLUSIVAS DA TURMA
const TURMA_KEY = "${turmaKey}";
const TURMA_LABEL = "${badgeLabel}";
const STORAGE_PREFIX = "${storagePrefix}";

// EQUIPES E PROJETOS ACADÊMICOS
const TEAMS = ${JSON.stringify(teamsObj, null, 2)};

// EXEMPLOS DIDÁTICOS DE RISCOS
const DEFAULT_EXAMPLES = ${JSON.stringify(examplesObj, null, 2)};

// REGRAS DA MATRIZ (5x5)
const PROB_ROWS = ["90%", "70%", "50%", "30%", "10%"];
const IMP_COLS = ["Muito Baixo", "Baixo", "Moderado", "Alto", "Muito Alto"];

const MATRIX_LEVELS = {
  "90%": { "Muito Baixo": "Médio", "Baixo": "Médio", "Moderado": "Alto", "Alto": "Alto", "Muito Alto": "Alto" },
  "70%": { "Muito Baixo": "Baixo", "Baixo": "Médio", "Moderado": "Médio", "Alto": "Alto", "Muito Alto": "Alto" },
  "50%": { "Muito Baixo": "Baixo", "Baixo": "Baixo", "Moderado": "Médio", "Alto": "Alto", "Muito Alto": "Alto" },
  "30%": { "Muito Baixo": "Baixo", "Baixo": "Baixo", "Moderado": "Médio", "Alto": "Médio", "Muito Alto": "Alto" },
  "10%": { "Muito Baixo": "Baixo", "Baixo": "Baixo", "Moderado": "Baixo", "Alto": "Baixo", "Muito Alto": "Médio" }
};

// DONO E REPOSITÓRIO NO GITHUB
const REPO_INFO = { owner: "uepb-es-projetos", repo: "${repoName}" };

// FILTRO DE BUSCA GLOBAL
function handleSearchFilter(term) {
  const query = (term || "").toLowerCase().trim();
  const cards = document.querySelectorAll(".project-card");
  if (cards.length > 0) {
    cards.forEach(function(card) {
      const text = card.textContent.toLowerCase();
      if (!query || text.includes(query)) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  }
  const rows = document.querySelectorAll("#risks-tbody tr");
  if (rows.length > 0) {
    rows.forEach(function(row) {
      if (row.id === "empty-row") return;
      const text = row.textContent.toLowerCase();
      if (!query || text.includes(query)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  }
}


// PARSER DE ISSUES DO GITHUB
function parseIssueBody(bodyText) {
  const data = {};
  if (!bodyText || typeof bodyText !== "string") return data;
  const text = bodyText.replace(/\\r\\n/g, "\\n").replace(/\\r/g, "\\n");

  let sections = [];
  if (/(?:^|\\n)#{1,6}\\s+/.test(text)) {
    sections = text.split(/(?:^|\\n)#{1,6}\\s+/).filter(Boolean);
  } else {
    sections = text.split(/(?:^|\\n)(?=(?:[#*_\\-\\s]*)(?:Equipe|Time|Risco|Causa|Probabilidade|Impacto|Ação|Acao|Resposta|Responsável|Responsavel)\\b)/i).filter(Boolean);
  }

  sections.forEach(function(sec) {
    const lines = sec.trim().split("\\n");
    if (lines.length === 0) return;
    const firstLine = lines[0].trim();

    const match = firstLine.match(/^(?:[#*_\\-\\s]*)(Equipe|Time|Risco|Causa|Probabilidade|Impacto|Ação|Acao|Resposta|Responsável|Responsavel)[^:\\n]*[:\\s-]*(.*)$/i);
    let key = "";
    let content = "";

    if (match) {
      key = match[1].toLowerCase();
      const inlineVal = match[2].replace(/[*_#]/g, "").trim();
      const restVal = lines.slice(1).join("\\n").trim();
      content = inlineVal ? (inlineVal + (restVal ? "\\n" + restVal : "")) : restVal;
    } else {
      key = firstLine.toLowerCase().replace(/[*_#]/g, "").trim();
      content = lines.slice(1).join("\\n").trim();
    }

    if (key.includes("equipe") || key.includes("time")) {
      const m = (content || firstLine).match(/\\bE([1-5])\\b/i) || (content || firstLine).match(/E([1-5])/i);
      if (m) data.equipe = "E" + m[1];
    } else if (key.includes("risco") && !key.includes("resposta") && !key.includes("ação") && !key.includes("acao")) {
      data.risco = content;
    } else if (key.includes("causa")) {
      data.causaConsequencia = content;
    } else if (key.includes("probabilidade") || key.includes("chance")) {
      const m = (content || firstLine).match(/10%|30%|50%|70%|90%/);
      if (m) data.probabilidade = m[0];
    } else if (key.includes("impacto") || key.includes("gravidade")) {
      const full = (content + " " + firstLine).toLowerCase();
      if (/muito\\s*baixo/i.test(full)) data.impacto = "Muito Baixo";
      else if (/muito\\s*alto/i.test(full)) data.impacto = "Muito Alto";
      else if (/baixo/i.test(full)) data.impacto = "Baixo";
      else if (/moderado/i.test(full)) data.impacto = "Moderado";
      else if (/alto/i.test(full)) data.impacto = "Alto";
    } else if (key.includes("resposta") || key.includes("ação") || key.includes("acao") || key.includes("preventiva")) {
      data.resposta = content;
    } else if (key.includes("respons")) {
      data.responsavel = content;
    }
  });

  if (!data.equipe) {
    const m = text.match(/(?:equipe|time)[^\\n:]*[:\\s]+(E[1-5])/i) || text.match(/\\b(E[1-5])\\b/i);
    if (m) data.equipe = m[1].toUpperCase();
  }
  if (!data.probabilidade) {
    const m = text.match(/(?:probabilidade|chance)[^\\n:]*[:\\s]+(10%|30%|50%|70%|90%)/i) || text.match(/(10%|30%|50%|70%|90%)/);
    if (m) data.probabilidade = m[1];
  }
  if (!data.impacto) {
    const m = text.match(/(?:impacto|gravidade)[^\\n:]*[:\\s]+(muito\\s*baixo|muito\\s*alto|baixo|moderado|alto)/i);
    if (m) {
      const imp = m[1].toLowerCase();
      if (/muito\\s*baixo/.test(imp)) data.impacto = "Muito Baixo";
      else if (/muito\\s*alto/.test(imp)) data.impacto = "Muito Alto";
      else if (/baixo/.test(imp)) data.impacto = "Baixo";
      else if (/moderado/.test(imp)) data.impacto = "Moderado";
      else if (/alto/.test(imp)) data.impacto = "Alto";
    }
  }
  if (!data.risco) {
    const m = text.match(/(?:risco)[^\\n:]*[:\\s]+([^\\n]+)/i);
    if (m) data.risco = m[1].trim();
  }
  if (!data.causaConsequencia) {
    const m = text.match(/(?:causa[^\\n:]*|consequ[^\\n:]*)[:\\s]+([^\\n]+)/i);
    if (m) data.causaConsequencia = m[1].trim();
  }
  if (!data.resposta) {
    const m = text.match(/(?:resposta|ação|acao|preventiva)[^\\n:]*[:\\s]+([^\\n]+)/i);
    if (m) data.resposta = m[1].trim();
  }
  if (!data.responsavel) {
    const m = text.match(/(?:respons[^\\n:]*)[:\\s]+([^\\n]+)/i);
    if (m) data.responsavel = m[1].trim();
  }

  return data;
}

function formatRiskFromIssue(issue) {
  const parsed = parseIssueBody(issue.body);
  let teamKey = parsed.equipe;

  if (!teamKey && issue.title) {
    const m = issue.title.match(/\\[(E[1-5])\\]/i) || issue.title.match(/\\b(E[1-5])\\b/i);
    if (m) teamKey = m[1].toUpperCase();
  }

  if (!teamKey && issue.labels) {
    issue.labels.forEach(function(l) {
      const name = typeof l === 'string' ? l : l.name;
      const m = name.match(/E[1-5]/i);
      if (m) teamKey = m[0].toUpperCase();
    });
  }

  if (!teamKey) teamKey = "E1";

  const prob = parsed.probabilidade || "50%";
  const imp = parsed.impacto || "Moderado";
  let nivel = "Médio";
  if (MATRIX_LEVELS[prob] && MATRIX_LEVELS[prob][imp]) {
    nivel = MATRIX_LEVELS[prob][imp];
  }

  const cleanTitle = (issue.title || "").replace(/\\[E[1-5]\\]\\s*/i, "").trim();

  return {
    code: "R" + issue.number,
    issueNumber: issue.number,
    issueUrl: issue.html_url,
    teamKey: teamKey,
    risco: parsed.risco || cleanTitle || issue.title || "",
    causaConsequencia: parsed.causaConsequencia || "",
    probabilidade: prob,
    impacto: imp,
    nivel: nivel,
    resposta: parsed.resposta || "",
    responsavel: parsed.responsavel || (issue.user ? issue.user.login : ""),
    createdAt: issue.created_at
  };
}

let allRisks = [];

function getStorageKey(teamKey) {
  return STORAGE_PREFIX + "risks_" + teamKey;
}

function getTeamRisks(teamKey) {
  let deletedIssues = [];
  try {
    deletedIssues = JSON.parse(localStorage.getItem(STORAGE_PREFIX + "deleted_issues") || "[]");
  } catch (e) {}

  const fromGithub = allRisks
    .filter(function(r) {
      if (r.teamKey !== teamKey) return false;
      if (r.issueNumber && deletedIssues.includes(Number(r.issueNumber))) return false;
      return true;
    })
    .sort(function(a, b) { return new Date(a.createdAt) - new Date(b.createdAt); });

  let localRisks = [];
  const primaryKey = getStorageKey(teamKey);
  const localRaw = localStorage.getItem(primaryKey);

  if (localRaw) {
    try {
      const parsed = JSON.parse(localRaw);
      if (Array.isArray(parsed)) localRisks = parsed;
    } catch (e) {}
  }

  if (fromGithub.length > 0) {
    const result = fromGithub.map(function(ghRisk) {
      const localEdit = localRisks.find(function(lr) { return lr.issueNumber === ghRisk.issueNumber; });
      if (localEdit) {
        return Object.assign({}, ghRisk, {
          risco: localEdit.risco || ghRisk.risco,
          causaConsequencia: localEdit.causaConsequencia || ghRisk.causaConsequencia,
          probabilidade: localEdit.probabilidade || ghRisk.probabilidade,
          impacto: localEdit.impacto || ghRisk.impacto,
          nivel: localEdit.nivel || ghRisk.nivel,
          resposta: localEdit.resposta || ghRisk.resposta,
          responsavel: localEdit.responsavel || ghRisk.responsavel
        });
      }
      return Object.assign({}, ghRisk);
    });

    const extraLocal = localRisks.filter(function(lr) {
      return lr.isCustom === true && !lr.issueNumber;
    });
    extraLocal.forEach(function(el) { result.push(el); });

    return result.map(function(r, idx) {
      return Object.assign({}, r, { code: "R" + (idx + 1) });
    });
  }

  if (localRisks.length > 0) {
    return localRisks.map(function(r, idx) {
      return Object.assign({}, r, { code: "R" + (idx + 1) });
    });
  }

  const examples = DEFAULT_EXAMPLES[teamKey];
  if (examples && examples.length > 0) {
    return examples.map(function(ex, idx) {
      return Object.assign({}, ex, { code: "R" + (idx + 1) });
    });
  }

  return [];
}

function saveTeamRisks(teamKey, risks) {
  try {
    localStorage.setItem(getStorageKey(teamKey), JSON.stringify(risks));
  } catch (e) {}
}

function resetTeamRisks(teamKey) {
  localStorage.removeItem(getStorageKey(teamKey));
  localStorage.removeItem(STORAGE_PREFIX + "deleted_issues");
  renderApp();
}

function getTotalRisksCount() {
  let count = 0;
  Object.keys(TEAMS).forEach(function(teamKey) {
    count += getTeamRisks(teamKey).length;
  });
  return count;
}

async function fetchIssues(isManualClick) {
  const statusBar = document.getElementById("status-bar");
  if (isManualClick && statusBar) {
    statusBar.style.display = "block";
    statusBar.innerHTML = "Atualizando dados...";
  }

  try {
    const apiUrl = "https://api.github.com/repos/" + REPO_INFO.owner + "/" + REPO_INFO.repo + "/issues?state=open&per_page=100&_t=" + Date.now();
    const response = await fetch(apiUrl, { cache: "no-store" });

    if (response.ok) {
      const issues = await response.json();
      const riskIssues = issues.filter(function(issue) {
        return !issue.pull_request;
      });
      allRisks = riskIssues.map(formatRiskFromIssue);
    }
    if (statusBar) statusBar.style.display = "none";
    if (isManualClick) {
      showSaveFeedback("Dados atualizados com sucesso!");
    }
  } catch (error) {
    if (statusBar) statusBar.style.display = "none";
    if (isManualClick) {
      showSaveFeedback("Dados locais prontos e atualizados!");
    }
  } finally {
    if (statusBar && !isManualClick) {
      statusBar.style.display = "none";
    }
    renderApp();
  }
}

// ATUALIZAÇÃO DO CABEÇALHO E NAVEGAÇÃO
function updateHeaderNavigation(selectedTeam) {
  const btnHome = document.getElementById("btn-home-nav");
  const btnNewRisk = document.getElementById("btn-new-risk-header");

  if (btnHome) {
    if (selectedTeam) {
      btnHome.classList.remove("nav-btn-primary");
    } else {
      btnHome.classList.add("nav-btn-primary");
    }
  }

  if (btnNewRisk) {
    if (selectedTeam && TEAMS[selectedTeam]) {
      btnNewRisk.style.display = "inline-flex";
      btnNewRisk.onclick = function(e) {
        e.preventDefault();
        addNewRow(selectedTeam);
      };
    } else {
      btnNewRisk.style.display = "none";
    }
  }
}

// RENDERIZADOR PRINCIPAL DO APLICATIVO
function renderApp() {
  const params = new URLSearchParams(window.location.search);
  const selectedTeam = params.get("equipe") ? params.get("equipe").toUpperCase() : null;

  updateHeaderNavigation(selectedTeam);

  const appContent = document.getElementById("app-content");

  if (selectedTeam && TEAMS[selectedTeam]) {
    renderTeamView(selectedTeam, appContent);
  } else {
    renderHomeView(appContent);
  }
}

// TELA: LISTAGEM DE PROJETOS DA TURMA
function renderHomeView(container) {
  const totalProjects = Object.keys(TEAMS).length;

  let html = '';

  html += '<div class="panel-header-block">';
  html += '  <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">';
  html += '    <div>';
  html += '      <h2 class="panel-title">Projetos de Software da Turma</h2>';
  html += '      <p class="panel-desc">Selecione uma equipe para gerenciar os riscos de engenharia, probabilidade, impacto e planos de mitigação.</p>';
  html += '    </div>';
  html += '    <div class="noprint">';
  html += '      <span class="count-tag">Total: ' + totalProjects + ' equipes</span>';
  html += '    </div>';
  html += '  </div>';
  html += '</div>';

  html += '<div class="projects-cards-grid">';
  Object.keys(TEAMS).forEach(function(teamKey) {
    const team = TEAMS[teamKey];
    const teamRisks = getTeamRisks(teamKey);
    const count = teamRisks.length;

    html += '<div class="project-card">';
    html += '  <div class="project-card-top">';
    html += '    <div class="project-card-header">';
    html += '      <span class="team-code-tag">' + team.id + '</span>';
    html += '      <h3 class="project-card-title">' + team.name + '</h3>';
    html += '    </div>';
    html += '    <p class="project-card-scope">' + team.description + '</p>';
    html += '    <div class="project-card-po-box">';
    html += '      <span class="po-label">Product Owner:</span> <strong>' + team.po + '</strong>';
    html += '    </div>';
    if (team.prototipo || team.trello) {
      html += '    <div class="project-card-links-box">';
      if (team.prototipo) {
        const protoType = team.prototipo.includes("figma") ? "Figma" : (team.prototipo.includes("canva") ? "Canva" : "Protótipo");
        html += '      <a href="' + team.prototipo + '" target="_blank" rel="noopener" class="card-shortcut-link">Protótipo (' + protoType + ') &nearr;</a>';
      }
      if (team.trello) {
        const boardType = team.trello.includes("github") ? "GitHub Projects" : "Trello";
        html += '      <a href="' + team.trello + '" target="_blank" rel="noopener" class="card-shortcut-link">Quadro (' + boardType + ') &nearr;</a>';
      }
      html += '    </div>';
    }
    html += '  </div>';
    html += '  <div>';
    html += '    <div class="project-card-meta">';
    html += '      <span class="project-card-risks-count">Riscos cadastrados: <strong>' + count + '</strong></span>';
    html += '      <span class="text-muted">Fase: Planejamento</span>';
    html += '    </div>';
    html += '    <div class="project-card-actions noprint">';
    html += '      <a href="?equipe=' + team.id + '" class="btn-open-matrix">Abrir Matriz da Equipe &rarr;</a>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';
  });
  html += '</div>';

  container.innerHTML = html;
}

// TELA: PAINEL DA EQUIPE (MATRIZ + TABELA)
function renderTeamView(teamKey, container) {
  const team = TEAMS[teamKey];
  const teamRisks = getTeamRisks(teamKey);
  const examples = DEFAULT_EXAMPLES[teamKey] || [];
  const example = examples[0] || {};

  let html = '';

  // Barra de informacoes da equipe
  html += '<div class="team-banner">';
  html += '  <div class="team-banner-left">';
  html += '    <div class="breadcrumb-nav noprint">';
  html += '      <a href="index.html" class="breadcrumb-back-link">&larr; Voltar para Todos os Projetos</a>';
  html += '    </div>';
  html += '    <h2 class="team-banner-title">Projeto: ' + team.name + ' <span class="team-code-tag">' + team.id + '</span></h2>';
  html += '    <p class="team-banner-desc">' + team.description + '</p>';
  html += '    <div class="team-members-box">';
  html += '      <div class="member-row"><strong>Product Owner:</strong> <span>' + team.po + '</span></div>';
  html += '      <div class="member-row"><strong>Equipe de Engenharia:</strong> <span>' + team.integrantes + '</span></div>';
  if (team.prototipo || team.trello) {
    html += '      <div class="team-external-links">';
    if (team.prototipo) {
      const protoType = team.prototipo.includes("figma") ? "Figma" : (team.prototipo.includes("canva") ? "Canva" : "Protótipo");
      html += '        <a href="' + team.prototipo + '" target="_blank" rel="noopener" class="ext-link-btn">Acessar Protótipo (' + protoType + ') &nearr;</a>';
    }
    if (team.trello) {
      const boardType = team.trello.includes("github") ? "GitHub Projects" : "Trello";
      html += '        <a href="' + team.trello + '" target="_blank" rel="noopener" class="ext-link-btn">Acessar Quadro (' + boardType + ') &nearr;</a>';
    }
    html += '      </div>';
  }
  html += '    </div>';
  html += '  </div>';
  html += '  <div class="team-banner-right noprint">';
  html += '    <span class="count-tag">' + teamRisks.length + (teamRisks.length === 1 ? ' risco cadastrado' : ' riscos cadastrados') + '</span>';
  html += '    <button type="button" class="btn-action btn-action-primary" onclick="addNewRow(\\\'' + team.id + '\\\')">+ Adicionar Risco na Tabela</button>';
  html += '  </div>';
  html += '</div>';

  // Box de Exemplo Didatico para a Equipe (se houver)
  if (example.risco) {
    let exampleLevelClass = "cell-media";
    if (example.nivel === "Baixo") exampleLevelClass = "cell-baixa";
    if (example.nivel === "Alto") exampleLevelClass = "cell-alta";

    html += '<div class="example-ref-panel noprint">';
    html += '  <div class="example-ref-header">';
    html += '    <strong>Exemplo de risco para este projeto:</strong>';
    html += '  </div>';
    html += '  <table class="example-ref-table">';
    html += '    <tbody>';
    html += '      <tr>';
    html += '        <th style="width: 170px;">Risco:</th>';
    html += '        <td colspan="3">' + escapeHtml(example.risco) + '</td>';
    html += '      </tr>';
    html += '      <tr>';
    html += '        <th>Causa e consequência:</th>';
    html += '        <td colspan="3">' + escapeHtml(example.causaConsequencia) + '</td>';
    html += '      </tr>';
    html += '      <tr>';
    html += '        <th>Probabilidade:</th>';
    html += '        <td><strong>' + example.probabilidade + '</strong></td>';
    html += '        <th style="width: 130px;">Impacto:</th>';
    html += '        <td><strong>' + example.impacto + '</strong></td>';
    html += '      </tr>';
    html += '      <tr>';
    html += '        <th>Nível na matriz:</th>';
    html += '        <td><span class="matrix-chip-example ' + exampleLevelClass + '"><strong>' + example.nivel + '</strong></span></td>';
    html += '        <th>Responsável:</th>';
    html += '        <td>' + escapeHtml(example.responsavel) + '</td>';
    html += '      </tr>';
    html += '      <tr>';
    html += '        <th>Ação preventiva:</th>';
    html += '        <td colspan="3">' + escapeHtml(example.resposta) + '</td>';
    html += '      </tr>';
    html += '    </tbody>';
    html += '  </table>';
    html += '</div>';
  }

  // Matriz de Probabilidade x Impacto (5x5)
  html += '<div class="matrix-wrapper">';
  html += '  <div class="panel-header-block">';
  html += '    <h3 class="panel-title">Matriz de Probabilidade x Impacto</h3>';
  html += '    <p class="panel-desc">Visualização gráfica dos riscos da equipe ' + team.id + '. Os riscos se movem automaticamente conforme a probabilidade e o impacto definidos na tabela abaixo.</p>';
  html += '  </div>';
  html += '  <div class="matrix-legend-bar noprint">';
  html += '    <span class="matrix-legend-item"><span class="legend-dot dot-baixa"></span> Baixo Risco (Monitorar)</span>';
  html += '    <span class="matrix-legend-item"><span class="legend-dot dot-media"></span> Médio Risco (Ação preventiva)</span>';
  html += '    <span class="matrix-legend-item"><span class="legend-dot dot-alta"></span> Alto Risco (Prioridade máxima)</span>';
  html += '  </div>';
  html += '  <div class="matrix-table-container">';
  html += '    <table class="matrix-grid">';
  html += '      <thead>';
  html += '        <tr>';
  html += '          <th rowspan="2" class="matrix-corner-header">Probabilidade</th>';
  html += '          <th colspan="5" class="matrix-axis-x-title">Impacto (Gravidade para o Projeto)</th>';
  html += '        </tr>';
  html += '        <tr>';
  IMP_COLS.forEach(function(imp) {
    html += '          <th class="matrix-col-header">' + imp + '</th>';
  });
  html += '        </tr>';
  html += '      </thead>';
  html += '      <tbody>';

  PROB_ROWS.forEach(function(prob) {
    html += '        <tr>';
    html += '          <th class="matrix-prob-label">' + prob + '</th>';
    IMP_COLS.forEach(function(imp) {
      const level = MATRIX_LEVELS[prob][imp];
      let levelClass = "cell-media";
      if (level === "Baixo") levelClass = "cell-baixa";
      if (level === "Alto") levelClass = "cell-alta";

      const cellRisks = teamRisks.filter(function(r) {
        return r.probabilidade === prob && r.impacto === imp;
      });

      html += '          <td class="' + levelClass + '">';
      html += '            <div class="matrix-cell-content" id="cell-' + prob.replace('%', '') + '-' + imp.replace(/\\s+/g, '') + '">';
      cellRisks.forEach(function(r) {
        html += '<a href="#row-' + r.code + '" class="matrix-risk-tag" title="' + escapeHtml(r.code + ': ' + r.risco) + '"><strong>' + r.code + '</strong></a>';
      });
      html += '            </div>';
      html += '          </td>';
    });
    html += '        </tr>';
  });

  html += '      </tbody>';
  html += '    </table>';
  html += '  </div>';
  html += '</div>';

  // Tabela de Registro de Riscos
  html += '<div class="table-panel">';
  html += '  <div class="table-panel-header">';
  html += '    <div>';
  html += '      <h3 class="panel-title">Tabela de Riscos da Equipe</h3>';
  html += '      <p class="panel-desc">Cadastre quantos riscos forem necessários para o projeto (sem limite de quantidade). Preencha os campos e clique em Salvar Alterações.</p>';
  html += '    </div>';
  html += '    <div class="table-panel-actions noprint">';
  html += '      <button id="btn-save-team" class="btn-action btn-action-save" title="Salva os dados digitados na tabela">Salvar Alterações</button>';
  html += '      <button id="btn-add-row" class="btn-action btn-action-add">+ Adicionar Linha (Sem Limite)</button>';
  html += '      <button id="btn-reset-team" class="btn-action" title="Recarrega os dados salvos">Recarregar Dados</button>';
  html += '      <button onclick="window.print()" class="btn-action">Imprimir / Salvar PDF</button>';
  html += '    </div>';
  html += '  </div>';
  html += '  <div id="save-feedback" class="save-feedback-banner" style="display:none;"></div>';

  html += '  <div class="table-responsive">';
  html += '    <table class="academic-table" id="risks-table">';
  html += '      <thead>';
  html += '        <tr>';
  html += '          <th style="width: 50px; text-align: center;">ID</th>';
  html += '          <th style="min-width: 180px;">Risco</th>';
  html += '          <th style="min-width: 180px;">Causa e Consequência</th>';
  html += '          <th style="width: 120px;">Probabilidade</th>';
  html += '          <th style="width: 140px;">Impacto</th>';
  html += '          <th style="width: 85px; text-align: center;">Nível</th>';
  html += '          <th style="min-width: 170px;">Ação Planejada</th>';
  html += '          <th style="width: 130px;">Responsável</th>';
  html += '          <th style="width: 90px; text-align: center;" class="noprint">Ações</th>';
  html += '        </tr>';
  html += '      </thead>';
  html += '      <tbody id="risks-tbody">';

  if (teamRisks.length === 0) {
    html += '        <tr id="empty-row"><td colspan="9" style="text-align:center; padding: 24px; color: #6c757d;">';
    html += '          Nenhum risco adicionado ainda. Clique em <strong>+ Adicionar Linha</strong> para preencher os riscos da equipe (sem limite de quantidade) e clique em <strong>Salvar Alterações</strong>.';
    html += '        </td></tr>';
  } else {
    teamRisks.forEach(function(r) {
      html += renderRiskRowHtml(r);
    });
  }

  html += '      </tbody>';
  html += '    </table>';
  html += '  </div>';
  html += '</div>';

  // Tabelas de Referência Didática
  html += '<section class="scales-section">';
  html += '  <div class="panel-header-block">';
  html += '    <h3 class="panel-title">Como Avaliar a Probabilidade e o Impacto</h3>';
  html += '    <p class="panel-desc">Use as tabelas abaixo para ajudar a escolher a probabilidade e o impacto de cada risco antes de programar.</p>';
  html += '  </div>';
  html += '  <div class="scales-tables-grid">';
  html += '    <div>';
  html += '      <h4 class="scale-table-title">Tabela 1 - Chance de acontecer (Probabilidade)</h4>';
  html += '      <table class="reference-table">';
  html += '        <thead>';
  html += '          <tr>';
  html += '            <th style="width: 70px;">Chance</th>';
  html += '            <th style="width: 100px;">Nível</th>';
  html += '            <th>Quando escolher</th>';
  html += '          </tr>';
  html += '        </thead>';
  html += '        <tbody>';
  html += '          <tr>';
  html += '            <td><strong>10%</strong></td>';
  html += '            <td>Muito baixa</td>';
  html += '            <td>A equipe já sabe exatamente como fazer e quase não há chance de dar errado.</td>';
  html += '          </tr>';
  html += '          <tr>';
  html += '            <td><strong>30%</strong></td>';
  html += '            <td>Baixa</td>';
  html += '            <td>Podem surgir pequenas dúvidas, mas a equipe resolve facilmente durante a aula.</td>';
  html += '          </tr>';
  html += '          <tr>';
  html += '            <td><strong>50%</strong></td>';
  html += '            <td>Média</td>';
  html += '            <td>A equipe ainda tem incertezas sobre como programar ou integrar essa funcionalidade.</td>';
  html += '          </tr>';
  html += '          <tr>';
  html += '            <td><strong>70%</strong></td>';
  html += '            <td>Alta</td>';
  html += '            <td>Tarefa difícil, tecnologia pouco conhecida ou dependência de serviços externos.</td>';
  html += '          </tr>';
  html += '          <tr>';
  html += '            <td><strong>90%</strong></td>';
  html += '            <td>Muito alta</td>';
  html += '            <td>É quase certeza de que vai dar problema se nada for planejado com antecedência.</td>';
  html += '          </tr>';
  html += '        </tbody>';
  html += '      </table>';
  html += '    </div>';
  html += '    <div>';
  html += '      <h4 class="scale-table-title">Tabela 2 - Gravidade para o projeto (Impacto)</h4>';
  html += '      <table class="reference-table">';
  html += '        <thead>';
  html += '          <tr>';
  html += '            <th style="width: 100px;">Gravidade</th>';
  html += '            <th>O que acontece se o risco ocorrer</th>';
  html += '          </tr>';
  html += '        </thead>';
  html += '        <tbody>';
  html += '          <tr>';
  html += '            <td><strong>Muito Baixo</strong></td>';
  html += '            <td>Ajuste simples e rápido, sem atrapalhar o andamento do projeto.</td>';
  html += '          </tr>';
  html += '          <tr>';
  html += '            <td><strong>Baixo</strong></td>';
  html += '            <td>Pequeno retrabalho que a equipe resolve em poucas horas de desenvolvimento.</td>';
  html += '          </tr>';
  html += '          <tr>';
  html += '            <td><strong>Moderado</strong></td>';
  html += '            <td>Atrasa a entrega da funcionalidade em alguns dias ou exige mudar parte da tela.</td>';
  html += '          </tr>';
  html += '          <tr>';
  html += '            <td><strong>Alto</strong></td>';
  html += '            <td>Pode impedir a conclusão da entrega ou quebrar partes importantes do sistema.</td>';
  html += '          </tr>';
  html += '          <tr>';
  html += '            <td><strong>Muito Alto</strong></td>';
  html += '            <td>Inviabiliza a entrega ou compromete o funcionamento de todo o software da equipe.</td>';
  html += '          </tr>';
  html += '        </tbody>';
  html += '      </table>';
  html += '    </div>';
  html += '  </div>';
  html += '</section>';

  container.innerHTML = html;
  attachTableEventListeners(teamKey);
}

function renderRiskRowHtml(r) {
  let levelClass = "badge-media";
  if (r.nivel === "Baixo") levelClass = "badge-baixa";
  if (r.nivel === "Alto") levelClass = "badge-alta";

  let probOptions = '<option value="">Escolher</option>';
  PROB_ROWS.forEach(function(p) {
    const sel = (r.probabilidade === p) ? ' selected' : '';
    probOptions += '<option value="' + p + '"' + sel + '>' + p + '</option>';
  });

  let impOptions = '<option value="">Escolher</option>';
  IMP_COLS.forEach(function(i) {
    const sel = (r.impacto === i) ? ' selected' : '';
    impOptions += '<option value="' + i + '"' + sel + '>' + i + '</option>';
  });

  let actionsCol = '';
  actionsCol += '<button type="button" class="btn-save-row" data-code="' + r.code + '" title="Salvar alterações">Salvar</button> ';
  actionsCol += '<button type="button" class="btn-delete-row" data-code="' + r.code + '" data-issue="' + (r.issueNumber || '') + '" data-url="' + (r.issueUrl || '') + '" title="Excluir risco">Excluir</button>';

  let html = '';
  html += '<tr id="row-' + r.code + '" data-code="' + r.code + '" data-issue="' + (r.issueNumber || '') + '" data-url="' + (r.issueUrl || '') + '" data-custom="' + (r.isCustom ? 'true' : 'false') + '" data-created="' + (r.createdAt || '') + '">';
  html += '  <td style="text-align: center;"><strong>' + r.code + '</strong></td>';
  html += '  <td><textarea class="cell-input input-field" data-code="' + r.code + '" data-field="risco" rows="2" placeholder="Qual é o risco...">' + escapeHtml(r.risco) + '</textarea></td>';
  html += '  <td><textarea class="cell-input input-field" data-code="' + r.code + '" data-field="causaConsequencia" rows="2" placeholder="Por que pode acontecer e qual a consequência...">' + escapeHtml(r.causaConsequencia) + '</textarea></td>';
  html += '  <td><select class="select-criteria select-prob" data-code="' + r.code + '">' + probOptions + '</select></td>';
  html += '  <td><select class="select-criteria select-imp" data-code="' + r.code + '">' + impOptions + '</select></td>';
  html += '  <td style="text-align: center;"><span class="level-badge ' + levelClass + '" id="badge-' + r.code + '">' + (r.nivel || '-') + '</span></td>';
  html += '  <td><textarea class="cell-input input-field" data-code="' + r.code + '" data-field="resposta" rows="2" placeholder="O que fazer para evitar ou resolver...">' + escapeHtml(r.resposta) + '</textarea></td>';
  html += '  <td><input type="text" class="cell-input input-field" data-code="' + r.code + '" data-field="responsavel" value="' + escapeHtml(r.responsavel) + '" placeholder="Quem vai acompanhar..."></td>';
  html += '  <td class="noprint" style="text-align: center; white-space: nowrap;">' + actionsCol + '</td>';
  html += '</tr>';
  return html;
}

function addNewRow(teamKey) {
  manualSaveTeam(teamKey);
  const risks = getTeamRisks(teamKey);
  const nextNumber = risks.length + 1;
  const newCode = "R" + nextNumber;

  const newRisk = {
    code: newCode,
    teamKey: teamKey,
    isCustom: true,
    risco: "",
    causaConsequencia: "",
    probabilidade: "50%",
    impacto: "Moderado",
    nivel: "Médio",
    resposta: "",
    responsavel: "",
    createdAt: new Date().toISOString()
  };

  risks.push(newRisk);
  saveTeamRisks(teamKey, risks);
  renderApp();

  showSaveFeedback("Nova linha " + newCode + " adicionada! Não há limite de riscos. Preencha os campos e clique em 'Salvar Alterações'.");

  setTimeout(function() {
    const newRow = document.getElementById('row-' + newCode);
    if (newRow) {
      newRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const newRowInput = newRow.querySelector('[data-field="risco"]');
      if (newRowInput) {
        newRowInput.focus();
      }
    }
  }, 100);
}

function manualSaveTeam(teamKey) {
  const tbody = document.getElementById("risks-tbody");
  if (!tbody) return;

  const rows = tbody.querySelectorAll("tr[data-code]");
  const risks = [];

  rows.forEach(function(row, idx) {
    const code = "R" + (idx + 1);
    const issueNum = row.dataset.issue ? Number(row.dataset.issue) : undefined;
    const issueUrl = row.dataset.url || "";
    const isCustom = row.dataset.custom === "true";

    const riscoInput = row.querySelector('[data-field="risco"]');
    const causaInput = row.querySelector('[data-field="causaConsequencia"]');
    const probSelect = row.querySelector('.select-prob');
    const impSelect = row.querySelector('.select-imp');
    const respTextarea = row.querySelector('[data-field="resposta"]');
    const responsavelInput = row.querySelector('[data-field="responsavel"]');

    const prob = probSelect ? probSelect.value : "50%";
    const imp = impSelect ? impSelect.value : "Moderado";
    let nivel = "-";
    if (prob && imp && MATRIX_LEVELS[prob] && MATRIX_LEVELS[prob][imp]) {
      nivel = MATRIX_LEVELS[prob][imp];
    }

    risks.push({
      code: code,
      teamKey: teamKey,
      issueNumber: issueNum,
      issueUrl: issueUrl,
      isCustom: isCustom,
      risco: riscoInput ? riscoInput.value : "",
      causaConsequencia: causaInput ? causaInput.value : "",
      probabilidade: prob,
      impacto: imp,
      nivel: nivel,
      resposta: respTextarea ? respTextarea.value : "",
      responsavel: responsavelInput ? responsavelInput.value : "",
      createdAt: row.dataset.created || new Date().toISOString()
    });
  });

  saveTeamRisks(teamKey, risks);
  recalculateMatrix(teamKey);
  showSaveFeedback("Riscos salvos com sucesso!");
}

function showSaveFeedback(message) {
  const banner = document.getElementById("save-feedback");
  if (!banner) return;
  banner.style.display = "flex";
  banner.innerHTML = '<span>' + message + '</span><button type="button" style="background:none;border:none;cursor:pointer;font-size:16px;font-weight:bold;color:#0f5132;" onclick="this.parentElement.style.display=\\'none\\'">×</button>';

  clearTimeout(window.__saveTimeout);
  window.__saveTimeout = setTimeout(function() {
    const b = document.getElementById("save-feedback");
    if (b) b.style.display = "none";
  }, 4000);
}

function attachTableEventListeners(teamKey) {
  const tbody = document.getElementById("risks-tbody");
  if (!tbody) return;

  tbody.querySelectorAll(".input-field").forEach(function(input) {
    input.addEventListener("input", function() {
      const code = this.dataset.code;
      const field = this.dataset.field;
      const val = this.value;
      const risks = getTeamRisks(teamKey);
      const item = risks.find(function(r) { return r.code === code; });
      if (item) {
        item[field] = val;
        saveTeamRisks(teamKey, risks);
      }
    });
  });

  tbody.querySelectorAll(".select-prob, .select-imp").forEach(function(select) {
    select.addEventListener("change", function() {
      const code = this.dataset.code;
      onRiskCriteriaChange(code, teamKey);
    });
  });

  tbody.querySelectorAll(".btn-delete-row").forEach(function(btn) {
    btn.addEventListener("click", function() {
      const code = this.dataset.code;
      const issueNum = this.dataset.issue;
      const issueUrl = this.dataset.url;
      openDeleteModal(teamKey, code, issueNum, issueUrl);
    });
  });

  tbody.querySelectorAll(".btn-save-row").forEach(function(btn) {
    btn.addEventListener("click", function() {
      manualSaveTeam(teamKey);
      showSaveFeedback("Riscos salvos com sucesso!");
    });
  });

  const btnSave = document.getElementById("btn-save-team");
  if (btnSave) {
    btnSave.addEventListener("click", function() {
      manualSaveTeam(teamKey);
    });
  }

  const btnAdd = document.getElementById("btn-add-row");
  if (btnAdd) {
    btnAdd.addEventListener("click", function() {
      addNewRow(teamKey);
    });
  }

  const btnReset = document.getElementById("btn-reset-team");
  if (btnReset) {
    btnReset.addEventListener("click", function() {
      if (confirm("Deseja recarregar os dados padrão desta equipe? Alterações locais não salvas no repositório serão redefinidas.")) {
        resetTeamRisks(teamKey);
      }
    });
  }
}

function onRiskCriteriaChange(code, teamKey) {
  const row = document.getElementById("row-" + code);
  if (!row) return;

  const prob = row.querySelector(".select-prob").value;
  const imp = row.querySelector(".select-imp").value;
  const badge = document.getElementById("badge-" + code);

  let nivel = "-";
  let levelClass = "badge-media";

  if (prob && imp && MATRIX_LEVELS[prob] && MATRIX_LEVELS[prob][imp]) {
    nivel = MATRIX_LEVELS[prob][imp];
    if (nivel === "Baixo") levelClass = "badge-baixa";
    if (nivel === "Alto") levelClass = "badge-alta";
  }

  if (badge) {
    badge.textContent = nivel;
    badge.className = "level-badge " + levelClass;
  }

  const risks = getTeamRisks(teamKey);
  const item = risks.find(function(r) { return r.code === code; });
  if (item) {
    item.probabilidade = prob;
    item.impacto = imp;
    item.nivel = nivel;
    saveTeamRisks(teamKey, risks);
  }

  recalculateMatrix(teamKey);
}

function recalculateMatrix(teamKey) {
  const risks = getTeamRisks(teamKey);

  PROB_ROWS.forEach(function(prob) {
    IMP_COLS.forEach(function(imp) {
      const cellId = "cell-" + prob.replace('%', '') + '-' + imp.replace(/\\s+/g, '');
      const cell = document.getElementById(cellId);
      if (cell) {
        cell.innerHTML = "";
      }
    });
  });

  risks.forEach(function(r) {
    if (r.probabilidade && r.impacto) {
      const cellId = "cell-" + r.probabilidade.replace('%', '') + '-' + r.impacto.replace(/\\s+/g, '');
      const cell = document.getElementById(cellId);
      if (cell) {
        cell.innerHTML += '<a href="#row-' + r.code + '" class="matrix-risk-tag" title="' + escapeHtml(r.code + ': ' + r.risco) + '"><strong>' + r.code + '</strong></a>';
      }
    }
  });
}

let pendingDeleteCode = null;
let pendingDeleteTeamKey = null;
let pendingDeleteIssueNum = null;

function openDeleteModal(teamKey, code, issueNum, issueUrl) {
  pendingDeleteTeamKey = teamKey;
  pendingDeleteCode = code;
  pendingDeleteIssueNum = issueNum;

  const modal = document.getElementById("delete-modal");
  const title = document.getElementById("modal-delete-title");
  const desc = document.getElementById("modal-delete-desc");

  title.textContent = "Remover Risco " + code;
  desc.innerHTML = "Deseja remover o risco <strong>" + code + "</strong>? A linha será excluída e a matriz atualizada.";

  modal.style.display = "flex";
}

function closeDeleteModal() {
  const modal = document.getElementById("delete-modal");
  if (modal) modal.style.display = "none";
  pendingDeleteCode = null;
  pendingDeleteTeamKey = null;
  pendingDeleteIssueNum = null;
}

function confirmDelete() {
  if (!pendingDeleteCode || !pendingDeleteTeamKey) return;

  const teamKey = pendingDeleteTeamKey;
  const code = pendingDeleteCode;
  const issueNum = pendingDeleteIssueNum;

  if (issueNum) {
    let deletedIssues = [];
    try {
      deletedIssues = JSON.parse(localStorage.getItem(STORAGE_PREFIX + "deleted_issues") || "[]");
    } catch (e) {}
    if (!deletedIssues.includes(Number(issueNum))) {
      deletedIssues.push(Number(issueNum));
      localStorage.setItem(STORAGE_PREFIX + "deleted_issues", JSON.stringify(deletedIssues));
    }
  }

  let risks = getTeamRisks(teamKey);
  risks = risks.filter(function(r) { return r.code !== code; });
  saveTeamRisks(teamKey, risks);

  closeDeleteModal();
  renderApp();
  showSaveFeedback("Risco " + code + " removido com sucesso!");
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

window.addEventListener("DOMContentLoaded", function() {
  fetchIssues(false);
});
</script>

</body>
</html>`;
}

// Generate files
const htmlManha = generateHtml('manha');
const htmlNoite = generateHtml('noite');

fs.writeFileSync('index_manha.html', htmlManha, 'utf8');
fs.writeFileSync('index_noite.html', htmlNoite, 'utf8');

console.log('Successfully generated index_manha.html (' + htmlManha.length + ' bytes) and index_noite.html (' + htmlNoite.length + ' bytes)!');
