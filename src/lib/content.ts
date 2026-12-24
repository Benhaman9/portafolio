export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectVisualKind = "phone" | "cover" | "logo";

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  tech: string[];
  status: string;
  links: ProjectLink[];
  privateNote?: string;
  logo?: string;
  image?: string;
  imageAlt?: string;
  visualKind?: ProjectVisualKind;
};

export type SiteContent = {
  name: string;
  initials: string;
  portrait?: string;
  location: string;
  role: string;
  availability: string;
  shortBio: string;
  aiFraming: string;
  aiSubtitle: string;
  projectRoleLine: string;
  email: string;
  social: {
    linkedin: string;
    github: string;
    instagram?: string;
  };
  education: { title: string; org: string; when: string }[];
  skills: string[];
  skillsNote: string;
  projects: Project[];
  nav: { id: string; label: string }[];
  sections: {
    aboutTitle: string;
    projectsTitle: string;
    contactTitle: string;
    contactLead: string;
    availabilityLabel: string;
    techLabel: string;
    statusLabel: string;
    roleLabel: string;
    privateProject: string;
    emailCta: string;
    footerNote: string;
    skillsTitle: string;
  };
};

export const content: SiteContent = {
  name: "Benjamín Alcalde",
  initials: "BA",
  location: "Santiago, Chile",
  role:
    "Desarrollo de soluciones digitales y automatización",
  availability:
    "Disponible para conversar sobre proyectos y colaboraciones.",
  shortBio:
    "Desarrollo herramientas digitales orientadas a simplificar tareas repetitivas, organizar información y mejorar la experiencia de uso. Combino el diseño de producto con la automatización de procesos para transformar necesidades concretas en soluciones funcionales.",
  aiFraming:
    "Mi método de trabajo parte del problema: defino el alcance, diseño un flujo de uso, dirijo el desarrollo con asistencia de inteligencia artificial y valido los resultados. Aquí puedes conocer aplicaciones, integraciones y herramientas que he construido y utilizo en proyectos propios.",
  aiSubtitle:
    "Convierto necesidades concretas en herramientas digitales que simplifican el trabajo.",
  projectRoleLine: "Ideé, dirigí y construí con asistencia de IA",
  email: "balcaldegm@gmail.com",
  social: {
    linkedin:
      "https://www.linkedin.com/in/benjam%C3%ADn-alcalde-122880225/",
    github: "https://github.com/Benhaman9",
    instagram: "https://www.instagram.com/benja_alcalde/",
  },
  education: [],
  skills: [
    "JavaScript / Node",
    "Python",
    ".NET / C#",
    "Flutter",
    "FastAPI",
    "Next.js / React",
    "TypeScript",
    "Capacitor",
    "Typst",
    "Obsidian",
    "Git",
    "Postgres",
    "Docker",
    "SQLite",
  ],
  skillsNote:
    "Tecnologías utilizadas en mis proyectos, con desarrollo asistido por IA y validación de los resultados.",
  nav: [
    { id: "sobre", label: "Sobre mí" },
    { id: "proyectos", label: "Proyectos" },
    { id: "contacto", label: "Contacto" },
  ],
  sections: {
    aboutTitle: "Sobre mí",
    projectsTitle: "Proyectos",
    contactTitle: "Contacto",
    contactLead:
      "¿Tienes un proceso que te gustaría simplificar o una idea de producto digital? Escríbeme para conversar sobre una posible solución.",
    availabilityLabel: "Disponibilidad",
    techLabel: "Stack",
    statusLabel: "Estado",
    roleLabel: "Rol",
    privateProject: "Proyecto privado",
    emailCta: "Enviar correo",
    footerNote: "Construido con Next.js · Santiago, Chile",
    skillsTitle: "Herramientas",
  },
  projects: [
    {
      id: "cotidie",
      name: "Cotidie",
      tagline: "Oración y Plan de Vida en el bolsillo, sin depender de internet.",
      description:
        "App católica de oración y Plan de Vida (oraciones, santoral, EPUB, audios, recordatorios y widgets) que funciona offline. La lancé como APK Android y PWA; la ideé y dirigí con asistencia de IA. Incluye Cotidie Novum, un actualizador que descarga releases verificados desde GitHub.",
      role: "Ideé, dirigí y construí con asistencia de IA",
      tech: [
        "Next.js 15",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Capacitor 8",
        "epub.js",
        "PWA",
        "Android",
        "companion Novum",
        "GitHub Releases",
        "Vercel",
      ],
      status: "En desarrollo activo; uso real en Android y web",
      links: [
        { label: "PWA", href: "https://pwa-xi-jet.vercel.app" },
        {
          label: "APK",
          href: "https://github.com/CotidieApp/cotidie-web/releases/latest/download/cotidie-latest.apk",
        },
        { label: "Sitio", href: "https://cotidieapp.github.io/cotidie-web/" },
        { label: "App", href: "https://github.com/CotidieApp/pwa" },
        { label: "Novum", href: "https://github.com/CotidieApp/cotidie-novum" },
      ],
      logo: "/images/cotidie-logo.png",
      image: "/images/cotidie-shot-1.png",
      imageAlt: "Pantalla de inicio de Cotidie",
      visualKind: "phone",
    },
    {
      id: "inspirat",
      name: "inspíraT",
      tagline:
        "Escritura privada offline-first, con sync, comentarios y autoalojamiento.",
      description:
        "Plataforma para escribir en Android sin conexión, sincronizar capítulos, compartir con permisos (leer/comentar/sugerir/editar) y exportar TXT/Markdown/PDF. Cliente Flutter local-first (SQLite + cola) y API FastAPI con Postgres; MVP en producción. La ideé desde mi propia práctica de escritura e implementé con asistencia de IA.",
      role: "Ideé, dirigí y construí con asistencia de IA",
      tech: [
        "Flutter",
        "Riverpod",
        "SQLite",
        "FastAPI",
        "SQLAlchemy",
        "Alembic",
        "Postgres",
        "Docker",
        "Resend",
        "Sentry",
      ],
      status: "MVP en producción; app Android 0.1.0",
      links: [
        { label: "Código", href: "https://github.com/CotidieApp/inspirat" },
        { label: "API", href: "https://inspirat-api.onrender.com" },
      ],
      logo: "/images/inspirat-logo.png",
      image: "/images/inspirat-shot-1.png",
      imageAlt: "Pantalla de inspíraT en Android",
      visualKind: "phone",
    },
    {
      id: "el-markot",
      name: "El Markot",
      tagline: "De manuscrito/EPUB a libro maquetado con Typst.",
      description:
        "Pipeline editorial para mi novela El Markot: Typst (contenido separado de metadata/plantilla) y scripts Python para importar EPUB y compilar. Une worldbuilding con tooling; yo escribo la historia y armo la maquetación con asistencia de IA. Sin spoilers.",
      role: "Ideé, dirigí y construí con asistencia de IA",
      tech: ["Typst", "Python"],
      status: "Libro estructurado completo; builds locales",
      links: [],
      privateNote: "Proyecto privado",
      image: "/images/markot-cover.png",
      imageAlt: "Portada de El Markot: Eclest y los Diez Reinos",
      visualKind: "cover",
    },
  ],
};
