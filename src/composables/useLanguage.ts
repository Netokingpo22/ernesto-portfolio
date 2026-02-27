import { ref } from 'vue'
import { i18n } from '@/i18n'

const language = ref<'es' | 'en'>((localStorage.getItem('lang') as 'es' | 'en') || 'es')

export function useLanguage() {
  const setLanguage = (value: 'es' | 'en') => {
    language.value = value
    localStorage.setItem('lang', value)

    i18n.global.locale.value = value
  }

  const toggleLanguage = () => {
    setLanguage(language.value === 'es' ? 'en' : 'es')
  }

  return { language, toggleLanguage }
}
