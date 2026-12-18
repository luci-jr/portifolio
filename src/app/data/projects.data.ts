import { Project } from '../core/models/project.model';

/**
 * ==============================================================================
 * BASE DE DADOS DOS PROJETOS (VITRINE DO PORTFÓLIO)
 * ==============================================================================
 * Projetos reais do desenvolvedor Lucivaldo Junior (@luci-jr no GitHub).
 * ==============================================================================
 */

export const PROJECTS_DATA: Project[] = [
  // ----------------------------------------------------------------------------
  // 🌐 PROJETOS FRONT-END
  // ----------------------------------------------------------------------------
  {
    id: 'comunidade-tech',
    title: 'Comunidade Tech',
    description:
      'Plataforma colaborativa concebida para orientar, centralizar e acelerar a jornada de quem está ingressando na área de Tecnologia da Informação.',
    category: 'frontend',
    tag: '🌐 FRONTEND / COMUNIDADE',
    techs: ['Angular 21+', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    imageUrl: 'comunidade-tech-preview.webp',
    liveUrl: 'https://comunidade.tech.lucivaldo.cloud/inicio',
    liveLabel: 'Acessar Plataforma 🌐',
    repoUrl: 'https://github.com/luci-jr/comunidade-tech',
  },

  // ----------------------------------------------------------------------------
  // ☕ PROJETOS BACKEND (APIS & ENGINES)
  // ----------------------------------------------------------------------------
  {
    id: 'desafio-jungle-game',
    title: 'Jungle Gaming (Apostas Concorrentes & iGaming)',
    description:
      'Serviço financeiro distribuído de alta concorrência para processamento de apostas iGaming em Go 1.26+ com Uber Fx, persistência ACID em PostgreSQL (Row-Level Locking & Triggers), mensageria AWS SQS FIFO e autenticação OIDC via Keycloak.',
    category: 'backend',
    tag: '☕ BACKEND / SISTEMAS CONCORRENTES & IGAMING',
    techs: ['Go 1.26+', 'Uber Fx', 'PostgreSQL 16', 'AWS SQS FIFO', 'Keycloak', 'Docker Compose'],
    imageUrl: 'jungle-cockpit.webp',
    repoUrl: 'https://github.com/luci-jr/desafio-jungle-game',
  },
  {
    id: 'retro-store',
    title: 'Retro Store (Inventário Arcade)',
    description:
      'Aplicação web de inventário retrô desenvolvida em Go (Golang) com arquitetura MVC, rotas HTTP nativas, banco relacional PostgreSQL e contêiner Docker.',
    category: 'backend',
    tag: '☕ BACKEND / GO MVC',
    techs: ['Go (Golang)', 'PostgreSQL', 'Docker', 'MVC Architecture', 'HTML5/CSS3'],
    imageUrl:
      'https://raw.githubusercontent.com/luci-jr/retro-store/main/images/retro-store-logo.png',
    repoUrl: 'https://github.com/luci-jr/retro-store',
  },
  {
    id: 'retro-bank',
    title: 'Retro Bank (Core Banking CLI)',
    description:
      'Simulador de core banking via terminal desenvolvido em Go. Focado na aplicação de conceitos de Orientação a Objetos, Structs, Interfaces e regras de negócio com concorrência.',
    category: 'backend',
    tag: '☕ BACKEND / GO CORE',
    techs: ['Go (Golang)', 'POO', 'Structs & Interfaces', 'Terminal CLI'],
    repoUrl: 'https://github.com/luci-jr/Retro-Bank',
  },
  {
    id: 'monitor-de-sites',
    title: 'Monitor de Sites & Uptime',
    description:
      'Monitor de resiliência e disponibilidade de serviços HTTP em Go com interface no terminal, requisições periódicas automatizadas, sistema de logs e persistência simples em arquivos.',
    category: 'backend',
    tag: '☕ BACKEND / CONCORRÊNCIA',
    techs: ['Go (Golang)', 'HTTP Client', 'Concurrency', 'File Logging'],
    repoUrl: 'https://github.com/luci-jr/Monitor-de-sites',
  },

  // ----------------------------------------------------------------------------
  // 🕹️ PROJETOS GAMER / GAME DEV
  // ----------------------------------------------------------------------------
  {
    id: 'egua-mano-gamer',
    title: 'Égua Mano Gamer (Go 2D Engine)',
    description:
      'Jogo arcade 2D de plataforma com física customizada (AABB), temática regional de Belém do Pará, arte pixel art 16-bit, arquitetura de game loops e compilação nativa para WebAssembly e Desktop a 60 FPS.',
    category: 'gamer',
    tag: '🕹️ GAME DEV / 2D ENGINE',
    techs: ['Go 1.22+', 'Ebitengine v2', 'Game Loops & Física', 'Multiplataforma (WASM/OS)'],
    imageUrl:
      'https://raw.githubusercontent.com/luci-jr/egua-mano_gamer/main/assets/screenshot_browser_desktop.png',
    liveUrl: 'https://luci-jr.github.io/egua-mano_gamer/',
    liveLabel: 'Jogar Agora 🕹️',
    repoUrl: 'https://github.com/luci-jr/egua-mano_gamer',
  },
  {
    id: 'colecao-retro',
    title: 'Coleção Retro (Arcade Organizer)',
    description:
      'Gerenciador e organizador de jogos clássicos desenvolvido para praticar os recursos modernos do Angular 19 (Signals e Control Flow), com tema retrô dark neon inspirado em fliperamas.',
    category: 'gamer',
    tag: '🕹️ GAMER / ANGULAR 19',
    techs: ['Angular 19', 'Signals', 'Control Flow', 'Arcade Neon UI'],
    imageUrl: 'https://raw.githubusercontent.com/luci-jr/colecao-retro/main/screenshot.png',
    repoUrl: 'https://github.com/luci-jr/colecao-retro',
  },

  // ----------------------------------------------------------------------------
  // 🐧 PROJETOS SYSOPS / CLOUD
  // ----------------------------------------------------------------------------
  {
    id: 'jarvas-aws-architecture',
    title: "Startup Jarva's (AWS Architecture)",
    description:
      'Solução AWS serverless para armazenamento seguro e escalável de documentos em plataforma SaaS, combinando autenticação, isolamento multi-tenant, acesso temporário e IaC.',
    category: 'sysops',
    tag: '🐧 SYSOPS / AWS CLOUD',
    techs: ['AWS Cloud', 'Serverless', 'S3 & IAM', 'IaC', 'Cloud Architecture'],
    imageUrl: 'https://github.com/user-attachments/assets/dc2e1360-263c-47af-b3fc-912f140d9fa7',
    repoUrl: 'https://github.com/luci-jr/jarvas-aws-architecture',
  },
  {
    id: 'jambu-core-open',
    title: 'Jambu Core (Open Source)',
    description:
      'A versão aberta da plataforma de engenharia de software e orquestração de copilotos autônomos em Go 1.22+ puro (<20MB de RAM), com protocolo MCP v3.1 nativo, squad de 10 especialistas e Web Console.',
    category: 'backend',
    tag: '☕ BACKEND & IA / AGENT PLATFORM & MCP',
    techs: ['Go 1.22+', 'MCP v3.1', 'LLM Agents', 'Clean Architecture', 'Web Console'],
    imageUrl: 'jambu-agent-framework.webp',
    repoUrl: 'https://github.com/luci-jr/jambu-core-open',
  },
  {
    id: 'jambu-duall-boot',
    title: 'Jambu Dual Boot',
    description:
      'Seletor de boot UEFI universal, seguro e estilizado em estética oriental Nanquim (Sumi-e) para Linux e Windows 10/11, com auto-discovery, Boot Guard e suíte de testes em VM QEMU.',
    category: 'sysops',
    tag: '🐧 SYSOPS / UEFI & BOOT GUARD',
    techs: ['rEFInd', 'Shell Script', 'UEFI / NVRAM', 'QEMU'],
    imageUrl: 'https://raw.githubusercontent.com/luci-jr/jambu-duall-boot/main/theme/jambu.png',
    repoUrl: 'https://github.com/luci-jr/jambu-duall-boot',
  },
  {
    id: 'amazon-connect-medsaude',
    title: 'Med+Saúde — Squad Grupo 6',
    description:
      'Solução de Contact Center omnichannel na AWS para operadora de saúde, integrando atendimento por voz (Polly pt-BR), chat inteligente (Amazon Lex V2 + Q in Connect), armazenamento seguro no S3 e portal simulador do Guia Médico em conformidade com a LGPD.',
    category: 'sysops',
    tag: '🐧 AWS CLOUD / CONTACT CENTER (GRUPO 6)',
    techs: ['Amazon Connect', 'Lex V2', 'Q in Connect', 'Amazon S3'],
    imageUrl:
      'https://raw.githubusercontent.com/luci-jr/amazon-connect-medsaude/main/public/images/banner-iara-oficial-v3.png',
    liveUrl: 'https://luci-jr.github.io/amazon-connect-medsaude/',
    liveLabel: 'Demo Online ↗',
    repoUrl: 'https://github.com/luci-jr/amazon-connect-medsaude',
  },
];
