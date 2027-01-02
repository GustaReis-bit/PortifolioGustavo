// ─── Tipos de domínio ──────────────────────────────────────────────────────────

export interface SocialLink {
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  fullName: string;
  title: string;
  location: string;
  description: string[];
  area: string;
  avatar: string;
  cv: string;
  typedLines: string[];
  social: SocialLink[];
}

export interface SkillItem {
  name: string;
  // Nome do arquivo em public/icons; sem ícone, vira só texto
  icon?: string;
}

export interface SkillGroup {
  label: string;
  items: SkillItem[];
}

export interface Endpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
}

export interface Project {
  name: string;
  slug: string;
  description: string;
  technologies: string[];
  repo: string;
  live?: string;
  // Captura de tela em public/projetos (1200x750); quem tem imagem aparece em destaque
  image?: { src: string; alt: string };
  // Rotas reais, exibidas no projeto em destaque
  endpoints?: Endpoint[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
}

export interface Education {
  institution: string;
  course: string;
  period: string;
  description?: string;
  current?: boolean;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  highlights: string[];
  clients?: string[];
  current?: boolean;
}

export interface Language {
  name: string;
  code: string;
  level: 'Básico' | 'Intermediário' | 'Avançado' | 'Fluente' | 'Nativo';
}
