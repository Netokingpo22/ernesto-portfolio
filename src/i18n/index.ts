import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    hero: {
      title: 'Backend Developer',
    },
  },
  es: {
    hero: {
      title: 'Desarrollador Backend',
    },
  },
}

export const i18n = createI18n({
  legacy: false,
  locale: 'es',
  fallbackLocale: 'en',
  messages,
})
