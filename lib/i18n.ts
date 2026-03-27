import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import ruTranslation from '../src/locales/ru.json';

const resources = {
  ru: {
    translation: ruTranslation,
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ru',
    fallbackLng: 'ru',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
