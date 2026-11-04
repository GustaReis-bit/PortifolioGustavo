import type {
  ContactInfo,
  Education,
  Experience,
  Language,
  Profile,
  Project,
  SkillGroup,
} from '../types';

// Todo o conteúdo do site fica aqui: para atualizar, edite só este arquivo.

export const contact: ContactInfo = {
  email: 'gustavoreis5905@gmail.com',
  phone: '+55 (21) 99676-6370',
  whatsapp: 'https://wa.me/5521996766370',
};

export const profile: Profile = {
  name: 'Gustavo Reis',
  fullName: 'Gustavo Gonçalves dos Reis',
  title: 'Desenvolvedor Full Stack | Automação',
  location: 'Rio de Janeiro, RJ',
  description: [
    'Desenvolvedor Full Stack e estudante de Análise e Desenvolvimento de Sistemas, com experiência prática em desenvolvimento de APIs, automação de processos, integrações de sistemas e e-commerce.',
    'Atuo com Node.js, TypeScript, React, NestJS, PostgreSQL, n8n e Shopify.',
  ],
  area: 'Desenvolvimento Full Stack, Automação e Integrações',
  avatar: '/avatar.webp',
  cv: '/Curriculo-Gustavo.pdf',
  typedLines: [
    'construindo APIs com NestJS e TypeScript',
    'automatizando processos com n8n',
    'integrando Shopify, CRM e WhatsApp',
    'graduando em ADS na FAETERJ-Rio',
  ],
  social: [
    { label: 'GitHub', url: 'https://github.com/GustaReis-bit' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/gustavoreis05/' },
    { label: 'WhatsApp', url: contact.whatsapp },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    label: 'Linguagens',
    items: [
      { name: 'TypeScript', icon: 'ts' },
      { name: 'JavaScript', icon: 'js' },
      { name: 'Java', icon: 'java' },
      { name: 'Dart', icon: 'dart' },
      { name: 'C', icon: 'c' },
    ],
  },
  {
    label: 'Back-end',
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'Express', icon: 'express' },
      { name: 'Spring Boot', icon: 'spring' },
      { name: 'REST APIs' },
      { name: 'JWT' },
      { name: 'OAuth2' },
      { name: 'Swagger/OpenAPI' },
    ],
  },
  {
    label: 'Front-end e mobile',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'Flutter', icon: 'flutter' },
    ],
  },
  {
    label: 'Dados',
    items: [
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'Firebase', icon: 'firebase' },
      { name: 'Prisma', icon: 'prisma' },
      { name: 'TypeORM' },
      { name: 'JPA/Hibernate' },
    ],
  },
  {
    label: 'Automação e e-commerce',
    items: [
      { name: 'GraphQL', icon: 'graphql' },
      { name: 'n8n' },
      { name: 'Shopify' },
      { name: 'Liquid' },
    ],
  },
  {
    label: 'Infra e deploy',
    items: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Nginx', icon: 'nginx' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Render' },
      { name: 'WSL' },
    ],
  },
];

const GITHUB = 'https://github.com/GustaReis-bit';

