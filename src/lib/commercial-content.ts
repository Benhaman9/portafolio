import { content, type SiteContent } from "@/lib/content";

export const commercialContent: SiteContent = {
  ...content,
  portrait: undefined,
  role: "Desarrollo de soluciones digitales y automatización",
  availability: "Disponible para conversar sobre proyectos y colaboraciones.",
  shortBio:
    "Desarrollo herramientas digitales orientadas a simplificar tareas repetitivas, organizar información y mejorar la experiencia de uso. Combino el diseño de producto con la automatización de procesos para transformar necesidades concretas en soluciones funcionales.",
  aiFraming:
    "Mi método de trabajo parte del problema: defino el alcance, diseño un flujo de uso, dirijo el desarrollo con asistencia de inteligencia artificial y valido los resultados. Aquí puedes conocer aplicaciones, integraciones y herramientas que he construido y utilizo en proyectos propios.",
  aiSubtitle:
    "Convierto necesidades concretas en herramientas digitales que simplifican el trabajo.",
  education: [],
  skillsNote:
    "Tecnologías utilizadas en mis proyectos, con desarrollo asistido por IA y validación de los resultados.",
  social: {
    linkedin: content.social.linkedin,
    github: content.social.github,
  },
  sections: {
    ...content.sections,
    contactLead:
      "¿Tienes un proceso que te gustaría simplificar o una idea de producto digital? Escríbeme para conversar sobre una posible solución.",
  },
};
