/**
 * Central configuration — identity, links, navigation, theme references.
 * Every factual item here was verified on the teacher's official public channels
 * (accessed 2026-11-26). Anything illustrative is flagged as such in the UI.
 */
export const identity = {
  name: 'Soufiane Assila',
  shortName: 'Prof Soufiane Assila',
  arabicName: 'عسيلة',
  role: 'Enseignant de physique et chimie',
  subject: 'Physique-chimie',
  /** Levels that appear in the teacher's public lessons (YouTube titles). */
  levels: ['3AC', '1BAC', '2BAC'] as const,
  languages: 'Français et darija',
};

export const links = {
  instagram: 'https://www.instagram.com/prof_soufiane_assila/',
  instagramHandle: '@prof_soufiane_assila',
  youtube: 'https://www.youtube.com/@prof_soufiane',
  youtubeHandle: '@Prof_soufiane',
  studio: 'https://mansourtechnologies.com/',
};

export const notice = {
  text: 'Concept de site internet proposé par Mansour Technologies — Démonstration non officielle.',
  footer: 'Concept digital proposé par Mansour Technologies.',
};

export const nav = [
  { href: '', label: 'Accueil' },
  { href: 'a-propos/', label: 'À propos' },
  { href: 'cours/', label: 'Cours' },
  { href: 'ressources/', label: 'Ressources' },
  { href: 'laboratoire/', label: 'Laboratoire' },
  { href: 'espace-eleve/', label: 'Espace élève' },
  { href: 'contact/', label: 'Contact' },
] as const;

export const levelLabels: Record<string, string> = {
  '3AC': '3ᵉ année collège',
  '1BAC': '1ʳᵉ année bac',
  '2BAC': '2ᵉ année bac',
};

/** Public facts with the date they were read (shown on À propos). */
export const publicFacts = {
  accessed: '26 novembre 2026',
  youtubeVideos: 60,
  youtubeSubscribers: '5,34 k',
  instagramFollowers: '47,6 k',
};

export const theme = {
  colorMidnight: '#0C1A36',
  colorIvory: '#F5F1E6',
};
