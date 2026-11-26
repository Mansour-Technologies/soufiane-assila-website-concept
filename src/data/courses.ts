/**
 * Course catalogue.
 * - Levels and chapter themes mirror lessons publicly published on the teacher's YouTube channel.
 * - `video` IDs are official videos from that channel (verified via YouTube oEmbed, 2026-11-26).
 * - Summaries, objectives, methods and errors are ORIGINAL sample texts written for this
 *   demonstration (labelled in the UI) and must be validated/replaced by the teacher.
 * Formulas are trusted, authored HTML (italic variables, sub/sup).
 */
export type Level = '3AC' | '1BAC' | '2BAC';
export type Subject = 'Physique' | 'Chimie';

export interface Course {
  slug: string;
  title: string;
  level: Level;
  subject: Subject;
  category: string;
  summary: string;
  objectives: string[];
  formulas: { html: string; note: string }[];
  method: string[];
  errors: { wrong: string; right: string }[];
  video?: { id: string; title: string };
  resources?: string[];
  quiz?: string;
  lab?: boolean;
}

/** Section labels used for the demo progress tracker on every course page. */
export const courseSections = [
  'Le phénomène',
  'Les lois et relations',
  'La méthode',
  'Erreurs fréquentes',
] as const;

export const courses: Course[] = [
  // ───────────── 2BAC · Physique ─────────────
  {
    slug: 'ondes-mecaniques-progressives',
    title: 'Ondes mécaniques progressives',
    level: '2BAC',
    subject: 'Physique',
    category: 'Ondes',
    summary:
      "Une perturbation se propage de proche en proche dans un milieu matériel : l’énergie voyage, la matière reste sur place. On apprend à lire un retard, une célérité et, pour une onde périodique, une longueur d’onde.",
    objectives: [
      'Distinguer onde transversale et onde longitudinale',
      'Calculer une célérité à partir d’un retard temporel',
      'Relier longueur d’onde, période et célérité',
    ],
    formulas: [
      { html: '<i>v</i> = <i>d</i> / <i>τ</i>', note: 'célérité, distance entre deux points, retard' },
      { html: '<i>λ</i> = <i>v</i> · <i>T</i> = <i>v</i> / <i>N</i>', note: 'onde progressive périodique' },
      { html: '<i>y</i><sub>M</sub>(<i>t</i>) = <i>y</i><sub>S</sub>(<i>t</i> − <i>τ</i>)', note: 'le point M reproduit le mouvement de la source avec un retard τ = SM / v' },
    ],
    method: [
      'Repérer sur le document s’il s’agit d’un enregistrement temporel y(t) ou d’un aspect du milieu y(x).',
      'Sur y(t), mesurer une période T ; sur y(x), mesurer une longueur d’onde λ.',
      'Identifier deux points et leur retard τ, puis appliquer v = d / τ.',
      'Vérifier la cohérence : λ = v·T doit redonner la valeur mesurée.',
    ],
    errors: [
      { wrong: 'Confondre la célérité de l’onde et la vitesse d’un point du milieu.', right: 'La célérité est une propriété du milieu ; les points oscillent autour de leur position.' },
      { wrong: 'Lire une période sur un graphe y(x).', right: 'Sur un graphe en fonction de x, la distance entre deux crêtes est λ, pas T.' },
    ],
    video: { id: 'OtBGhMTDc4o', title: 'Les ondes mécaniques progressives périodiques – 2BAC' },
    resources: ['formulaire-ondes'],
    quiz: 'ondes',
  },
  {
    slug: 'ondes-lumineuses',
    title: 'Propagation des ondes lumineuses',
    level: '2BAC',
    subject: 'Physique',
    category: 'Ondes',
    summary:
      "La lumière se comporte comme une onde : elle se diffracte, et sa célérité dépend du milieu. La diffraction par une fente permet même de mesurer une longueur d’onde.",
    objectives: [
      'Exploiter la relation θ = λ / a',
      'Utiliser l’indice de réfraction n = c / v',
      'Expliquer la dispersion de la lumière blanche par un prisme',
    ],
    formulas: [
      { html: '<i>θ</i> = <i>λ</i> / <i>a</i>', note: 'écart angulaire de diffraction (θ en radians)' },
      { html: 'tan <i>θ</i> ≈ <i>θ</i> = <i>L</i> / (2<i>D</i>)', note: 'L : largeur de la tache centrale, D : distance fente-écran' },
      { html: '<i>n</i> = <i>c</i> / <i>v</i>', note: 'indice du milieu, c = 3,00 × 10<sup>8</sup> m·s<sup>−1</sup>' },
    ],
    method: [
      'Faire un schéma : fente, écran, tache centrale de largeur L, distance D.',
      'Écrire les deux expressions de θ et les égaler : λ / a = L / (2D).',
      'Isoler la grandeur demandée et convertir toutes les longueurs en mètres.',
    ],
    errors: [
      { wrong: 'Utiliser L au lieu de L/2 dans tan θ.', right: 'θ est le demi-angle : il intercepte la moitié de la tache centrale.' },
      { wrong: 'Penser que la fréquence change en entrant dans le verre.', right: 'La fréquence est fixée par la source ; ce sont v et λ qui changent.' },
    ],
    video: { id: 'M1W5kfNEOKE', title: 'Les ondes lumineuses | cours complet 2BAC' },
    resources: ['formulaire-ondes'],
    quiz: 'ondes',
  },
  {
    slug: 'decroissance-radioactive',
    title: 'Décroissance radioactive',
    level: '2BAC',
    subject: 'Physique',
    category: 'Nucléaire',
    summary:
      "Un noyau instable se désintègre de façon aléatoire, mais une population de noyaux suit une loi exponentielle très précise — ce qui permet de dater des roches ou des fossiles.",
    objectives: [
      'Écrire une équation de désintégration avec les lois de Soddy',
      'Exploiter la loi N(t) = N₀ e<sup>−λt</sup>',
      'Relier demi-vie et constante radioactive',
    ],
    formulas: [
      { html: '<i>N</i>(<i>t</i>) = <i>N</i><sub>0</sub> e<sup>−<i>λt</i></sup>', note: 'loi de décroissance' },
      { html: '<i>t</i><sub>1/2</sub> = ln 2 / <i>λ</i>', note: 'demi-vie' },
      { html: '<i>a</i>(<i>t</i>) = <i>λ</i> · <i>N</i>(<i>t</i>)', note: 'activité, en becquerels (Bq)' },
    ],
    method: [
      'Écrire l’équation de désintégration en conservant A (nucléons) et Z (charge).',
      'Pour une datation, écrire a(t) = a₀ e<sup>−λt</sup> puis passer au logarithme.',
      'Isoler t = (t½ / ln 2) · ln(a₀ / a).',
    ],
    errors: [
      { wrong: 'Croire qu’après deux demi-vies il ne reste plus rien.', right: 'Après n demi-vies, il reste N₀ / 2ⁿ noyaux.' },
      { wrong: 'Mélanger les unités de λ et de t.', right: 'λ et t doivent être dans des unités inverses (s⁻¹ et s, ou an⁻¹ et an).' },
    ],
    video: { id: 'PjjpstrDm0o', title: 'Nucléaire partie 2 — décroissance radioactive et datation | 2BAC' },
    resources: ['formulaire-nucleaire'],
  },
  {
    slug: 'noyaux-et-desintegrations',
    title: 'Composition du noyau et désintégrations α, β, γ',
    level: '2BAC',
    subject: 'Physique',
    category: 'Nucléaire',
    summary:
      "Protons, neutrons, isotopes : avant la décroissance, il faut savoir lire le symbole d’un noyau (A, Z) et reconnaître le type de désintégration à partir des particules émises.",
    objectives: [
      'Lire la composition d’un noyau à partir de son symbole',
      'Identifier les radioactivités α, β⁻, β⁺ et l’émission γ',
      'Appliquer les lois de conservation de Soddy',
    ],
    formulas: [
      { html: '<i>N</i> = <i>A</i> − <i>Z</i>', note: 'nombre de neutrons' },
      { html: '<sup>A</sup><sub>Z</sub>X → <sup>A−4</sup><sub>Z−2</sub>Y + <sup>4</sup><sub>2</sub>He', note: 'désintégration α' },
      { html: '<sup>A</sup><sub>Z</sub>X → <sup>A</sup><sub>Z+1</sub>Y + <sup>0</sup><sub>−1</sub>e', note: 'désintégration β⁻' },
    ],
    method: [
      'Écrire les nombres A et Z de chaque côté de la flèche.',
      'Poser les deux conservations : ΣA avant = ΣA après, ΣZ avant = ΣZ après.',
      'Identifier l’élément fils grâce à son numéro atomique Z.',
    ],
    errors: [
      { wrong: 'Penser que l’émission γ change le noyau en un autre élément.', right: 'Le rayonnement γ accompagne la désexcitation du noyau fils : A et Z ne changent pas.' },
    ],
    video: { id: 'lXJJ_NGV4Q0', title: '2BAC — composition du noyau, désintégrations α β γ' },
    resources: ['formulaire-nucleaire'],
  },
  {
    slug: 'dipole-rc',
    title: 'Le dipôle RC',
    level: '2BAC',
    subject: 'Physique',
    category: 'Électricité',
    summary:
      "Un condensateur ne se charge pas instantanément : la tension à ses bornes suit une exponentielle dont le rythme est fixé par τ = RC. C’est le chapitre où l’équation différentielle prend tout son sens.",
    objectives: [
      'Établir l’équation différentielle de la charge',
      'Vérifier la solution uC(t) = E(1 − e<sup>−t/τ</sup>)',
      'Déterminer τ graphiquement de deux façons',
    ],
    formulas: [
      { html: '<i>RC</i> · d<i>u</i><sub>C</sub>/d<i>t</i> + <i>u</i><sub>C</sub> = <i>E</i>', note: 'équation différentielle (charge)' },
      { html: '<i>u</i><sub>C</sub>(<i>t</i>) = <i>E</i> (1 − e<sup>−<i>t</i>/<i>τ</i></sup>)', note: 'solution, avec τ = RC' },
      { html: '<i>i</i> = <i>C</i> · d<i>u</i><sub>C</sub>/d<i>t</i>', note: 'intensité dans la branche du condensateur' },
      { html: '<i>E</i><sub>e</sub> = ½ <i>C</i> <i>u</i><sub>C</sub><sup>2</sup>', note: 'énergie électrique stockée' },
    ],
    method: [
      'Écrire la loi d’additivité des tensions : u_R + u_C = E.',
      'Remplacer u_R = R·i puis i = C·du_C/dt.',
      'Pour τ : lire t quand u_C = 0,63 E, ou l’abscisse où la tangente à l’origine coupe l’asymptote u = E.',
    ],
    errors: [
      { wrong: 'Croire que le condensateur est « plein » à t = τ.', right: 'À t = τ, u_C ≈ 63 % de E ; on considère la charge terminée vers t ≈ 5τ.' },
      { wrong: 'Oublier les conversions µF → F et kΩ → Ω.', right: 'Avec R en ohms et C en farads, τ = RC est en secondes.' },
    ],
    resources: ['methode-tau'],
    quiz: 'rc',
    lab: true,
  },
  {
    slug: 'dipole-rl',
    title: 'Le dipôle RL',
    level: '2BAC',
    subject: 'Physique',
    category: 'Électricité',
    summary:
      "La bobine s’oppose aux variations du courant : l’intensité s’établit progressivement avec une constante de temps τ = L / R. Même structure mathématique que le dipôle RC — c’est une excellente nouvelle.",
    objectives: [
      'Écrire la tension aux bornes d’une bobine u = ri + L di/dt',
      'Établir l’équation différentielle vérifiée par i(t)',
      'Comparer les dipôles RC et RL',
    ],
    formulas: [
      { html: '<i>u</i><sub>L</sub> = <i>r i</i> + <i>L</i> · d<i>i</i>/d<i>t</i>', note: 'bobine d’inductance L et de résistance r' },
      { html: '<i>i</i>(<i>t</i>) = (<i>E</i>/<i>R</i><sub>t</sub>) (1 − e<sup>−<i>t</i>/<i>τ</i></sup>)', note: 'établissement du courant, τ = L / R<sub>t</sub>' },
      { html: '<i>E</i><sub>m</sub> = ½ <i>L i</i><sup>2</sup>', note: 'énergie magnétique' },
    ],
    method: [
      'Additivité des tensions sur la maille.',
      'Remplacer chaque tension par son expression en fonction de i.',
      'Mettre l’équation sous la forme τ di/dt + i = I_p pour lire τ et I_p directement.',
    ],
    errors: [
      { wrong: 'Oublier la résistance interne r de la bobine.', right: 'R_t = R + r intervient dans τ et dans le courant permanent.' },
    ],
    resources: ['methode-tau'],
    lab: true,
  },
  {
    slug: 'lois-de-newton',
    title: 'Les lois de Newton',
    level: '2BAC',
    subject: 'Physique',
    category: 'Mécanique',
    summary:
      "La deuxième loi de Newton est la clé de toute la mécanique de 2BAC : chute verticale, projectile, satellites. Une seule démarche, appliquée avec rigueur, suffit.",
    objectives: [
      'Choisir un système et un référentiel galiléen',
      'Faire le bilan des forces extérieures',
      'Projeter la relation vectorielle sur des axes',
    ],
    formulas: [
      { html: 'Σ <i>F⃗</i><sub>ext</sub> = <i>m</i> · <i>a⃗</i><sub>G</sub>', note: 'deuxième loi de Newton' },
      { html: '<i>a⃗</i><sub>G</sub> = d<i>v⃗</i><sub>G</sub> / d<i>t</i>', note: 'vecteur accélération' },
    ],
    method: [
      'Système, référentiel (supposé galiléen), repère.',
      'Bilan des forces avec un schéma propre.',
      'Écrire Σ F⃗ = m a⃗, projeter, puis intégrer avec les conditions initiales.',
    ],
    errors: [
      { wrong: 'Projeter avant d’avoir écrit la relation vectorielle.', right: 'La relation vectorielle d’abord : elle évite les erreurs de signe.' },
    ],
    resources: ['methode-newton'],
  },
  {
    slug: 'mouvement-projectile',
    title: 'Mouvement plan — le projectile',
    level: '2BAC',
    subject: 'Physique',
    category: 'Mécanique',
    summary:
      "Un projectile lancé avec une vitesse v₀ inclinée d’un angle α suit une parabole : uniforme sur l’horizontale, uniformément varié sur la verticale.",
    objectives: [
      'Établir les équations horaires x(t) et y(t)',
      'Obtenir l’équation de la trajectoire',
      'Calculer la flèche et la portée',
    ],
    formulas: [
      { html: '<i>x</i>(<i>t</i>) = <i>v</i><sub>0</sub> cos <i>α</i> · <i>t</i>', note: 'mouvement uniforme selon Ox' },
      { html: '<i>y</i>(<i>t</i>) = −½ <i>g t</i><sup>2</sup> + <i>v</i><sub>0</sub> sin <i>α</i> · <i>t</i>', note: 'origine au point de lancement' },
      { html: '<i>y</i> = − <i>g</i> <i>x</i><sup>2</sup> / (2 <i>v</i><sub>0</sub><sup>2</sup> cos<sup>2</sup><i>α</i>) + <i>x</i> tan <i>α</i>', note: 'équation de la trajectoire' },
    ],
    method: [
      'Appliquer la deuxième loi de Newton : a⃗ = g⃗ (frottements négligés).',
      'Intégrer deux fois en tenant compte de v⃗₀ et de la position initiale.',
      'Éliminer t entre x(t) et y(t).',
    ],
    errors: [
      { wrong: 'Placer g positif alors que l’axe Oy est orienté vers le haut.', right: 'Avec Oy vers le haut, a_y = −g.' },
    ],
    resources: ['methode-newton'],
  },
  {
    slug: 'satellites-et-planetes',
    title: 'Mouvement des satellites et des planètes',
    level: '2BAC',
    subject: 'Physique',
    category: 'Mécanique',
    summary:
      "Un satellite en orbite circulaire est en chute permanente vers la Terre. La loi de gravitation universelle et la deuxième loi de Newton donnent sa vitesse et sa période.",
    objectives: [
      'Utiliser la base de Frenet pour un mouvement circulaire',
      'Montrer que le mouvement circulaire est uniforme',
      'Retrouver la troisième loi de Kepler',
    ],
    formulas: [
      { html: '<i>F</i> = <i>G</i> · <i>M m</i> / <i>r</i><sup>2</sup>', note: 'gravitation universelle' },
      { html: '<i>v</i> = √(<i>G M</i> / <i>r</i>)', note: 'vitesse sur orbite circulaire de rayon r' },
      { html: '<i>T</i><sup>2</sup> / <i>r</i><sup>3</sup> = 4π<sup>2</sup> / (<i>G M</i>)', note: 'troisième loi de Kepler' },
    ],
    method: [
      'Référentiel géocentrique (ou héliocentrique), base de Frenet.',
      'Projeter la deuxième loi de Newton sur la normale : v² / r = G M / r².',
      'Utiliser T = 2πr / v.',
    ],
    errors: [
      { wrong: 'Prendre r égal à l’altitude h.', right: 'r = R_T + h : on mesure depuis le centre de la Terre.' },
    ],
    resources: ['methode-newton'],
  },
  // ───────────── 2BAC · Chimie ─────────────
  {
    slug: 'suivi-temporel',
    title: 'Suivi temporel d’une transformation',
    level: '2BAC',
    subject: 'Chimie',
    category: 'Cinétique',
    summary:
      "Une transformation peut être lente : on suit son avancement x(t) au cours du temps, on définit une vitesse volumique et un temps de demi-réaction.",
    objectives: [
      'Dresser un tableau d’avancement',
      'Déterminer la vitesse volumique à partir d’une courbe',
      'Lire le temps de demi-réaction t½',
    ],
    formulas: [
      { html: '<i>v</i> = (1/<i>V</i>) · d<i>x</i>/d<i>t</i>', note: 'vitesse volumique de réaction' },
      { html: '<i>x</i>(<i>t</i><sub>1/2</sub>) = <i>x</i><sub>f</sub> / 2', note: 'temps de demi-réaction' },
    ],
    method: [
      'Tableau d’avancement : état initial, intermédiaire, final.',
      'Pour v(t) : tracer la tangente à x(t) à la date t, calculer sa pente, diviser par V.',
      'Pour t½ : placer x_f / 2 sur l’axe des ordonnées et lire l’abscisse.',
    ],
    errors: [
      { wrong: 'Lire t½ à la moitié de la durée de l’expérience.', right: 't½ correspond à x = x_f / 2, pas à t_final / 2.' },
    ],
    video: { id: 'lN6p8F_q3Ds', title: 'Suivi temporel 2BAC – Partie 1' },
    resources: ['methode-avancement'],
  },
  {
    slug: 'acide-base',
    title: 'Réactions acido-basiques',
    level: '2BAC',
    subject: 'Chimie',
    category: 'Acide-base',
    summary:
      "pH, constante d’acidité, taux d’avancement final : on apprend à prévoir l’espèce prédominante et à exploiter un dosage.",
    objectives: [
      'Écrire la réaction d’un acide avec l’eau',
      'Calculer un taux d’avancement final',
      'Utiliser pH = pKa + log([A⁻]/[AH])',
    ],
    formulas: [
      { html: 'pH = − log [H<sub>3</sub>O<sup>+</sup>]', note: 'concentration en mol·L<sup>−1</sup>' },
      { html: '<i>K</i><sub>e</sub> = [H<sub>3</sub>O<sup>+</sup>] · [HO<sup>−</sup>] = 10<sup>−14</sup>', note: 'produit ionique de l’eau à 25 °C' },
      { html: 'pH = p<i>K</i><sub>A</sub> + log ([A<sup>−</sup>] / [AH])', note: 'couple AH / A⁻' },
      { html: '<i>τ</i> = <i>x</i><sub>f</sub> / <i>x</i><sub>max</sub>', note: 'taux d’avancement final' },
    ],
    method: [
      'Écrire l’équation : AH + H₂O ⇄ A⁻ + H₃O⁺.',
      'Tableau d’avancement, puis x_f = [H₃O⁺]_f · V = 10<sup>−pH</sup> · V.',
      'Comparer τ à 1 : τ < 1 signale une transformation limitée.',
    ],
    errors: [
      { wrong: 'Confondre le τ du taux d’avancement et le τ de la constante de temps.', right: 'Même lettre, deux chapitres : ici τ est sans unité, compris entre 0 et 1.' },
    ],
    video: { id: 'vJaXbNFYof0', title: '2BAC Acido-basique – Partie 1 : définitions, équations & taux d’avancement' },
    resources: ['fiche-ph'],
  },
  {
    slug: 'piles-et-electrolyse',
    title: 'Piles et électrolyse',
    level: '2BAC',
    subject: 'Chimie',
    category: 'Oxydoréduction',
    summary:
      "Une pile convertit l’énergie chimique en énergie électrique par une transformation spontanée ; l’électrolyse force une transformation non spontanée. Même outil : la quantité d’électricité.",
    objectives: [
      'Prévoir le sens d’évolution avec Qr et K',
      'Identifier anode et cathode',
      'Relier quantité d’électricité et quantité de matière',
    ],
    formulas: [
      { html: '<i>Q</i> = <i>I</i> · Δ<i>t</i> = <i>n</i>(e<sup>−</sup>) · <i>F</i>', note: 'F ≈ 9,65 × 10<sup>4</sup> C·mol<sup>−1</sup>' },
      { html: '<i>Q</i><sub>r,i</sub> < <i>K</i> ⇒ évolution dans le sens direct', note: 'critère d’évolution spontanée' },
    ],
    method: [
      'Écrire les deux demi-équations ; l’oxydation a lieu à l’anode.',
      'Calculer Q = I·Δt, puis n(e⁻) = Q / F.',
      'Relier n(e⁻) à l’avancement grâce aux coefficients de la demi-équation.',
    ],
    errors: [
      { wrong: 'Associer toujours l’anode au pôle +.', right: 'Dans une pile, l’anode est le pôle − ; dans une électrolyse, elle est reliée au pôle + du générateur.' },
    ],
    video: { id: 'FdzyaNHqUus', title: 'Correction complète de l’examen blanc – partie chimie & pile' },
  },
  {
    slug: 'esterification-hydrolyse',
    title: 'Estérification et hydrolyse',
    level: '2BAC',
    subject: 'Chimie',
    category: 'Chimie organique',
    summary:
      "Acide carboxylique + alcool ⇄ ester + eau : une transformation lente et limitée. On apprend à calculer un rendement et à déplacer l’équilibre.",
    objectives: [
      'Nommer les esters et reconnaître les groupes caractéristiques',
      'Calculer un rendement',
      'Citer les moyens d’augmenter le rendement',
    ],
    formulas: [
      { html: 'R−COOH + R′−OH ⇄ R−COO−R′ + H<sub>2</sub>O', note: 'estérification / hydrolyse' },
      { html: '<i>r</i> = <i>n</i><sub>exp</sub> / <i>n</i><sub>th</sub>', note: 'rendement' },
    ],
    method: [
      'Écrire l’équation avec les formules semi-développées.',
      'Déterminer le réactif limitant et n_th.',
      'Diviser la quantité d’ester obtenue par n_th.',
    ],
    errors: [
      { wrong: 'Penser qu’un catalyseur augmente le rendement.', right: 'Le catalyseur accélère la transformation sans modifier l’état final.' },
    ],
    video: { id: 'h52uody_BGU', title: 'Chimie organique 2BAC — masterclass complète' },
  },
  // ───────────── 1BAC ─────────────
  {
    slug: 'travail-et-puissance',
    title: 'Travail et puissance d’une force',
    level: '1BAC',
    subject: 'Physique',
    category: 'Mécanique',
    summary:
      "Une force qui déplace son point d’application effectue un travail : moteur, résistant ou nul selon l’angle entre la force et le déplacement.",
    objectives: [
      'Calculer le travail d’une force constante',
      'Exprimer le travail du poids',
      'Calculer une puissance moyenne et instantanée',
    ],
    formulas: [
      { html: '<i>W</i><sub>AB</sub>(<i>F⃗</i>) = <i>F</i> · <i>AB</i> · cos <i>α</i>', note: 'force constante' },
      { html: '<i>W</i><sub>AB</sub>(<i>P⃗</i>) = <i>m g</i> (<i>z</i><sub>A</sub> − <i>z</i><sub>B</sub>)', note: 'travail du poids, axe Oz vers le haut' },
      { html: '<i>P</i> = <i>F</i> · <i>v</i> · cos <i>α</i>', note: 'puissance instantanée' },
    ],
    method: [
      'Représenter la force et le déplacement, repérer l’angle α.',
      'Déterminer le signe : cos α > 0 moteur, < 0 résistant.',
      'Appliquer la formule avec les unités SI (N, m, J).',
    ],
    errors: [
      { wrong: 'Utiliser la distance parcourue au lieu du déplacement pour le poids.', right: 'Le travail du poids ne dépend que de la différence d’altitude.' },
    ],
    video: { id: '16PV_QiGXa0', title: 'Travail et puissance d’une force 1BAC' },
    resources: ['fiche-energie'],
  },
  {
    slug: 'energie-mecanique',
    title: 'Énergie cinétique, potentielle et mécanique',
    level: '1BAC',
    subject: 'Physique',
    category: 'Mécanique',
    summary:
      "Le théorème de l’énergie cinétique relie forces et vitesse sans passer par le temps. En l’absence de frottements, l’énergie mécanique se conserve.",
    objectives: [
      'Appliquer le théorème de l’énergie cinétique',
      'Exprimer l’énergie potentielle de pesanteur',
      'Exploiter la conservation de l’énergie mécanique',
    ],
    formulas: [
      { html: '<i>E</i><sub>c</sub> = ½ <i>m v</i><sup>2</sup>', note: 'énergie cinétique' },
      { html: 'Δ<i>E</i><sub>c</sub> = Σ <i>W</i>(<i>F⃗</i><sub>ext</sub>)', note: 'théorème de l’énergie cinétique' },
      { html: '<i>E</i><sub>m</sub> = <i>E</i><sub>c</sub> + <i>E</i><sub>pp</sub>, <i>E</i><sub>pp</sub> = <i>m g z</i> + cte', note: 'énergie mécanique' },
    ],
    method: [
      'Choisir deux états (A et B) et le système.',
      'Faire le bilan des forces et calculer chaque travail.',
      'Écrire Ec(B) − Ec(A) = Σ W et isoler l’inconnue.',
    ],
    errors: [
      { wrong: 'Oublier le travail de la réaction ou des frottements.', right: 'La réaction normale ne travaille pas ; les frottements, eux, sont résistants.' },
    ],
    video: { id: 'XE6q5SRauRc', title: 'Énergie cinétique + potentielle + mécanique | 1BAC' },
    resources: ['fiche-energie'],
  },
  {
    slug: 'mouvement-de-rotation',
    title: 'Mouvement de rotation d’un solide',
    level: '1BAC',
    subject: 'Physique',
    category: 'Mécanique',
    summary:
      "Chaque point d’un solide en rotation autour d’un axe fixe décrit un cercle. Abscisse angulaire, vitesse angulaire : on traduit le mouvement en grandeurs angulaires.",
    objectives: [
      'Relier abscisse curviligne et abscisse angulaire',
      'Utiliser v = R·ω',
      'Établir l’équation horaire d’une rotation uniforme',
    ],
    formulas: [
      { html: '<i>s</i> = <i>R</i> · <i>θ</i>', note: 'θ en radians' },
      { html: '<i>v</i> = <i>R</i> · <i>ω</i>', note: 'ω en rad·s<sup>−1</sup>' },
      { html: '<i>θ</i>(<i>t</i>) = <i>ω t</i> + <i>θ</i><sub>0</sub>, <i>T</i> = 2π / <i>ω</i>', note: 'rotation uniforme' },
    ],
    method: [
      'Convertir les tours en radians (1 tr = 2π rad).',
      'Identifier ω et θ₀ à partir des conditions initiales.',
      'Écrire l’équation horaire et vérifier les unités.',
    ],
    errors: [
      { wrong: 'Exprimer θ en degrés dans v = R·ω.', right: 'Les relations angulaires imposent le radian.' },
    ],
    video: { id: '1wlpIdC5jb0', title: 'Mouvement de rotation 1BAC' },
  },
  {
    slug: 'quantite-de-matiere',
    title: 'Quantité de matière',
    level: '1BAC',
    subject: 'Chimie',
    category: 'Mesure en chimie',
    summary:
      "La mole relie le monde microscopique au monde mesurable : à partir d’une masse, d’un volume de gaz ou d’une concentration, on revient toujours à n.",
    objectives: [
      'Calculer n à partir d’une masse ou d’un volume',
      'Utiliser l’équation d’état des gaz parfaits',
      'Préparer une solution de concentration donnée',
    ],
    formulas: [
      { html: '<i>n</i> = <i>m</i> / <i>M</i>', note: 'masse molaire M en g·mol<sup>−1</sup>' },
      { html: '<i>n</i> = <i>V</i> / <i>V</i><sub>m</sub>', note: 'gaz, volume molaire V<sub>m</sub>' },
      { html: '<i>P V</i> = <i>n R T</i>', note: 'P en Pa, V en m<sup>3</sup>, T en K' },
    ],
    method: [
      'Identifier la grandeur connue (m, V, C).',
      'Choisir la relation correspondante et convertir les unités.',
      'Conserver n comme grandeur pivot pour la suite du calcul.',
    ],
    errors: [
      { wrong: 'Utiliser des litres et des degrés Celsius dans PV = nRT.', right: 'Unités SI obligatoires : m³ et kelvins (T = θ + 273,15).' },
    ],
    video: { id: 'jp_dTlEQG1c', title: 'Quantité de matière 1BAC' },
    resources: ['methode-avancement'],
  },
  {
    slug: 'solutions-electrolytiques',
    title: 'Concentration et solutions électrolytiques',
    level: '1BAC',
    subject: 'Chimie',
    category: 'Mesure en chimie',
    summary:
      "Dissoudre un solide ionique, c’est disperser des ions : on distingue la concentration en soluté apporté et la concentration effective de chaque ion.",
    objectives: [
      'Écrire l’équation de dissolution',
      'Calculer les concentrations effectives des ions',
      'Réaliser une dilution',
    ],
    formulas: [
      { html: '<i>C</i> = <i>n</i> / <i>V</i>', note: 'concentration molaire' },
      { html: '<i>C</i><sub>1</sub> <i>V</i><sub>1</sub> = <i>C</i><sub>2</sub> <i>V</i><sub>2</sub>', note: 'conservation de la quantité de soluté lors d’une dilution' },
    ],
    method: [
      'Écrire la dissolution, par exemple CuCl₂(s) → Cu²⁺(aq) + 2 Cl⁻(aq).',
      'Lire les coefficients : [Cl⁻] = 2C, [Cu²⁺] = C.',
      'Pour une dilution, écrire C₁V₁ = C₂V₂ et isoler le volume à prélever.',
    ],
    errors: [
      { wrong: 'Écrire [Cl⁻] = C pour CuCl₂.', right: 'Chaque unité CuCl₂ libère deux ions chlorure : [Cl⁻] = 2C.' },
    ],
    video: { id: 'o9cHj7ouAFU', title: 'Concentration et solutions électrolytiques 1BAC' },
  },
  // ───────────── 3AC ─────────────
  {
    slug: 'loi-d-ohm',
    title: 'La loi d’Ohm',
    level: '3AC',
    subject: 'Physique',
    category: 'Électricité',
    summary:
      "Pour un conducteur ohmique, la tension et l’intensité sont proportionnelles. Le coefficient de proportionnalité, c’est la résistance.",
    objectives: [
      'Mesurer une tension et une intensité',
      'Tracer la caractéristique U = f(I)',
      'Appliquer U = R·I',
    ],
    formulas: [
      { html: '<i>U</i> = <i>R</i> · <i>I</i>', note: 'U en volts, R en ohms, I en ampères' },
    ],
    method: [
      'Brancher le voltmètre en dérivation et l’ampèremètre en série.',
      'Tracer U en fonction de I : une droite passant par l’origine.',
      'Calculer la pente : c’est R.',
    ],
    errors: [
      { wrong: 'Garder l’intensité en milliampères.', right: 'Convertir : 25 mA = 0,025 A avant d’appliquer U = R·I.' },
    ],
    video: { id: 'kGuM9v01myM', title: '3ème année collège | La loi d’Ohm' },
    resources: ['fiche-ohm'],
  },
  {
    slug: 'poids-et-masse',
    title: 'Poids, masse et équilibre d’un corps',
    level: '3AC',
    subject: 'Physique',
    category: 'Mécanique',
    summary:
      "La masse ne dépend pas du lieu, le poids si. Et un corps soumis à deux forces est en équilibre si ces forces se compensent exactement.",
    objectives: [
      'Distinguer poids et masse',
      'Calculer P = m·g',
      'Énoncer la condition d’équilibre sous deux forces',
    ],
    formulas: [
      { html: '<i>P</i> = <i>m</i> · <i>g</i>', note: 'g ≈ 9,8 N·kg<sup>−1</sup> à la surface de la Terre' },
      { html: '<i>F⃗</i><sub>1</sub> + <i>F⃗</i><sub>2</sub> = <i>0⃗</i>', note: 'équilibre sous l’action de deux forces' },
    ],
    method: [
      'Faire l’inventaire des forces exercées sur le corps.',
      'Vérifier : même droite d’action, sens opposés, même intensité.',
      'Représenter les forces avec une échelle adaptée.',
    ],
    errors: [
      { wrong: 'Exprimer le poids en kilogrammes.', right: 'Le poids est une force : il s’exprime en newtons (N).' },
    ],
  },
];

export const levels: Level[] = ['2BAC', '1BAC', '3AC'];
export const subjects: Subject[] = ['Physique', 'Chimie'];
export const categories = Array.from(new Set(courses.map((c) => c.category)));

export function courseBySlug(slug: string) {
  return courses.find((c) => c.slug === slug);
}
