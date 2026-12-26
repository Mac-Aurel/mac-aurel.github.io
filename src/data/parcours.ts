// Une entrée = un arrêt de caméra (même ordre que les vues 1 à 6 de src/scene/vues.ts).
import type { Bi, BiListe } from './i18n'
export interface Etape { id: string; periode: Bi; lieu: Bi; role: Bi; points?: BiListe; note?: Bi }
export const PARCOURS: Etape[] = [
  {
    id: 'epitech', periode: { fr: '2021 à 2024', en: '2021 to 2024' }, lieu: { fr: 'EPITECH, Paris', en: 'EPITECH, Paris' }, role: { fr: 'Bachelor en ingénierie logicielle', en: 'Bachelor’s in software engineering' },
    points: { fr: ['C, C++, Haskell, DevOps et IA : des bases de développeur qui me servent tous les jours'], en: ['C, C++, Haskell, DevOps and AI: developer foundations I use every day'] },
  },
  {
    id: 'gomycode', periode: { fr: 'Septembre à décembre 2022', en: 'September to December 2022' }, lieu: { fr: 'GOMYCODE, Abidjan', en: 'GOMYCODE, Abidjan' }, role: { fr: 'Stagiaire data scientist', en: 'Data scientist intern' },
    points: {
      fr: ['Plus de 100 000 enregistrements étudiants nettoyés et structurés', 'Facteurs de décrochage identifiés, tableaux de bord pour cibler les étudiants à risque'],
      en: ['Over 100,000 student records cleaned and structured', 'Dropout factors identified, dashboards to spot students at risk'],
    },
  },
  {
    id: 'hackathon', periode: { fr: 'Janvier 2024', en: 'January 2024' }, lieu: { fr: '1re place, Multimodal AI Hackathon', en: '1st place, Multimodal AI Hackathon' }, role: { fr: 'Entrepreneur First, Paris', en: 'Entrepreneur First, Paris' },
    points: { fr: ['Un modèle qui détecte un braquage en 13 secondes, en croisant vidéosurveillance et son'], en: ['A model that detects a robbery in 13 seconds by combining CCTV footage and sound'] },
  },
  {
    id: 'yakou', periode: { fr: 'Février à juin 2024', en: 'February to June 2024' }, lieu: { fr: 'Focus YAKOU, Paris', en: 'Focus YAKOU, Paris' }, role: { fr: 'Stagiaire data analyst', en: 'Data analyst intern' },
    points: {
      fr: ['Données de 23 campagnes publicitaires centralisées en Python et SQL', 'KPI et tableaux de bord partagés avec les chefs de projet et les marques', 'Recommandations reprises pour ajuster les campagnes'],
      en: ['Data from 23 ad campaigns brought together with Python and SQL', 'KPIs and dashboards shared with project managers and brands', 'Recommendations used to adjust the campaigns'],
    },
  },
  {
    id: 'cesure', periode: { fr: '2024 à 2025', en: '2024 to 2025' }, lieu: { fr: 'Année de césure', en: 'Gap year' }, role: { fr: 'Projet entrepreneurial et voyages', en: 'Starting a business, and travelling' },
    points: { fr: ['Une tentative de création d’entreprise, puis le choix de terminer mes études en alternance'], en: ['I tried to launch my own company, then chose to finish my degree through a work-study programme'] },
  },
  {
    id: 'heineken', periode: { fr: 'Depuis septembre 2025', en: 'Since September 2025' }, lieu: { fr: 'HEINEKEN France', en: 'HEINEKEN France' },
    role: { fr: 'Alternant Data Management & Advanced Analysis Officer, Rueil-Malmaison', en: 'Data Management & Advanced Analysis Officer (work-study), Rueil-Malmaison' },
    points: {
      fr: ['Score qualité fournisseurs passé de 71 % à 99,7 %', '47 000 tiers SAP contrôlés, plus de 1 100 entreprises fermées détectées', 'Création d’un produit fini : de plusieurs mois à 10 jours'],
      en: ['Supplier quality score raised from 71% to 99.7%', '47,000 SAP business partners checked, over 1,100 closed companies found', 'Creating a finished product: from several months to 10 days'],
    },
    note: { fr: 'En parallèle : Master IA & Big Data à l’ESGI, Paris (2025 à 2027)', en: 'Alongside: Master’s in AI & Big Data at ESGI, Paris (2025 to 2027)' },
  },
]
