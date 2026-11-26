/**
 * Central configuration — identity, verified links, navigation, curated content.
 * Facts were verified on the teacher's official public channels (accessed 2026-11-26).
 */
export const identity = {
  name: 'Soufiane Assila',
  shortName: 'Prof Soufiane Assila',
  arabicName: 'عسيلة',
  role: 'Enseignant de physique et chimie',
};

/** Verified official channels only. */
export const links = {
  instagram: 'https://www.instagram.com/prof_soufiane_assila/',
  instagramDm: 'https://ig.me/m/prof_soufiane_assila',
  instagramHandle: '@prof_soufiane_assila',
  youtube: 'https://www.youtube.com/@prof_soufiane',
  youtubeHandle: '@Prof_soufiane',
  /**
   * WhatsApp number — to be inserted on the teacher's approval (international format, digits only,
   * e.g. '2126XXXXXXXX'). While null, the WhatsApp button is not rendered.
   */
  whatsapp: null as string | null,
  studio: 'https://mansourtechnologies.com/',
};

export const whatsappHref = links.whatsapp ? `https://wa.me/${links.whatsapp.replace(/\D/g, '')}` : null;

export const notice = {
  text: 'Concept de site internet proposé par Mansour Technologies — Démonstration non officielle.',
  footer: 'Concept digital proposé par Mansour Technologies.',
};

/** Single-page anchors. */
export const nav = [
  { id: 'professeur', label: 'Le professeur' },
  { id: 'approche', label: 'Approche' },
  { id: 'niveaux', label: 'Niveaux' },
  { id: 'videos', label: 'Vidéos' },
  { id: 'etudier', label: 'Étudier avec moi' },
  { id: 'contact', label: 'Contact' },
] as const;

/** Levels and chapter themes as they appear in the titles of his published lessons. */
export const levels = [
  {
    code: '2BAC',
    name: '2ᵉ année bac',
    note: 'L’essentiel de la chaîne',
    chapters: ['Ondes mécaniques progressives', 'Ondes lumineuses', 'Décroissance radioactive', 'Dipôle RL', 'Lois de Newton', 'Chute verticale', 'Mouvement plan', 'Satellites et planètes', 'Suivi temporel', 'Acide-base', 'Piles et électrolyse', 'Chimie organique'],
  },
  {
    code: '1BAC',
    name: '1ʳᵉ année bac',
    note: 'Mécanique et mesure en chimie',
    chapters: ['Travail et puissance d’une force', 'Énergie cinétique, potentielle et mécanique', 'Mouvement de rotation', 'Quantité de matière', 'Concentration et solutions électrolytiques'],
  },
  {
    code: '3AC',
    name: '3ᵉ année collège',
    note: 'Les bases, posées tôt',
    chapters: ['La loi d’Ohm', 'Poids et masse', 'Équilibre d’un corps'],
  },
] as const;

/** Curated official videos (IDs verified via YouTube oEmbed, author "Soufiane Assila"). */
export const videos = [
  { id: 'OtBGhMTDc4o', title: 'Les ondes mécaniques progressives périodiques', level: '2BAC', topic: 'Physique · Ondes' },
  { id: 'vJaXbNFYof0', title: 'Acido-basique — définitions, équations et taux d’avancement', level: '2BAC', topic: 'Chimie · Acide-base' },
  { id: 'XE6q5SRauRc', title: 'Énergie cinétique, potentielle et mécanique', level: '1BAC', topic: 'Physique · Mécanique' },
  { id: 'kGuM9v01myM', title: 'La loi d’Ohm — cours et exercices corrigés', level: '3AC', topic: 'Physique · Électricité' },
] as const;

export const theme = { colorMidnight: '#0C1A36' };