export const projects: Project[] = [
  {
    name: 'Rematrícula API',
    slug: 'rematricula-api',
    description:
      'API REST para gerenciamento acadêmico, com alunos, cursos, disciplinas, turmas, pré-requisitos e matrículas. Autenticação JWT e Google OAuth2, PostgreSQL e documentação com Swagger.',
    technologies: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'JWT', 'Google OAuth2', 'Swagger'],
    repo: `${GITHUB}/Rematricula-API`,
    endpoints: [
      { method: 'POST', path: '/auth/login' },
      { method: 'GET', path: '/auth/profile' },
      { method: 'POST', path: '/matricula/enroll' },
      { method: 'GET', path: '/matricula/me' },
      { method: 'PUT', path: '/curso/:id' },
      { method: 'DELETE', path: '/prerequisito/:id' },
    ],
  },
  {
    name: 'Portal de Alunos',
    slug: 'portal-do-aluno',
    description:
      'API RESTful para gerenciamento acadêmico, com arquitetura modular, autenticação e recursos voltados a alunos e processos de rematrícula.',
    technologies: ['NestJS', 'Supabase', 'TypeORM', 'JWT', 'OAuth2', 'Swagger'],
    repo: `${GITHUB}/Portal-do-Aluno`,
  },
  {
    name: 'Catálogo de Produtos',
    slug: 'catalogo',
    description:
      'Aplicação web para visualizar e gerenciar produtos, com cadastro, edição, exclusão, detalhes, controle de estoque e categorias.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'MockAPI'],
    repo: `${GITHUB}/catalogo-de-produtos`,
    live: 'https://catalogo-de-produtos-zeta.vercel.app',
  },
  {
    name: 'Portfólio',
    slug: 'portfolio',
    description:
      'Este site. Apresenta projetos, experiências e contato, com a mesma identidade visual do meu perfil no GitHub.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    repo: `${GITHUB}/PortifolioGustavo`,
    live: 'https://portifolio-gustavo-tan.vercel.app',
  },
  {
    name: 'Quiz Mobile',
    slug: 'quiz-mobile',
    description:
      'Aplicativo de quiz com 10 perguntas sorteadas por partida, alternativas embaralhadas e tela de resultado com pontuação.',
    technologies: ['Flutter', 'Dart'],
    repo: `${GITHUB}/quiz_mobile`,
  },
  {
    name: 'Docker Git Lab',
    slug: 'ping-tool',
    description:
      'Laboratório de containers: imagem Ubuntu com ping, build multi-stage e página estática servida por Nginx via Compose.',
    technologies: ['Docker', 'Compose', 'Nginx'],
    repo: `${GITHUB}/ping-tool`,
  },
  {
    name: 'Rio 200 Graus',
    slug: 'rio-200-graus',
    description:
      'Loja virtual de fogões e fornos, com páginas de produtos, estoque e cadastro de usuários.',
    technologies: ['HTML', 'CSS'],
    repo: `${GITHUB}/Rio200-Graus`,
  },
];

export const experiences: Experience[] = [
  {
    company: 'Freelancer / Autônomo',
    role: 'Desenvolvedor de Automação e Integrações',
    period: 'jul 2026 — atual',
    highlights: [
      'Automações e integrações entre sistemas com n8n, APIs, CRM e WhatsApp.',
      'Shopify, GraphQL, Admin API e Liquid, além de desenvolvimento e otimização de aplicações web.',
      'Projetos envolvendo automação, integração de sistemas, UX/UI, CRO e e-commerce.',
    ],
    clients: ['OMAMA', 'The Scale', 'Ecom Express', 'Vulkan', 'Park Life Dog'],
    current: true,
  },
  {
    company: 'Prefeitura Municipal de Nova Iguaçu',
    role: 'Instrutor de T.I. | Suporte Técnico',
    period: 'set 2025 — atual',
    highlights: [
      'Planejamento e condução de aulas de Lógica de Programação, Informática Básica, Inteligência Artificial e Google Workspace.',
      'Suporte técnico: diagnóstico e resolução de problemas de hardware, software e sistemas.',
      'Manutenção de computadores e impressoras.',
    ],
    current: true,
  },
  {
    company: 'Marcenaria JirehCenter',
    role: 'Atendimento ao Cliente | Marceneiro',
    period: 'mai 2022 — dez 2022',
    highlights: [
      'Atendimento ao cliente e apoio na criação de projetos de marcenaria.',
      'Desenvolvimento visual de projetos com Promob e suporte às atividades administrativas.',
    ],
  },
];

export const education: Education[] = [
  {
    institution: 'FAETERJ-Rio — Faculdade de Educação Tecnológica do Estado do Rio de Janeiro',
    course: 'Análise e Desenvolvimento de Sistemas',
    period: '2024.2 — atual',
    description:
      'Graduação com foco em desenvolvimento de software, programação, banco de dados e engenharia de sistemas.',
    current: true,
  },
  {
    institution: 'Start Capgemini',
    course: 'Linguagem Java',
    period: '2024 — 2025',
    description:
      'Formação em Java, JavaScript, HTML, CSS, APIs RESTful, aplicações web e fundamentos de programação.',
  },
];

export const languages: Language[] = [
  { name: 'Português', code: 'PT', level: 'Nativo' },
  { name: 'Inglês', code: 'EN', level: 'Intermediário' },
  { name: 'Espanhol', code: 'ES', level: 'Básico' },
];

export const NAV_ROUTES = [
  { id: 'whoami', path: '/whoami' },
  { id: 'projetos', path: '/projetos' },
  { id: 'experiencia', path: '/experiencia' },
  { id: 'stack', path: '/stack' },
  { id: 'formacao', path: '/formacao' },
  { id: 'atividade', path: '/atividade' },
  { id: 'contato', path: '/contato' },
];
