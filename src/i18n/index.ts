import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    hero: {
      role: 'Backend Engineer',
      description:
        'I design and build reliable backend systems, focusing on clarity, performance, and maintainability. Experience working with REST APIs, relational databases, and production environments.',
      projects: 'View Projects',
      contact: 'Contact',
    },
  },
  es: {
    hero: {
      role: 'Ingeniero Backend',
      description:
        'Diseño y construyo sistemas backend confiables, enfocados en claridad, rendimiento y mantenibilidad. Experiencia trabajando con APIs REST, bases de datos relacionales y entornos de producción.',
      projects: 'Ver Proyectos',
      contact: 'Contacto',
    },
  },
}

export const i18n = createI18n({
  legacy: false,
  locale: 'es',
  fallbackLocale: 'en',
  messages,
})
