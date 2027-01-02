# 🎨 Portfólio de Gustavo Reis

Um portfólio responsivo e moderno desenvolvido com **React**, **TypeScript**, **Vite** e **Tailwind CSS**. Este projeto apresenta minhas habilidades, projetos e experiências como desenvolvedor Full Stack.

## 📋 Descrição

Este portfólio é uma aplicação web interativa que exibe:
- ✨ Perfil profissional com foto e título
- 🛠️ Tecnologias organizadas por categoria
- 📂 Portfólio de projetos com descrições e tecnologias utilizadas
- 📱 Informações de contato e links para redes sociais
- 📧 Seção de contato

> Código-fonte revisado com comentários em português em todos os arquivos de `src/`.

## 🚀 Tecnologias Utilizadas

- **React 19** - Biblioteca JavaScript para criar interfaces de usuário
- **TypeScript** - Tipagem estática para JavaScript
- **Vite 8** - Build tool rápido e moderno
- **Tailwind CSS 4** - Framework CSS utilitário
- **ESLint** - Linter para garantir qualidade do código

## 📂 Estrutura do Projeto

```
cv-gustavo/
├── src/
│   ├── components/          # Seções e peças visuais
│   │   ├── Hero.tsx         # Abertura com texto digitado
│   │   ├── RequestDiagram.tsx # Diagrama animado da requisição
│   │   ├── Nav.tsx          # Navegação fixa com a rota ativa
│   │   ├── Section.tsx      # Cabeçalho de seção no formato de rota
│   │   ├── About.tsx        # Sobre mim e explorador de API
│   │   ├── Projects.tsx     # Projetos
│   │   ├── Experience.tsx   # Linha do tempo de experiências
│   │   ├── Skills.tsx       # Tecnologias por categoria
│   │   ├── Education.tsx    # Formação
│   │   ├── Languages.tsx    # Idiomas
│   │   ├── Activity.tsx     # Atividade no GitHub
│   │   ├── Contact.tsx      # Contato
│   │   └── Footer.tsx       # Rodapé
│   ├── data/
│   │   └── portfolioData.ts # Todo o conteúdo do site
│   ├── types/
│   │   └── index.ts         # Tipos TypeScript
│   ├── App.tsx              # Componente principal
│   ├── App.css              # Tema e animações
│   └── main.tsx             # Entry point
├── public/                  # Foto, mascote, ícones, currículo e imagem de compartilhamento
├── index.html               # HTML principal e metadados
├── package.json             # Dependências e scripts
├── vite.config.ts           # Configuração do Vite
├── tsconfig.json            # Configuração do TypeScript
└── eslint.config.js         # Configuração do ESLint
```

## 🎯 Como Usar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Instalação

1. Clone ou acesse o repositório:
```bash
cd cv-gustavo
```

2. Instale as dependências:
```bash
npm install
```

### Desenvolvimento

Execute o servidor de desenvolvimento:
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`

### Preview da Build

```bash
npm run preview
```

### Validação de Código

```bash
npm run lint
```

## ✏️ Personalizando o Portfólio

Todos os dados do portfólio estão centralizados em [src/data/portfolioData.ts](src/data/portfolioData.ts). Para personalizar:

1. **Perfil**: `profile` tem nome, título, descrição, frases digitadas e links
2. **Tecnologias**: `skillGroups` organiza tudo por categoria
3. **Projetos**: quem tem `image` aparece em destaque (captura de 1200x750 em `public/projetos`); os outros ficam em "Ver mais"
4. **Experiência e formação**: `experiences`, `education` e `languages`
5. **Contato**: `contact`
6. **Foto**: substitua `public/avatar.webp`

## 🎨 Estilos e Tema

O visual segue a mesma identidade do [README do perfil](https://github.com/GustaReis-bit): fundo escuro em aurora e seções apresentadas como rotas de API. As cores e fontes ficam no bloco `@theme` de `src/App.css`.

## 🔗 Links Importantes

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## 📱 Responsividade

O portfólio é totalmente responsivo e funciona bem em:
- 📱 Smartphones
- 📱 Tablets
- 💻 Desktops

## 📞 Contato

- **GitHub**: [GustaReis-bit](https://github.com/GustaReis-bit)
- **LinkedIn**: [gustavoreis05](https://www.linkedin.com/in/gustavoreis05/)
- **WhatsApp**: [+55 21 99676-6370](https://wa.me/5521996766370)

---

**Desenvolvido com ❤️ por Gustavo Reis**
