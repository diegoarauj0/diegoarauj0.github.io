import type * as types from "../types/portfolio.type";

export const PROFILE_INFO: types.InterfaceProfileInfo = {
  HANDLE: "diegoarauj0",
  DISPLAY_NAME: "Diego Araujo",
  DISPLAY_NICKNAME: "Negativo_ddz",
  STATUS_LABEL: "DORMINDO 😴",
  LOCATION: "Brasil",
  BIO: "Espaço pessoal para compartilhar meus projetos pessoais.",
};

export const SKILL_CATEGORIES: types.InterfaceSkillCategory[] = [
  {
    ID: "frontend",
    CODE: "GRUPO 1",
    TITLE: "Front-end & UI",
    ITEMS: ["TypeScript", "React", "Angular", "Vite", "HTML5 & CSS3"],
  },
  {
    ID: "backend",
    CODE: "GRUPO 2",
    TITLE: "Back-end & APIs",
    ITEMS: ["Node.js", "NestJS", "Express"],
  },
  {
    ID: "data",
    CODE: "GRUPO 3",
    TITLE: "Banco de Dados & Infra",
    ITEMS: ["PostgreSQL", "MySql", "Docker", "MongoDB", "Linux", "Redis"],
  },
];

export const SOCIAL_LINKS: types.InterfaceSocialLink[] = [
  {
    ID: "github",
    PLATFORM: "GitHub",
    HANDLE: "@diegoarauj0",
    DESCRIPTION: "Repositórios públicos, experimentos e contribuições.",
    URL: "https://github.com/diegoarauj0",
    GLYPH: "[GH]",
  },
  {
    ID: "youtube",
    PLATFORM: "YouTube",
    HANDLE: "@negativoddz",
    DESCRIPTION: "Canal pessoa no YouTube.",
    URL: "https://www.youtube.com/@negativoddz",
    GLYPH: "[YT]",
  },
  {
    ID: "gmail",
    PLATFORM: "Gmail",
    HANDLE: "diegoaraujosantosbr@gmail.com",
    DESCRIPTION: "Meu gmail.",
    URL: "mailto:diegoaraujosantosbr@gmail.com",
    GLYPH: "[@]",
  },
];

export const PROJECTS: types.InterfaceProjectItem[] = [
  {
    ID: "pocketdock",
    CODE: "PRJ_01",
    TITLE: "PocketDock",
    DESCRIPTION:
      "Uma plataforma para hospedar e gerenciar instâncias isoladas do PocketBase, feita com NestJS e React usando Docker como infraestrutura.",
    CATEGORY: "web",
    IS_PLACEHOLDER: false,
    TECHNOLOGIES: ["NestJS", "React", "Docker", "PocketBase"],
    REPOSITORY_URL: "https://github.com/diegoarauj0/pocketdock-web",
  },
  {
    ID: "nachtscan",
    CODE: "PRJ_02",
    TITLE: "NachtScan",
    DESCRIPTION:
      "Verifica a disponibilidade de nickname pela internet usando providers como GitHub, GitLab, Mastodon e outros, feito com NestJS e Angular.",
    CATEGORY: "web",
    IS_PLACEHOLDER: false,
    TECHNOLOGIES: ["NestJS", "Angular"],
    LIVE_URL: "https://nachtscan.diegoarauj0.qzz.io/",
    REPOSITORY_URL: "https://github.com/diegoarauj0/nachtscan-web",
  },
  {
    ID: "void2fa-cli",
    CODE: "PRJ_03",
    TITLE: "Void2FA CLI",
    DESCRIPTION:
      "Uma ferramenta CLI para gerenciamento de códigos TOTP e HOTP, com armazenamento criptografado.",
    CATEGORY: "ferramentas",
    IS_PLACEHOLDER: false,
    TECHNOLOGIES: ["CLI", "TOTP", "HOTP"],
    REPOSITORY_URL: "https://github.com/diegoarauj0/void2FA-cli",
  },
  {
    ID: "pocketblog",
    CODE: "PRJ_04",
    TITLE: "PocketBlog",
    DESCRIPTION:
      "Um blog simples feito usando o PocketBase como back-end, Markdown para as publicações e React como front-end.",
    CATEGORY: "web",
    IS_PLACEHOLDER: false,
    TECHNOLOGIES: ["React", "PocketBase", "Markdown"],
    LIVE_URL: "https://pocketblog.diegoarauj0.qzz.io/",
    REPOSITORY_URL: "https://github.com/diegoarauj0/pocketblog-web",
  },
  {
    ID: "flatinstall",
    CODE: "PRJ_05",
    TITLE: "FlatInstall",
    DESCRIPTION:
      "Um site estático simples para gerar scripts de instalação para aplicativos Flatpak com o objetivo de automatizar o processo de instalação e criação de scripts.",
    CATEGORY: "ferramentas",
    IS_PLACEHOLDER: false,
    TECHNOLOGIES: ["Site Estático", "Flatpak", "Shell Script"],
    LIVE_URL: "https://flatinstall.diegoarauj0.qzz.io/",
    REPOSITORY_URL: "https://github.com/diegoarauj0/flatInstall-web",
  },
];
