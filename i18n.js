/* ==========================================================================
   Lucivaldo Junior — Portfólio: Módulo de Internacionalização (PT-BR / EN)
   UX integrada à barra .system-controls (Âmbar Gold / Dark & Light Mode)
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'portfolio_lang';

  const EN_TEXT = {
    docTitle: 'Lucivaldo Junior - Portfolio - Software Developer',
    metaDesc: 'Portfolio of Lucivaldo Junior — Front-end (Angular), Back-end (Java/Go), SysOps and Game Dev.',
    navMenuLabel: 'MENU',
    navMenuTitle: 'Open Sidebar Navigation',
    brandTag: 'PORTFOLIO',
    homeLabel: 'HOME',
    homeTitle: 'Go to Home',
    themeTitle: 'Toggle Light / Dark Mode',
    audioTitle: 'Toggle Immersive Soundtrack (Ambient Chill)',
    crtTitle: 'Toggle CRT Scanlines',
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
    cvTitle: 'Download Updated Resume (PDF)',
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
    sidebar: {
      collapse: 'COLLAPSE',
      collapseTitle: 'Collapse Sidebar Menu',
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

  // Cache do conteúdo original PT-BR para reversão perfeita
  const ptCache = {};

  function captureOriginalPt() {
    if (ptCache.captured) return;
    ptCache.docTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    ptCache.metaDesc = metaDesc ? metaDesc.getAttribute('content') : '';

    const setText = (sel) => {
      const el = document.querySelector(sel);
      return el ? el.textContent : null;
    };
    const setHtml = (sel) => {
      const el = document.querySelector(sel);
      return el ? el.innerHTML : null;
    };

    ptCache.navMenuLabel = setText('.nav-menu-label');
    ptCache.brandTag = setText('.brand-portfolio-tag');
    ptCache.homeLabel = setText('.home-label');
    ptCache.heroTitleHtml = setHtml('#heroTitle');
    ptCache.heroDescHtml = setHtml('#heroDesc');
    ptCache.metaLabels = Array.from(document.querySelectorAll('.avatar-quick-meta .meta-label')).map((el) => el.innerHTML);
    ptCache.metaVals = Array.from(document.querySelectorAll('.avatar-quick-meta .meta-val')).map((el) => el.innerHTML);
    ptCache.cvHero = setText('.hero-cv-download-btn span');
    ptCache.cvSidebar = setText('.sidebar-cv-btn span');

    ptCache.sections = {};
    ['sobre', 'projetos', 'stacks', 'experiencias', 'formacoes', 'contato'].forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      ptCache.sections[id] = {
        title: sec.querySelector('.section-title')?.innerHTML || '',
        subtitle: sec.querySelector('.section-subtitle')?.textContent || ''
      };
    });

    ptCache.aboutBadge = setHtml('.trajectory-badge');
    ptCache.aboutHighlight = setHtml('.trajectory-highlight');
    ptCache.aboutPeriod = setText('.trajectory-period');
    ptCache.aboutBodyHtml = setHtml('.trajectory-body');

    ptCache.sidebar = {
      collapse: setText('.collapse-label'),
      role: setHtml('.sidebar-role'),
      links: Array.from(document.querySelectorAll('.sidebar-nav-link .nav-text')).map((el) => el.innerHTML),
      footer: setText('.sidebar-meta-text')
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

    setHtml('.trajectory-badge', isEn ? EN_TEXT.aboutBadge : ptCache.aboutBadge);
    setHtml('.trajectory-highlight', isEn ? EN_TEXT.aboutHighlight : ptCache.aboutHighlight);
    setText('.trajectory-period', isEn ? EN_TEXT.aboutPeriod : ptCache.aboutPeriod);
    setHtml('.trajectory-body', isEn ? EN_TEXT.aboutBodyHtml : ptCache.aboutBodyHtml);

    setText('.collapse-label', isEn ? EN_TEXT.sidebar.collapse : ptCache.sidebar.collapse);
    setHtml('.sidebar-role', isEn ? EN_TEXT.sidebar.role : ptCache.sidebar.role);
    document.querySelectorAll('.sidebar-nav-link .nav-text').forEach((el, i) => {
      const val = isEn ? EN_TEXT.sidebar.links[i] : ptCache.sidebar.links[i];
      if (val !== undefined) el.innerHTML = val;
    });
    setText('.sidebar-meta-text', isEn ? EN_TEXT.sidebar.footer : ptCache.sidebar.footer);

    // Atualiza estado visual do botão
    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      const label = toggleBtn.querySelector('#langStatus');
      if (label) label.textContent = isEn ? 'EN' : 'PT';
      toggleBtn.setAttribute('aria-pressed', String(isEn));
      toggleBtn.setAttribute('title', isEn ? 'Switch language to Portuguese (PT-BR)' : 'Alternar idioma para Inglês (EN)');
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
