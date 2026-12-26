// Les panneaux de la galerie. Le détail d'un projet est dans src/content/projets/<slug>.<langue>.md
import type { Bi } from './i18n'
export interface Projet { slug: string; nom: Bi; meta: Bi; code?: string; site?: string; image?: string; video?: string }
export interface Panneau { id: string; titre: Bi; sous: Bi; image: string; projets: Projet[]; pied?: Bi }
const g = (r: string) => `https://github.com/Mac-Aurel/${r}`
const b = (fr: string, en: string): Bi => ({ fr, en })
export const PANNEAUX: Panneau[] = [
  { id: 'heineken', image: 'couv-heineken.webp', titre: b('En entreprise', 'At work'), sous: b('HEINEKEN France, depuis 2025', 'HEINEKEN France, since 2025'), pied: b('Power BI, Power Apps, Power Automate, Dataverse, SAP, PySpark', 'Power BI, Power Apps, Power Automate, Dataverse, SAP, PySpark'), projets: [
    { slug: 'dq-sentinel', nom: b('DQ Sentinel', 'DQ Sentinel'), meta: b('47 000 tiers SAP contrôlés', '47,000 SAP partners checked') },
    { slug: 'suivi-qualite', nom: b('Suivi mensuel de la qualité', 'Monthly quality tracking'), meta: b('De 71 % à 99,7 %', 'From 71% to 99.7%') },
    { slug: 'creation-produits', nom: b('Création des produits finis', 'Finished product creation'), meta: b('De plusieurs mois à 10 jours', 'Months down to 10 days') },
    { slug: 'onboarding-fournisseurs', nom: b('Onboarding fournisseurs', 'Supplier onboarding'), meta: b('Zéro relance manuelle', 'No manual chasing') },
  ] },
  { id: 'ia', image: 'langue-des-signes.jpg', titre: b('IA et vérification', 'AI and fact-checking'), sous: b('Python, TensorFlow, LLM, RAG', 'Python, TensorFlow, LLM, RAG'), projets: [
    { slug: 'zetruth', nom: b('zetruth', 'zetruth'), meta: b('Fact-checking de débats, en cours', 'Debate fact-checking, in progress'), code: g('zetruth') },
    { slug: 'ohara', nom: b('Ohara', 'Ohara'), meta: b('Agrégateur d’actualités et RAG, en équipe', 'News aggregator with RAG, team project'), code: g('ohara') },
    { slug: 'guardian-ai', nom: b('Guardian AI', 'Guardian AI'), meta: b('1re place en hackathon', '1st place at a hackathon'), video: 'guardian-ai' },
    { slug: 'langue-des-signes', nom: b('Langue des signes', 'Sign language'), meta: b('Reconnaissance en direct à la webcam', 'Live webcam recognition'), code: g('Reconnaissance-langage-des-signes'), video: 'langue-des-signes' },
    { slug: 'apprentissage-renforcement', nom: b('Apprentissage par renforcement', 'Reinforcement learning'), meta: b('Algorithmes comparés, à trois', 'Algorithms compared, team of three'), code: g('deep-reinforcment-learning') },
  ] },
  { id: 'data', image: 'couv-data.webp', titre: b('Data et modèles', 'Data and models'), sous: b('SQL, Architecture, Machine learning', 'SQL, Architecture, Machine learning'), projets: [
    { slug: 'episodes-extremes', nom: b('Épisodes météo extrêmes', 'Extreme weather episodes'), meta: b('Architecture Big Data', 'Big data architecture'), code: g('MeteoClimat-Architecture-Big-Data') },
    { slug: 'ingestion-erp', nom: b('Ingestion de données ERP', 'ERP data ingestion'), meta: b('XML vers PostgreSQL', 'XML to PostgreSQL'), code: g('Ingestion-an-Cleaning-Data-for-ERP-solution') },
    { slug: 'covid-klse', nom: b('Covid-19 et bourse malaisienne', 'Covid-19 and the Malaysian market'), meta: b('SQL Server et tableau de bord', 'SQL Server and dashboard'), image: 'covid-klse.webp' },
    { slug: 'accidents-route', nom: b('Gravité des accidents de la route', 'Road accident severity'), meta: b('AutoML, données 2023', 'AutoML, 2023 data'), code: g('carcrash') },
    { slug: 'maladies-plantes', nom: b('Maladies des plantes', 'Plant diseases'), meta: b('CNN, AUC de 0,98', 'CNN, 0.98 AUC'), code: g('plant-patology'), image: 'maladies-plantes.webp' },
  ] },
  { id: 'produits', image: 'couv-produits.webp', titre: b('Produits', 'Products'), sous: b('Next.js, React Native, Supabase', 'Next.js, React Native, Supabase'), projets: [
    { slug: 'raise-ur-voice', nom: b('Raise ur voice', 'Raise ur voice'), meta: b('Crises oubliées, open source', 'Forgotten crises, open source'), code: g('raiseurvoice') },
    { slug: 'grove', nom: b('grove', 'grove'), meta: b('Application mobile de planification', 'Mobile planning app'), code: g('grove') },
  ] },
]
