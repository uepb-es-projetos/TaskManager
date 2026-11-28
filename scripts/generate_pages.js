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
     SISTEMA DE DESIGN ACADÊMICO - LABORATÓRIO DE ENGENHARIA DE SOFTWARE (UEPB)
     Design contemporâneo, limpo, de alta legibilidade e sem clichês de IA
     ========================================================================== */

  :root {
    --bg-page: #f8fafc;
    --bg-surface: #ffffff;
    --border-subtle: #e2e8f0;
    --border-hover: #cbd5e1;
    --text-primary: #0f172a;
    --text-secondary: #334155;
    --text-muted: #64748b;
    --brand-navy: #0f172a;
    --brand-blue: #2563eb;
    --brand-blue-hover: #1d4ed8;
    --brand-blue-subtle: #eff6ff;

    /* Cores de Risco Profissionais (Radix / Tailwind) */
    --baixo-bg: #f0fdf4;
    --baixo-border: #bbf7d0;
    --baixo-text: #166534;
    --baixo-dot: #22c55e;

    --medio-bg: #fefce8;
    --medio-border: #fef08a;
    --medio-text: #854d0e;
    --medio-dot: #eab308;

    --alto-bg: #fff1f2;
    --alto-border: #fecdd3;
    --alto-text: #9f1239;
    --alto-dot: #f43f5e;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background-color: var(--bg-page);
    color: var(--text-primary);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", "Helvetica Neue", Arial, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .site-wrapper {
    max-width: 1160px;
    margin: 0 auto;
    padding: 28px 20px 80px;
  }

  /* ==========================================================================
     CABECALHO INSTITUCIONAL
     ========================================================================== */
  header.institutional-header {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: 12px;
    padding: 24px 28px;
    margin-bottom: 24px;
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
  }

  .inst-top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 10px;
  }

  .inst-univ {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--text-muted);
  }

  .inst-semester {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 4px 12px;
    border-radius: 9999px;
    background-color: #f1f5f9;
    color: var(--text-secondary);
    border: 1px solid var(--border-subtle);
  }

  .inst-title {
    font-size: 24px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0 0 6px;
    letter-spacing: -0.025em;
    line-height: 1.25;
  }

  .inst-subtitle {
    font-size: 14px;
    color: var(--text-muted);
    margin: 0 0 18px;
    line-height: 1.5;
  }

  .nav-bar {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    align-items: center;
    padding-top: 16px;
    border-top: 1px solid #f1f5f9;
  }

  .nav-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 600;
    padding: 8px 14px;
    border-radius: 8px;
    border: 1px solid var(--border-subtle);
    background-color: var(--bg-surface);
    color: var(--text-secondary);
    text-decoration: none;
    cursor: pointer;
    transition: all 0.15s ease;
    line-height: 1.4;
  }

  .nav-btn:hover {
    background-color: #f8fafc;
    border-color: var(--border-hover);
    color: var(--text-primary);
    transform: translateY(-1px);
  }

  .nav-btn-primary {
    background-color: var(--brand-navy);
    border-color: var(--brand-navy);
    color: #ffffff;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
  }

  .nav-btn-primary:hover {
    background-color: #1e293b;
    border-color: #1e293b;
    color: #ffffff;
  }

  /* ==========================================================================
     ALERTAS E FEEDBACKS
     ========================================================================== */
  .status-message {
    background-color: var(--brand-blue-subtle);
    border: 1px solid #bfdbfe;
    border-left: 4px solid var(--brand-blue);
    border-radius: 8px;
    padding: 12px 16px;
    margin-bottom: 20px;
    font-size: 13.5px;
    color: #1e40af;
    font-weight: 500;
  }

  .save-feedback-banner {
    background-color: var(--baixo-bg);
    border: 1px solid var(--baixo-border);
    border-left: 4px solid var(--baixo-dot);
    border-radius: 8px;
    padding: 12px 16px;
    margin-bottom: 18px;
    font-size: 13.5px;
    color: var(--baixo-text);
    font-weight: 600;
  }

  /* ==========================================================================
     PAINEIS E CARDS DE SEÇÃO
     ========================================================================== */
  .home-panel, .team-banner, .matrix-wrapper, .table-panel, .example-ref-panel, .scales-section {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 24px;
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
  }

  .panel-header-block {
    margin-bottom: 18px;
  }

  .panel-title {
    font-size: 18px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0 0 4px;
    letter-spacing: -0.02em;
  }

  .panel-desc {
    font-size: 13.5px;
    color: var(--text-muted);
    margin: 0;
    line-height: 1.5;
  }

  .count-tag {
    display: inline-flex;
    align-items: center;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-secondary);
    background-color: #f1f5f9;
    padding: 4px 12px;
    border-radius: 9999px;
    border: 1px solid var(--border-subtle);
  }

  /* ==========================================================================
     GRID DE PROJETOS (TELA INICIAL)
     ========================================================================== */
  .projects-cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 20px;
    margin-top: 8px;
  }

  .project-card {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: 12px;
    padding: 22px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
  }

  .project-card:hover {
    border-color: var(--border-hover);
    transform: translateY(-3px);
    box-shadow: 0 12px 24px -6px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.03);
  }

  .project-card-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
  }

  .team-code-tag {
    font-size: 11px;
    font-weight: 800;
    color: #ffffff;
    background-color: var(--brand-navy);
    padding: 3px 8px;
    border-radius: 6px;
    letter-spacing: 0.05em;
    display: inline-block;
  }

  .project-card-title {
    font-size: 17px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0;
    letter-spacing: -0.015em;
  }

  .project-card-scope {
    font-size: 13.5px;
    color: var(--text-secondary);
    line-height: 1.55;
    margin: 0 0 14px;
  }

  .project-card-po-box {
    background-color: #f8fafc;
    border: 1px solid #f1f5f9;
    border-radius: 8px;
    padding: 8px 12px;
    font-size: 12px;
    color: var(--text-secondary);
    margin-bottom: 10px;
  }

  .po-label {
    font-weight: 700;
    color: var(--brand-navy);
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
    font-size: 11.5px;
    font-weight: 600;
    color: var(--text-secondary);
    background-color: #f1f5f9;
    border: 1px solid var(--border-subtle);
    padding: 3px 8px;
    border-radius: 6px;
    text-decoration: none;
    transition: all 0.15s ease;
  }

  .card-shortcut-link:hover {
    background-color: #e2e8f0;
    color: var(--brand-navy);
    border-color: var(--border-hover);
  }

  .project-card-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: var(--text-muted);
    margin-bottom: 14px;
    padding-top: 12px;
    border-top: 1px solid #f1f5f9;
  }

  .project-card-actions {
    display: flex;
  }

  .btn-open-matrix {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    width: 100%;
    padding: 9px 14px;
    background-color: var(--brand-blue-subtle);
    color: var(--brand-blue);
    border: 1px solid #dbeafe;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.15s ease;
  }

  .btn-open-matrix:hover {
    background-color: var(--brand-blue);
    color: #ffffff;
    border-color: var(--brand-blue);
    transform: translateY(-1px);
    box-shadow: 0 4px 10px rgba(37, 99, 235, 0.2);
  }

  /* ==========================================================================
     BANNER DA EQUIPE (TELA DO PROJETO)
     ========================================================================== */
  .team-banner {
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
    color: var(--text-secondary);
    text-decoration: none;
    padding: 6px 12px;
    border-radius: 6px;
    background-color: #f1f5f9;
    border: 1px solid var(--border-subtle);
    transition: all 0.15s ease;
  }

  .breadcrumb-back-link:hover {
    color: var(--brand-navy);
    background-color: #e2e8f0;
    border-color: var(--border-hover);
    transform: translateX(-2px);
  }

  .team-banner-title {
    font-size: 22px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0 0 6px;
    display: flex;
    align-items: center;
    gap: 10px;
    letter-spacing: -0.02em;
  }

  .team-banner-desc {
    font-size: 14px;
    color: var(--text-secondary);
    line-height: 1.55;
    margin: 0 0 14px;
  }

  .team-members-box {
    background-color: #f8fafc;
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    padding: 12px 16px;
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.6;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .member-row strong {
    color: var(--brand-navy);
  }

  .team-external-links {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-top: 6px;
    padding-top: 8px;
    border-top: 1px solid #e2e8f0;
  }

  .ext-link-btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 600;
    color: var(--brand-blue);
    background-color: #ffffff;
    border: 1px solid #bfdbfe;
    padding: 5px 12px;
    border-radius: 6px;
    text-decoration: none;
    transition: all 0.15s ease;
  }

  .ext-link-btn:hover {
    background-color: var(--brand-blue);
    color: #ffffff;
    border-color: var(--brand-blue);
  }

  .team-banner-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
  }

  .btn-action {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 600;
    padding: 8px 16px;
    border-radius: 8px;
    border: 1px solid var(--border-subtle);
    background-color: var(--bg-surface);
    color: var(--text-secondary);
    text-decoration: none;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .btn-action:hover {
    background-color: #f8fafc;
    border-color: var(--border-hover);
    transform: translateY(-1px);
  }

  .btn-action-primary {
    background-color: var(--brand-navy);
    border-color: var(--brand-navy);
    color: #ffffff;
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.1);
  }

  .btn-action-primary:hover {
    background-color: #1e293b;
    border-color: #1e293b;
    color: #ffffff;
  }

  .btn-action-save {
    background-color: #16a34a;
    border-color: #16a34a;
    color: #ffffff;
    box-shadow: 0 1px 3px rgba(22, 163, 74, 0.2);
  }

  .btn-action-save:hover {
    background-color: #15803d;
    border-color: #15803d;
    color: #ffffff;
  }

  .btn-action-add {
    background-color: var(--brand-blue-subtle);
    border-color: #bfdbfe;
    color: var(--brand-blue);
  }

  .btn-action-add:hover {
    background-color: #dbeafe;
    border-color: #93c5fd;
    color: #1d4ed8;
  }

  /* ==========================================================================
     BOX DE EXEMPLO DIDATICO
     ========================================================================== */
  .example-ref-panel {
    background-color: #f8fafc;
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    padding: 16px 20px;
  }

  .example-ref-header {
    font-size: 13px;
    font-weight: 700;
    color: var(--brand-navy);
    margin-bottom: 10px;
  }

  table.example-ref-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }

  table.example-ref-table th {
    text-align: left;
    padding: 6px 12px 6px 0;
    color: var(--text-muted);
    font-weight: 600;
    vertical-align: top;
  }

  table.example-ref-table td {
    padding: 6px 12px 6px 0;
    color: var(--text-primary);
  }

  .matrix-chip-example {
    display: inline-block;
    padding: 2px 8px;
    font-size: 11px;
    font-weight: 700;
    border-radius: 9999px;
  }

  /* ==========================================================================
     MATRIZ DE PROBABILIDADE X IMPACTO (5x5)
     ========================================================================== */
  .matrix-legend-bar {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    flex-wrap: wrap;
    gap: 18px;
    margin: 12px 0 18px;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--text-secondary);
  }

  .matrix-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 7px;
  }

  .legend-dot {
    width: 12px;
    height: 12px;
    border-radius: 9999px;
    display: inline-block;
  }

  .dot-baixa {
    background-color: var(--baixo-dot);
    box-shadow: 0 0 0 2px var(--baixo-border);
  }

  .dot-media {
    background-color: var(--medio-dot);
    box-shadow: 0 0 0 2px var(--medio-border);
  }

  .dot-alta {
    background-color: var(--alto-dot);
    box-shadow: 0 0 0 2px var(--alto-border);
  }

  .matrix-table-container {
    width: 100%;
    overflow-x: auto;
    padding: 4px 0 12px;
  }

  table.matrix-grid {
    width: 100%;
    min-width: 720px;
    max-width: 960px;
    margin: 0 auto;
    border-collapse: separate;
    border-spacing: 6px;
    table-layout: fixed;
    background: transparent;
  }

  .matrix-grid th.matrix-corner-header {
    background-color: #f8fafc;
    color: var(--text-muted);
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    text-align: center;
    vertical-align: middle;
    padding: 10px 8px;
    border: 1px solid var(--border-subtle);
    border-radius: 8px;
    width: 110px;
  }

  .matrix-grid th.matrix-axis-x-title {
    background-color: var(--brand-navy);
    color: #ffffff;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    text-align: center;
    padding: 10px 14px;
    border-radius: 8px;
  }

  .matrix-grid th.matrix-col-header {
    background-color: #f8fafc;
    color: var(--text-secondary);
    font-size: 12.5px;
    font-weight: 700;
    text-align: center;
    vertical-align: middle;
    padding: 10px 6px;
    border: 1px solid var(--border-subtle);
    border-radius: 8px;
    width: 17.6%;
    line-height: 1.3;
  }

  .matrix-grid th.matrix-prob-label {
    background-color: #f8fafc;
    color: var(--brand-navy);
    font-size: 14px;
    font-weight: 800;
    text-align: center;
    vertical-align: middle;
    padding: 8px;
    border: 1px solid var(--border-subtle);
    border-radius: 8px;
    width: 110px;
  }

  .matrix-grid td {
    height: auto;
    min-height: 76px;
    vertical-align: middle;
    text-align: center;
    padding: 6px;
    border-radius: 10px;
    box-sizing: border-box;
    overflow: visible;
    transition: all 0.15s ease;
  }

  .matrix-grid td:hover {
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
    transform: translateY(-1px);
  }

  .matrix-grid td.cell-baixa {
    background-color: var(--baixo-bg) !important;
    border: 1.5px solid var(--baixo-border) !important;
  }

  .matrix-grid td.cell-media {
    background-color: var(--medio-bg) !important;
    border: 1.5px solid var(--medio-border) !important;
  }

  .matrix-grid td.cell-alta {
    background-color: var(--alto-bg) !important;
    border: 1.5px solid var(--alto-border) !important;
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
    height: 30px;
    padding: 2px 8px;
    background-color: #ffffff;
    color: var(--brand-navy);
    border: 1.5px solid var(--brand-navy);
    border-radius: 6px;
    font-size: 12.5px;
    font-weight: 800;
    text-decoration: none;
    line-height: 1;
    box-shadow: 0 2px 4px rgba(15, 23, 42, 0.1);
    transition: all 0.15s ease;
    cursor: pointer;
  }

  .matrix-risk-tag:hover {
    background-color: var(--brand-navy);
    color: #ffffff;
    transform: translateY(-2px) scale(1.1);
    box-shadow: 0 4px 8px rgba(15, 23, 42, 0.25);
  }

  /* ==========================================================================
     TABELA DE RISCOS (ESTILO MODERNO LINEAR/NOTION)
     ========================================================================== */
  .table-panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px;
    margin-bottom: 16px;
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
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
  }

  table.academic-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13.5px;
    background-color: var(--bg-surface);
  }

  table.academic-table th {
    background-color: #f8fafc;
    color: var(--text-muted);
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 12px 14px;
    border-bottom: 1px solid var(--border-subtle);
    text-align: left;
  }

  table.academic-table td {
    padding: 10px 12px;
    border-bottom: 1px solid #f1f5f9;
    vertical-align: top;
  }

  table.academic-table tr:last-child td {
    border-bottom: none;
  }

  table.academic-table tr:hover td {
    background-color: #f8fafc;
  }

  table.academic-table tr:target td {
    background-color: var(--medio-bg) !important;
  }

  .cell-input {
    width: 100%;
    background-color: #f8fafc;
    border: 1px solid var(--border-subtle);
    border-radius: 6px;
    padding: 8px 10px;
    font-family: inherit;
    font-size: 13px;
    color: var(--text-primary);
    line-height: 1.45;
    transition: all 0.15s ease;
  }

  .cell-input:focus {
    background-color: #ffffff;
    border-color: var(--brand-blue);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
    outline: none;
  }

  textarea.cell-input {
    resize: vertical;
    min-height: 48px;
  }

  select.select-criteria {
    width: 100%;
    background-color: #f8fafc;
    border: 1px solid var(--border-subtle);
    border-radius: 6px;
    padding: 8px 10px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    cursor: pointer;
    transition: all 0.15s ease;
  }

  select.select-criteria:focus {
    background-color: #ffffff;
    border-color: var(--brand-blue);
    outline: none;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }

  .level-badge {
    display: inline-block;
    font-size: 11.5px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 9999px;
    text-align: center;
  }

  .badge-baixa {
    background-color: var(--baixo-bg);
    color: var(--baixo-text);
    border: 1px solid var(--baixo-border);
  }

  .badge-media {
    background-color: var(--medio-bg);
    color: var(--medio-text);
    border: 1px solid var(--medio-border);
  }

  .badge-alta {
    background-color: var(--alto-bg);
    color: var(--alto-text);
    border: 1px solid var(--alto-border);
  }

  .btn-save-row {
    background-color: var(--baixo-bg);
    color: var(--baixo-text);
    border: 1px solid var(--baixo-border);
    font-size: 12px;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .btn-save-row:hover {
    background-color: #dcfce7;
    border-color: #86efac;
    color: #14532d;
  }

  .btn-delete-row {
    background-color: var(--alto-bg);
    color: var(--alto-text);
    border: 1px solid var(--alto-border);
    font-size: 12px;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .btn-delete-row:hover {
    background-color: #ffe4e6;
    border-color: #fda4af;
    color: #881337;
  }

  /* ==========================================================================
     TABELAS DE ESCALAS DE REFERÊNCIA
     ========================================================================== */
  .scales-tables-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
    gap: 20px;
    margin-top: 14px;
  }

  .scale-table-title {
    font-size: 14px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0 0 10px;
  }

  table.reference-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    border: 1px solid var(--border-subtle);
    border-radius: 8px;
    overflow: hidden;
    background-color: var(--bg-surface);
  }

  table.reference-table th {
    background-color: #f8fafc;
    color: var(--text-muted);
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-subtle);
    text-align: left;
  }

  table.reference-table td {
    padding: 9px 12px;
    border-bottom: 1px solid #f1f5f9;
    vertical-align: top;
    color: var(--text-secondary);
  }

  table.reference-table tr:last-child td {
    border-bottom: none;
  }

  /* ==========================================================================
     MODAL DE EXCLUSÃO
     ========================================================================== */
  .modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(15, 23, 42, 0.45);
    backdrop-filter: blur(4px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    padding: 16px;
  }

  .modal-box {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: 12px;
    padding: 24px;
    max-width: 440px;
    width: 100%;
    box-shadow: 0 20px 25px -5px rgba(15, 23, 42, 0.15), 0 8px 10px -6px rgba(15, 23, 42, 0.1);
  }

  .modal-title {
    font-size: 17px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0 0 8px;
  }

  .modal-desc {
    font-size: 13.5px;
    color: var(--text-secondary);
    line-height: 1.5;
    margin-bottom: 20px;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }

  .btn-danger-solid {
    background-color: #e11d48;
    color: #ffffff;
    border: 1px solid #e11d48;
    border-radius: 8px;
    padding: 8px 16px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .btn-danger-solid:hover {
    background-color: #be123c;
    border-color: #be123c;
  }

  /* ==========================================================================
     RODAPÉ INSTITUCIONAL
     ========================================================================== */
  footer.site-footer {
    margin-top: 48px;
    padding-top: 24px;
    border-top: 1px solid var(--border-subtle);
    text-align: center;
    font-size: 12.5px;
    color: var(--text-muted);
    line-height: 1.6;
  }

  /* ==========================================================================
     IMPRESSÃO
     ========================================================================== */
  @media print {
    .noprint, .nav-bar, .table-panel-actions, .project-card-actions { display: none !important; }
    .site-wrapper { max-width: 100%; padding: 0; }
    .home-panel, .team-banner, .matrix-wrapper, .table-panel, .scales-section {
      border: 1px solid #cbd5e1;
      box-shadow: none;
      margin-bottom: 16px;
      padding: 12px;
    }
    .cell-input { border: none !important; background: transparent !important; padding: 0 !important; }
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
<title>Laboratório de Engenharia de Software I - ${badgeLabel}</title>
<style>
${MASTER_CSS}
</style>
</head>
<body>

<div class="site-wrapper">
  <!-- Cabecalho Institucional Academico -->
  <header class="institutional-header">
    <div class="inst-top-bar">
      <span class="inst-univ">UEPB &middot; Laboratório de Engenharia de Software I</span>
      <span class="inst-semester" id="inst-badge">${badgeLabel}</span>
    </div>
    <h1 class="inst-title">Painel de Gestão e Matriz de Riscos</h1>
    <p class="inst-subtitle" id="inst-subtitle">
      Acompanhamento contínuo de incertezas, impacto e planos de mitigação dos projetos acadêmicos
    </p>
    <nav class="nav-bar noprint" id="main-nav-bar">
      <a href="index.html" class="nav-btn nav-btn-primary" id="btn-home-nav">Ver Todos os Projetos</a>
      <button id="btn-refresh" class="nav-btn" title="Recarregar dados" onclick="fetchIssues(true)">Atualizar Dados</button>
      <button id="btn-new-risk-header" class="nav-btn nav-btn-primary" style="display:none;">+ Adicionar Risco na Tabela</button>
    </nav>
  </header>

  <div id="status-bar" style="display:none;" class="status-message"></div>

  <!-- Conteudo Principal -->
  <main id="app-content"></main>

  <!-- Rodape Institucional -->
  <footer class="site-footer">
    <div>
      UNIVERSIDADE ESTADUAL DA PARAÍBA (UEPB)
    </div>
    <div>
      Laboratório de Engenharia de Software I · ${badgeLabel}
    </div>
  </footer>
</div>

<!-- Modal de Exclusao de Risco -->
<div id="delete-modal" class="modal-backdrop" style="display:none;" onclick="if(event.target===this) closeDeleteModal()" role="dialog" aria-modal="true" aria-labelledby="modal-delete-title">
  <div class="modal-box">
    <h3 class="modal-title" id="modal-delete-title">Remover Risco</h3>
    <div id="modal-delete-desc" class="modal-desc"></div>
    <div class="modal-actions">
      <button type="button" id="modal-btn-cancel" class="nav-btn" onclick="closeDeleteModal()">Cancelar</button>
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
