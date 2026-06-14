import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      fr: {
        translation: {
          welcome: 'Bienvenue sur PISTE',
          home: 'Accueil',
          chantiers: 'Chantiers',
          mobilisation: 'Mobilisation',
          contributions: 'Contributions',
          dashboard: 'Tableau de bord',
          login: 'Connexion',
          logout: 'Déconnexion'
        },
      },
      moo: {
        translation: {
          welcome: 'Ne yibeogo PISTE zugu'
        }
      }
    },
  });

export default i18n;
