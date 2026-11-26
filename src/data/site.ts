/**
 * Central configuration — identity, verified links, navigation, curated content, his own words.
 * Facts were verified on the teacher's official public channels (accessed 2026-11-26).
 * Quotes marked `source` are verbatim from his public YouTube titles/descriptions or Instagram bio.
 */
export const identity = {
  name: 'Soufiane Assila',
  shortName: 'Prof Soufiane Assila',
  arabicName: 'عسيلة',
  role: 'Enseignant de physique et chimie',
  channel: 'Soufiane Assila',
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

/** His own words (verbatim), with where they appear. */
export const voice = {
  promise: { ar: 'الفيزياء والكيمياء غادي تولّي ساهلة بإذن الله', source: 'Description YouTube — « Les ondes lumineuses », 2BAC 2027' },
  fromZero: { ar: 'من الصفر حتى الاحتراف', source: 'Titres de ses cours YouTube' },
  motto: { ar: 'و قل ربي زدني علما', source: 'Bio Instagram' },
  farewell: { ar: 'بالتوفيق لجميع تلاميذ البكالوريا', source: 'Description YouTube — « Acido-basique Partie 1 »' },
  tagline: { fr: 'Cours · Astuces · Motivation', source: 'Bandeau de ses miniatures YouTube' },
  triad: { fr: ['Comprendre', 'Appliquer', 'Réussir'], source: 'Miniature « Concentration et solutions électrolytiques »' },
};

/** Single-page anchors. */
export const nav = [
  { id: 'professeur', label: 'Le prof' },
  { id: 'methode', label: 'La méthode' },
  { id: 'niveaux', label: 'Niveaux' },
  { id: 'videos', label: 'Cours en vidéo' },
  { id: 'etudier', label: 'Étudier avec lui' },
  { id: 'contact', label: 'Contact' },
] as const;

/** Levels and chapters exactly as they appear in the titles of his published lessons. */
export const levels = [
  {
    code: '2BAC',
    name: '2ᵉ année bac',
    note: 'Préparation National 2027',
    chapters: ['Les ondes mécaniques progressives', 'Les ondes lumineuses', 'Le nucléaire — Partie 1 & 2', 'Dipôle RC · RL · RLC', 'Lois de Newton', 'Chute verticale', 'Mouvement plan (projectile)', 'Planètes & satellites', 'Suivi temporel', 'Acido-basique — Partie 1', 'Les piles · Électrolyse', 'Chimie organique (masterclass)'],
  },
  {
    code: '1BAC',
    name: '1ʳᵉ année bac',
    note: 'Cours complet + méthodes & exercices',
    chapters: ['Travail et puissance d’une force', 'Énergie cinétique, potentielle, mécanique', 'Mouvement de rotation', 'Quantité de matière', 'Concentration & solutions électrolytiques'],
  },
  {
    code: '3AC',
    name: '3ᵉ année collège',
    note: 'Cours + exercices corrigés',
    chapters: ['La loi d’Ohm', 'Équilibre d’un corps soumis à deux forces', 'Poids & masse'],
  },
] as const;

/**
 * Official YouTube posters. Images are hotlinked from i.ytimg.com (never rehosted) and every poster is the
 * play control of THAT SAME video. Chosen from the asset dossier (internal).
 */
export const posters = {
  hero: {
    id: 'hdUMBVEEjJE',
    title: 'Mouvement des planètes & satellites — Cours détaillé + astuces BAC',
    img: 'https://i.ytimg.com/vi_webp/hdUMBVEEjJE/maxresdefault.webp',
    duration: '36 min',
    level: '2BAC',
  },
  portrait: {
    id: '-tyoYiluj7g',
    title: 'Électrolyse — Cours détaillé + méthode BAC',
    img: 'https://i.ytimg.com/vi_webp/-tyoYiluj7g/maxresdefault.webp',
    duration: '18 min',
    level: '2BAC',
  },
  board: {
    id: 'QfYfxzbBong',
    title: 'Électricité 2BAC — Live Instagram replay',
    img: 'https://i.ytimg.com/vi_webp/QfYfxzbBong/hq3.webp',
    duration: '2 h 13',
    level: '2BAC',
  },
} as const;

/** Curated official videos (IDs verified via YouTube oEmbed, author "Soufiane Assila"); his real titles. */
export const videos = [
  { id: 'WOwrtPe9kaI', title: 'Acido-basique 2BAC — Partie 1 : acide avec l’eau', ar: 'شرح شامل من الصفر', level: '2BAC', duration: '1 h 22', kind: 'Cours complet', featured: true },
  { id: 'XE6q5SRauRc', title: 'Énergie cinétique + potentielle + mécanique', ar: 'من الصفر حتى الاحتراف', level: '1BAC', duration: '1 h 03', kind: 'Cours complet' },
  { id: 'z8YgOKMec3Q', title: 'Les ondes mécaniques — exercices corrigés', ar: 'حل جميع أنواع التمارين بسهولة', level: '2BAC', duration: '21 min', kind: 'Exercices' },
  { id: 'kGuM9v01myM', title: 'La loi d’Ohm — cours + exercices corrigés', ar: '', level: '3AC', duration: '52 min', kind: 'Cours + exercices' },
  { id: 'C5E5nv6cJrA', title: 'Ondes mécaniques progressives — Live', ar: '', level: '2BAC', duration: '1 h 10', kind: 'Live Instagram' },
] as const;

/** YouTube's own WebP thumbnails (lighter than JPEG); sddefault is 4:3 letterboxed, cropped by a 16:9 frame. */
export const ytThumb = (id: string, q: 'sddefault' | 'maxresdefault' = 'maxresdefault') => `https://i.ytimg.com/vi_webp/${id}/${q}.webp`;

export const theme = { colorNight: '#070F2B' };
