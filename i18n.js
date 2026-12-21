/* ==========================================================================
   Lucivaldo Junior — Portfólio: Módulo de Internacionalização (PT-BR / EN)
   Tradução completa 1:1 de Header, Hero, Minha História, Filtros, 11 Cards,
   Seções, Sidebar e Rodapé com cache PT-BR fiel e persistência em localStorage.
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'portfolio_lang';

  const EN_TEXT = {
    docTitle: 'Lucivaldo Junior - Portfolio - Software Developer',
    metaDesc: 'Portfolio of Lucivaldo Junior — Front-end (Angular), Back-end (Java/Go), SysOps and Game Dev.',
    navMenuLabel: 'MENU',
    brandTag: 'PORTFOLIO',
    homeLabel: 'HOME',
    heroTitleHtml: 'From Kitchen Chef to Software Developer: building <span class="highlight-tech">systems</span>, <span class="highlight-tech">infrastructure</span> and <span class="nowrap-end"><span class="highlight-tech">AI</span>.</span>',
    metaLabels: [
      '<span class="key-symbol">&gt;</span> ROLE:',
      '<span class="key-symbol">&gt;</span> CITY:',
      '<span class="key-symbol">&gt;</span> AGE:',
      '<span class="key-symbol">&gt;</span> WORK MODEL:',
      '<span class="key-symbol">&gt;</span> STATUS:'
    ],
    metaVals: [
      'Developer',
      'Belém, Pará, Brazil 📍',
      '39 years old',
      'Remote • Hybrid',
      '<span class="bio-pulse-dot"></span> AVAILABLE'
    ],
    cvBtn: 'DOWNLOAD RESUME (PDF)',
    heroDescHtml: `
      <p class="hero-desc-p">
        My career is defined by a strategic transition into Technology, backed by <strong class="highlight-tech">over 15 years of leadership in high-pressure operational environments as a Head Chef</strong>. That background forged critical skills for mission-critical software engineering: <span class="desc-pill">resilience under pressure</span>, <span class="desc-pill">strict discipline</span>, <span class="desc-pill">agile crisis management</span> and relentless focus on high-quality, on-time deliveries.
      </p>
      <p class="hero-desc-p">
        Today, I work as a <strong class="highlight-tech">Back-end &amp; SysOps/DevOps Developer</strong>, combining high-concurrency microservices and distributed systems with workflow automation, cloud orchestration and modern web interfaces. I have hands-on experience with <strong class="highlight-tech">Java 21 (Spring Boot 3)</strong> and <strong class="highlight-tech">Go (Golang)</strong>, containers and clusters with <strong class="highlight-tech">Docker &amp; Swarm</strong>, secure routing with <strong class="highlight-tech">Traefik</strong>, <strong class="highlight-tech">AWS</strong> cloud, relational persistence (<strong class="highlight-tech">PostgreSQL</strong> with ACID isolation and <strong class="highlight-tech">Oracle DB</strong>), plus reactive front-ends with <strong class="highlight-tech">Angular 21+ &amp; TypeScript</strong>.
      </p>
    `,
    sections: {
      sobre: {
        title: '<span class="glow">&gt;</span> MY STORY',
        subtitle: 'From high-pressure leadership in fine dining to software engineering: operational resilience, discipline and fault-tolerant code.'
      },
      projetos: {
        title: '<span class="glow">&gt;</span> PROJECT SHOWCASE',
        subtitle: 'A curated selection of applications, microservices and hands-on engineering studies built to solve real problems.'
      },
      stacks: {
        title: '<span class="glow">&gt;</span> TECHNOLOGIES &amp; TOOLS',
        subtitle: 'Languages, frameworks and infrastructure tools I have been building and evolving with over time.'
      },
      experiencias: {
        title: '<span class="glow">&gt;</span> PROFESSIONAL EXPERIENCE',
        subtitle: 'Real corporate experience, applied software engineering, CI/CD pipelines and production operations.'
      },
      formacoes: {
        title: '<span class="glow">&gt;</span> COURSES &amp; EVENTS',
        subtitle: 'Intensive cloud immersion programs, hands-on certifications and active participation in tech communities.'
      },
      contato: {
        title: '<span class="glow">&gt;</span> CONTACT',
        subtitle: 'Have a project in mind, looking for consulting or want to chat about new opportunities?'
      }
    },
    filters: {
      all: '⚡ ALL',
      frontend: '🌐 FRONT-END',
      backend: '☕ BACKEND',
      sysops: '🐧 SYSOPS',
      gamer: '🕹️ GAMER'
    },
    projects: [
      {
        tag: '🌐 FRONTEND / COMMUNITY',
        title: 'Comunidade Tech',
        desc: 'Complete collaborative platform designed to guide, centralize and accelerate the journey of newcomers entering the Information Technology field.',
        actions: ['Open Platform 🌐', 'GitHub ↗']
      },
      {
        tag: '☕ BACKEND / CONCURRENT SYSTEMS & IGAMING',
        title: 'Jungle Gaming (Concurrent Wagering & iGaming)',
        desc: 'High-concurrency distributed financial service for iGaming bet processing built in Go 1.26+ with Uber Fx, ACID persistence in PostgreSQL (Row-Level Locking & Triggers), AWS SQS FIFO messaging and OIDC auth via Keycloak.',
        actions: ['GitHub ↗']
      },
      {
        tag: '☕ BACKEND / GO MVC',
        title: 'Retro Store (Arcade Inventory)',
        desc: 'Retro inventory web application built in Go (Golang) with MVC architecture, native HTTP routing, PostgreSQL relational database and Docker containerization.',
        actions: ['GitHub ↗']
      },
      {
        tag: '☕ BACKEND / GO CORE',
        title: 'Retro Bank (Core Banking CLI)',
        desc: 'Terminal core-banking simulator built in Go, focused on applying Object-Oriented concepts, Structs, Interfaces and business rules with concurrency.',
        actions: ['GitHub ↗']
      },
      {
        tag: '☕ BACKEND / CONCURRENCY',
        title: 'Website Monitor & Uptime',
        desc: 'HTTP service resilience and uptime monitor in Go with a terminal dashboard, automated periodic checks, structured logging and lightweight file persistence.',
        actions: ['GitHub ↗']
      },
      {
        tag: '🕹️ GAMER / WASM',
        title: 'Égua Mano Gamer (WASM)',
        desc: '2D retro arcade platformer with custom physics, cultural theme inspired by Belém do Pará, 16-bit pixel art and native compilation to WebAssembly at 60 FPS in the browser.',
        actions: ['Play Now 🕹️', 'GitHub ↗']
      },
      {
        tag: '🕹️ GAMER / ANGULAR 19',
        title: 'Coleção Retro (Arcade Organizer)',
        desc: 'Classic game manager and organizer built to practice modern Angular 19 features (Signals and Control Flow), styled with a dark neon arcade theme.',
        actions: ['GitHub ↗']
      },
      {
        tag: '🐧 SYSOPS / AWS CLOUD',
        title: "Startup Jarva's (AWS Architecture)",
        desc: 'Serverless AWS solution for secure, scalable SaaS document storage combining authentication, multi-tenant isolation, temporary access and Infrastructure as Code.',
        actions: ['GitHub: AWS IaC ↗']
      },
      {
        tag: '☕ BACKEND & AI / AGENT PLATFORM & MCP',
        title: 'Jambu Core (Open Source)',
        desc: 'Open-source edition of the software engineering and autonomous agent orchestration platform in pure Go 1.22+ (<20MB RAM), implementing native MCP v3.1, a 10-specialist AI squad and an embedded Web Console via go:embed.',
        actions: ['GitHub: Jambu Open ↗']
      },
      {
        tag: '🐧 SYSOPS / UEFI & BOOT GUARD',
        title: 'Jambu Dual Boot',
        desc: 'Universal, safe Sumi-e ink-themed UEFI boot selector for Linux and Windows 10/11 featuring auto-discovery, Boot Guard and a QEMU VM test suite.',
        actions: ['GitHub ↗']
      },
      {
        tag: '🐧 AWS CLOUD / CONTACT CENTER (GROUP 6)',
        title: 'Med+Saúde — Squad Group 6',
        desc: 'Omnichannel AWS Contact Center solution for a healthcare provider, integrating voice (Polly pt-BR), smart chat (Amazon Lex V2 + Q in Connect), secure S3 storage and an LGPD-compliant Medical Guide simulator portal.',
        actions: ['Live Demo ↗', 'GitHub ↗']
      }
    ],
    aboutBadge: 'STORY &amp; PURPOSE',
    aboutHighlight: 'WHERE I CAME FROM &amp; WHERE I AM',
    aboutPeriod: 'SINCE 2002',
    aboutBodyHtml: `
      <p>
        My connection with technology began in the early 2000s. Between <strong>2002 and 2006</strong>, I worked at <strong>Interconect</strong> as an <strong>IT &amp; Network Technician</strong>. That was my grassroots computing school: hardware assembly, diagnostics of motherboards, memory and peripherals, and structured wired LAN networks over TCP/IP — learning from the ground up how hardware and operating systems communicate.
      </p>
      <p>
        Later, I built a solid 15+ year career (<strong>2006 to 2023</strong>) in professional gastronomy as a <strong>Cook and Head Chef</strong>. Leading brigades in high-demand kitchens, serving hundreds of simultaneous orders with zero tolerance for failure, forged rare skills that translate directly into software engineering: <strong>resilience under extreme pressure</strong>, <strong>emotional intelligence</strong>, <strong>agile incident management</strong> and the methodical discipline of <em>mise en place</em> (which I now apply to API design, architecture and Clean Code).
      </p>
      <p>
        In <strong>2023</strong>, I launched my <strong>career transition into technology</strong> with deep immersion in back-end, cloud and DevOps: I graduated from the intensive <strong>AWS re/Start program (300h)</strong>, became an active member of the tech community (<strong>AWS User Group Belém</strong>) and completed over 600 hours of hands-on training in microservices and cloud computing. Today, I focus on building APIs and microservices in <strong>Java 21 (Spring Boot 3)</strong> and <strong>Go (Golang 1.22+)</strong>, orchestrating containers with <strong>Docker Swarm</strong> on <strong>AWS</strong> and crafting reactive interfaces with <strong>Angular 21 &amp; TypeScript</strong>.
      </p>
      <p>
        I am in <strong>constant evolution as a developer</strong>, combining study discipline and continuous practice to build a solid engineering foundation across <strong>software architecture</strong>, <strong>RESTful APIs</strong>, <strong>database modeling</strong>, <strong>AWS Cloud</strong> and <strong>Artificial Intelligence (AI)</strong> solutions.
      </p>
      <p>
        As I advance, I build <strong>practical and experimental projects</strong> to validate hypotheses, test concepts in real environments and grow my engineering maturity. Right now, my primary focus is <strong>Back-end development</strong> with <strong>Java 21 (Spring Boot 3)</strong>, <strong>Go (Golang)</strong>, databases, <strong>cloud</strong> and <strong>automation</strong>.
      </p>
    `,
    footerHtml: '© 2026 <a href="https://github.com/luci-jr" target="_blank" rel="noopener noreferrer" class="footer-author-link" title="Visit Lucivaldo Junior GitHub">Lucivaldo Junior</a> — Built with Angular 21, TypeScript &amp; Go | Belém do Pará - Brazil',
    sidebar: {
      collapse: 'COLLAPSE',
      role: 'BACK-END &amp; SYSOPS DEVELOPER',
      links: [
        'My Story',
        'Project Showcase',
        'Technologies &amp; Tools',
        'Professional Experience',
        'Courses &amp; Events',
        'Contact'
      ],
      footer: 'AVAILABLE FOR PROJECTS • BELÉM-PA, BR 📍'
    }
  };

  const ptCache = {};

  function captureOriginalPt() {
    if (ptCache.captured) return;
    ptCache.docTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    ptCache.metaDesc = metaDesc ? metaDesc.getAttribute('content') : '';

    const getText = (sel) => document.querySelector(sel)?.textContent ?? null;
    const getHtml = (sel) => document.querySelector(sel)?.innerHTML ?? null;

    ptCache.navMenuLabel = getText('.nav-menu-label');
    ptCache.brandTag = getText('.brand-portfolio-tag');
    ptCache.homeLabel = getText('.home-label');
    ptCache.heroTitleHtml = getHtml('#heroTitle');
    ptCache.heroDescHtml = getHtml('#heroDesc');
    ptCache.metaLabels = Array.from(document.querySelectorAll('.avatar-quick-meta .meta-label')).map((el) => el.innerHTML);
    ptCache.metaVals = Array.from(document.querySelectorAll('.avatar-quick-meta .meta-val')).map((el) => el.innerHTML);
    ptCache.cvHero = getText('.hero-cv-download-btn span');
    ptCache.cvSidebar = getText('.sidebar-cv-btn span');

    ptCache.sections = {};
    ['sobre', 'projetos', 'stacks', 'experiencias', 'formacoes', 'contato'].forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      ptCache.sections[id] = {
        title: sec.querySelector('.section-title')?.innerHTML || '',
        subtitle: sec.querySelector('.section-subtitle')?.textContent || ''
      };
    });

    ptCache.filters = {};
    document.querySelectorAll('.project-filters .filter-btn').forEach((btn) => {
      ptCache.filters[btn.dataset.filter] = btn.textContent;
    });

    ptCache.projects = Array.from(document.querySelectorAll('#projectsGrid .project-card')).map((card) => ({
      tag: card.querySelector('.card-tag')?.innerHTML || '',
      title: card.querySelector('.card-title')?.textContent || '',
      desc: card.querySelector('.card-desc')?.textContent || '',
      actions: Array.from(card.querySelectorAll('.card-actions a')).map((a) => {
        const sp = a.querySelector('span');
        return sp ? sp.textContent : a.textContent;
      })
    }));

    ptCache.aboutBadge = getHtml('.trajectory-badge');
    ptCache.aboutHighlight = getHtml('.trajectory-highlight');
    ptCache.aboutPeriod = getText('.trajectory-period');
    ptCache.aboutBodyHtml = getHtml('.trajectory-body');
    ptCache.footerHtml = getHtml('.footer-text');

    ptCache.sidebar = {
      collapse: getText('.collapse-label'),
      role: getHtml('.sidebar-role'),
      links: Array.from(document.querySelectorAll('.sidebar-nav-link .nav-text')).map((el) => el.innerHTML),
      footer: getText('.sidebar-meta-text')
    };

    ptCache.captured = true;
  }

  function applyLang(lang) {
    captureOriginalPt();
    const isEn = lang === 'en';
    const safeLang = isEn ? 'en' : 'pt';

    document.documentElement.lang = isEn ? 'en' : 'pt-BR';
    localStorage.setItem(STORAGE_KEY, safeLang);

    const setHtml = (sel, val) => {
      const el = document.querySelector(sel);
      if (el && val !== null && val !== undefined) el.innerHTML = val;
    };
    const setText = (sel, val) => {
      const el = document.querySelector(sel);
      if (el && val !== null && val !== undefined) el.textContent = val;
    };

    document.title = isEn ? EN_TEXT.docTitle : ptCache.docTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? EN_TEXT.metaDesc : ptCache.metaDesc);

    setText('.nav-menu-label', isEn ? EN_TEXT.navMenuLabel : ptCache.navMenuLabel);
    setText('.brand-portfolio-tag', isEn ? EN_TEXT.brandTag : ptCache.brandTag);
    setText('.home-label', isEn ? EN_TEXT.homeLabel : ptCache.homeLabel);
    setHtml('#heroTitle', isEn ? EN_TEXT.heroTitleHtml : ptCache.heroTitleHtml);
    setHtml('#heroDesc', isEn ? EN_TEXT.heroDescHtml : ptCache.heroDescHtml);

    document.querySelectorAll('.avatar-quick-meta .meta-label').forEach((el, i) => {
      const val = isEn ? EN_TEXT.metaLabels[i] : ptCache.metaLabels[i];
      if (val !== undefined) el.innerHTML = val;
    });
    document.querySelectorAll('.avatar-quick-meta .meta-val').forEach((el, i) => {
      const val = isEn ? EN_TEXT.metaVals[i] : ptCache.metaVals[i];
      if (val !== undefined) el.innerHTML = val;
    });

    setText('.hero-cv-download-btn span', isEn ? EN_TEXT.cvBtn : ptCache.cvHero);
    setText('.sidebar-cv-btn span', isEn ? EN_TEXT.cvBtn : ptCache.cvSidebar);
    document.querySelectorAll('.hero-cv-download-btn, .sidebar-cv-btn').forEach((link) => {
      link.setAttribute('href', isEn ? 'curriculo-lucivaldo-junior-en.pdf' : 'curriculo-lucivaldo-junior.pdf');
      link.setAttribute('download', isEn ? 'Resume_Lucivaldo_Junior_Backend_EN.pdf' : 'Curriculo_Lucivaldo_Junior_Backend.pdf');
      link.setAttribute('title', isEn ? 'Download Resume (PDF - English)' : 'Baixar Currículo Atualizado em PDF');
    });

    ['sobre', 'projetos', 'stacks', 'experiencias', 'formacoes', 'contato'].forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      const data = isEn ? EN_TEXT.sections[id] : ptCache.sections[id];
      if (!data) return;
      const titleEl = sec.querySelector('.section-title');
      const subEl = sec.querySelector('.section-subtitle');
      if (titleEl) titleEl.innerHTML = data.title;
      if (subEl) subEl.textContent = data.subtitle;
    });

    document.querySelectorAll('.project-filters .filter-btn').forEach((btn) => {
      const k = btn.dataset.filter;
      const val = isEn ? EN_TEXT.filters[k] : ptCache.filters[k];
      if (val) btn.textContent = val;
    });

    document.querySelectorAll('#projectsGrid .project-card').forEach((card, idx) => {
      const p = isEn ? EN_TEXT.projects[idx] : ptCache.projects[idx];
      if (!p) return;
      const tagEl = card.querySelector('.card-tag');
      const titleEl = card.querySelector('.card-title');
      const descEl = card.querySelector('.card-desc');
      if (tagEl) tagEl.textContent = p.tag;
      if (titleEl) titleEl.textContent = p.title;
      if (descEl) descEl.textContent = p.desc;
      card.querySelectorAll('.card-actions a').forEach((a, ai) => {
        if (!p.actions || p.actions[ai] === undefined) return;
        const sp = a.querySelector('span');
        if (sp) sp.textContent = p.actions[ai];
        else a.textContent = p.actions[ai];
      });
    });

    setHtml('.trajectory-badge', isEn ? EN_TEXT.aboutBadge : ptCache.aboutBadge);
    setHtml('.trajectory-highlight', isEn ? EN_TEXT.aboutHighlight : ptCache.aboutHighlight);
    setText('.trajectory-period', isEn ? EN_TEXT.aboutPeriod : ptCache.aboutPeriod);
    setHtml('.trajectory-body', isEn ? EN_TEXT.aboutBodyHtml : ptCache.aboutBodyHtml);
    setHtml('.footer-text', isEn ? EN_TEXT.footerHtml : ptCache.footerHtml);

    setText('.collapse-label', isEn ? EN_TEXT.sidebar.collapse : ptCache.sidebar.collapse);
    setHtml('.sidebar-role', isEn ? EN_TEXT.sidebar.role : ptCache.sidebar.role);
    document.querySelectorAll('.sidebar-nav-link .nav-text').forEach((el, i) => {
      const val = isEn ? EN_TEXT.sidebar.links[i] : ptCache.sidebar.links[i];
      if (val !== undefined) el.innerHTML = val;
    });
    setText('.sidebar-meta-text', isEn ? EN_TEXT.sidebar.footer : ptCache.sidebar.footer);

    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      const label = toggleBtn.querySelector('#langStatus');
      if (label) label.textContent = isEn ? 'EN' : 'PT';
      toggleBtn.setAttribute('aria-pressed', String(isEn));
      toggleBtn.setAttribute('title', isEn ? 'Switch language to Portuguese (PT-BR)' : 'Alternar idioma para Inglês (EN)');
    }

    // Tradutor completo de Experiências Profissionais (4 cards — HTML 1:1)
    const EXP_EN = [
      {
        badge: 'BACK-END &amp; DEVOPS',
        period: '01/2025 — 03/2026',
        title: 'Back-end &amp; DevOps Developer',
        company: 'Dobem Tech • Belém-PA / Remote',
        desc: 'Development and evolution of RESTful APIs in <strong>Java 17/21</strong> with <strong>Spring Boot 3</strong>, transactional business rules, authentication via <strong>Spring Security</strong> and persistence with <strong>Spring Data JPA</strong>. Unit and integration testing with <strong>JUnit 5</strong> and <strong>Mockito</strong>. Orchestration and automation of critical workflows via <strong>n8n</strong> integrating Meta WhatsApp Cloud API, Chatwoot and Odoo ERP. Infrastructure operations on <strong>AWS (EC2, S3, RDS)</strong>, container orchestration with <strong>Docker Swarm</strong> via Portainer, secure reverse proxy with <strong>Traefik v2</strong> and <strong>Redis</strong> caching for high availability on production corporate platforms (EVAH, Bira Veículos and Grupo Realme Pay).'
      },
      {
        badge: 'JUNIOR &amp; DEVOPS',
        period: '08/2023 — 11/2024',
        title: 'Junior Developer &amp; DevOps',
        company: 'Cyberethic Solution • Belém-PA',
        desc: 'Ongoing support of web applications and deployment routines on <strong>AWS (EC2 and S3)</strong>. Creation of <strong>Dockerfiles</strong>, migration of services to <strong>Docker</strong> containers and operational automation in the <strong>Linux Ubuntu</strong> terminal using <strong>Shell Scripts</strong>. Relational modeling and analytical SQL queries on <strong>PostgreSQL</strong>.'
      },
      {
        badge: 'OPERATIONAL LEADERSHIP',
        period: '2006 — 2023 (15+ YEARS)',
        title: 'Head Chef &amp; High-Pressure Leadership',
        company: 'Professional Gastronomy • Horeca Sector',
        desc: 'Over 15 years leading teams in extremely demanding, fast-paced environments serving hundreds of simultaneous orders with zero tolerance for delays or failure. That experience forged core strengths for software engineering: emotional resilience under stress, agile crisis leadership, pragmatic problem-solving and the discipline of <em>mise en place</em> (planning, systematic preparation and operational governance).'
      },
      {
        badge: 'INFRASTRUCTURE &amp; NETWORKS',
        period: '2002 — 2006',
        title: 'IT &amp; Local Network Technician',
        company: 'Interconect • Belém-PA',
        desc: 'Hands-on hardware assembly, physical diagnostics and corrective/preventive maintenance of PCs, motherboards, memory and printers. Physical and logical structuring of wired local networks (LAN, structured cabling and crimping), router/switch configuration on the <strong>TCP/IP</strong> stack and OS administration — building a deep understanding of how computers work under the hood.'
      }
    ];
    document.querySelectorAll('#experiencias .experience-card').forEach((card, idx) => {
      if (!ptCache.expCards) ptCache.expCards = [];
      if (!ptCache.expCards[idx]) {
        ptCache.expCards[idx] = {
          badge: card.querySelector('.exp-role-badge')?.innerHTML,
          period: card.querySelector('.exp-period')?.textContent,
          title: card.querySelector('.exp-title')?.innerHTML,
          company: card.querySelector('.exp-company')?.innerHTML,
          desc: card.querySelector('.exp-desc')?.innerHTML
        };
      }
      const d = isEn ? EXP_EN[idx] : ptCache.expCards[idx];
      if (!d) return;
      const b = card.querySelector('.exp-role-badge');
      const p = card.querySelector('.exp-period');
      const t = card.querySelector('.exp-title');
      const c = card.querySelector('.exp-company');
      const desc = card.querySelector('.exp-desc');
      if (b && d.badge != null) b.innerHTML = d.badge;
      if (p && d.period != null) p.textContent = d.period;
      if (t && d.title != null) t.innerHTML = d.title;
      if (c && d.company != null) c.innerHTML = d.company;
      if (desc && d.desc != null) desc.innerHTML = d.desc;
    });

    // Tradutor completo das descrições HTML dos 5 cards de Formações & Eventos
    const EDU_DESC_EN = [
      null, // card 1 (já coberto)
      null, // card 2 (já coberto)
      'Over 600 hours of continuous training with hands-on projects covering: <strong>Back-End</strong> (Java OOP, Spring Boot 3, Spring Data JPA, Go 1.22+, Oracle DB and PostgreSQL), <strong>DevOps &amp; Cloud</strong> (Linux Ubuntu, Git/GitHub, AWS Lightsail, EC2, RDS and Docker) and <strong>Front-End</strong> (Angular, TypeScript, Signals, HTML5 and CSS Grid/Flexbox).',
      '64-hour hands-on program by Escola da Nuvem (certificate #<code>KWUY4JYZZKFDU</code>) paired with 5 official AWS Knowledge badges: configuring and administering cloud contact centers, bots with <strong>Amazon Lex</strong>, automated generative-AI flows (<strong>AI Fundamentals</strong>), <strong>Communications Specialist</strong>, <strong>Connect Developer</strong> (APIs and Lambda), <strong>Outbound Communications</strong> and <strong>Amazon Connect Fundamentals</strong>.',
      'Active participation and in-person immersion with talks by cloud architects and engineers in the Amazon region. Hands-on discussions covering corporate migration cases, serverless microservices, infrastructure resilience and governance under the AWS Well-Architected Framework.'
    ];
    document.querySelectorAll('#formacoes .education-card').forEach((card, idx) => {
      if (!ptCache.eduDescs) ptCache.eduDescs = [];
      const descEl = card.querySelector('.edu-desc');
      if (!descEl) return;
      if (ptCache.eduDescs[idx] === undefined) ptCache.eduDescs[idx] = descEl.innerHTML;
      if (EDU_DESC_EN[idx]) {
        descEl.innerHTML = isEn ? EDU_DESC_EN[idx] : ptCache.eduDescs[idx];
      }
    });

    // Tradutor TreeWalker complementar para Certificações, Badges, Experiências e Formações
    const EXTRA_EN = {
      'VALIDAR NO CREDLY ↗': 'VERIFY ON CREDLY ↗',
      'VER CERTIFICADO ↗': 'VIEW CERTIFICATE ↗',
      'Verificar Badge Oficial no Credly ↗': 'Verify Official Badge on Credly ↗',
      'Verificar Certificado Oficial Alura (+600h) ↗': 'Verify Official Alura Certificate (+600h) ↗',
      'Validar Badges no Credly ↗': 'Verify Badges on Credly ↗',
      'Validar Certificado Escola da Nuvem ↗': 'Verify Escola da Nuvem Certificate ↗',
      'IMERSÃO CLOUD (300H)': 'CLOUD IMMERSION (300H)',
      'CONCLUÍDO • CREDLY': 'COMPLETED • CREDLY',
      'CERTIFICAÇÃO OFICIAL AWS': 'OFFICIAL AWS CERTIFICATION',
      'FORMAÇÕES E CURSOS (+600H)': 'TRAINING & COURSES (+600H)',
      'CERTIFICADO UNIFICADO': 'UNIFIED CERTIFICATE',
      'ESPECIALIZAÇÃO AWS (5 BADGES • 64H)': 'AWS SPECIALIZATION (5 BADGES • 64H)',
      'COMUNIDADE & NETWORKING': 'COMMUNITY & NETWORKING',
      'PRESENCIAL • 4 HORAS': 'IN-PERSON • 4 HOURS',
      'AWS re/Start Graduate — Computação em Nuvem': 'AWS re/Start Graduate — Cloud Computing',
      'Formações em Back-End, Cloud & Front-End': 'Back-End, Cloud & Front-End Tracks',
      'Amazon Connect: Trilha AWS & Formação Especializada': 'Amazon Connect: AWS Track & Specialized Training',
      '7º Meetup AWS User Group Belém': '7th AWS User Group Belém Meetup',
      'AWS User Group Belém (Comunidade Oficial)': 'AWS User Group Belém (Official Community)',
      'Alura Cursos Online de Tecnologia': 'Alura Online Tech Courses',
      'Programa intensivo de 300 horas com laboratórios práticos em Linux CLI, redes em nuvem (VPC, Subnets, Gateways, Route 53), segurança e governança (IAM, Policies), computação elástica (EC2, Auto Scaling), armazenamento de objetos e blocos (S3, EBS) e bancos de dados gerenciados (RDS).': 'Intensive 300-hour program with hands-on labs in Linux CLI, cloud networking (VPC, Subnets, Gateways, Route 53), security and governance (IAM, Policies), elastic compute (EC2, Auto Scaling), object and block storage (S3, EBS) and managed databases (RDS).',
      'Certificação internacional oficial da indústria comprovando fluência técnica e domínio fundamental da nuvem AWS: segurança no modelo de responsabilidade compartilhada, infraestrutura global de alta disponibilidade, computação elástica (EC2, Lambda), armazenamento escalável (S3, EBS), redes seguras (VPC), governança e otimização de custos operacionais.': 'Official industry certification proving technical fluency and foundational mastery of AWS Cloud: shared responsibility security model, highly available global infrastructure, elastic compute (EC2, Lambda), scalable storage (S3, EBS), secure networking (VPC), governance and cost optimization.',
      'Ativa (3 Anos)': 'Active (3 Years)',
      '300 Horas': '300 Hours',
      '+600 Horas': '+600 Hours',
      'VPC & Redes': 'VPC & Networking',
      'IAM & Segurança': 'IAM & Security',
      'VPC & Computação': 'VPC & Compute',
      'Comunidade Belém': 'Belém Community',
      'Liderança de Equipes': 'Team Leadership',
      'Gestão de Crises': 'Crisis Management',
      'Resiliência': 'Resilience',
      'Resolução de Problemas': 'Problem Solving',
      'Redes Locais (LAN)': 'Local Networks (LAN)',
      'Pilha TCP/IP': 'TCP/IP Stack',
      'Diagnóstico Físico': 'Hardware Diagnostics',
      'Sistemas Operacionais': 'Operating Systems',
      'DESENVOLVEDOR': 'DEVELOPER',
      'RESILIENTE': 'RESILIENT'
    };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => {
        const p = n.parentElement;
        if (!p || p.tagName === 'SCRIPT' || p.tagName === 'STYLE' || p.closest('#langToggle')) return NodeFilter.FILTER_REJECT;
        return n.textContent && n.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    let tn;
    while ((tn = walker.nextNode())) {
      if (tn._ptExtra === undefined) tn._ptExtra = tn.textContent;
      if (!isEn) {
        if (tn.textContent !== tn._ptExtra) tn.textContent = tn._ptExtra;
        continue;
      }
      const key = tn._ptExtra.replace(/\s+/g, ' ').trim();
      if (EXTRA_EN[key]) {
        const lead = (tn._ptExtra.match(/^\s*/) || [''])[0];
        const trail = (tn._ptExtra.match(/\s*$/) || [''])[0];
        tn.textContent = lead + EXTRA_EN[key] + trail;
      }
    }
  }

  function init() {
    captureOriginalPt();

    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    const saved = localStorage.getItem(STORAGE_KEY);
    const initial = (paramLang === 'en' || (!paramLang && saved === 'en')) ? 'en' : 'pt';

    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'pt';
        applyLang(current === 'en' ? 'pt' : 'en');
      });
    }

    if (initial === 'en') {
      applyLang('en');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.PortfolioI18n = { applyLang };
})();
