/**
 * Revision resources — ORIGINAL sample fiches written for the demonstration.
 * They are not the teacher's documents; to be replaced by his own material on approval.
 */
import type { Level } from './courses';

export type ResourceType = 'Fiche méthode' | 'Formulaire';

export interface Resource {
  id: string;
  title: string;
  type: ResourceType;
  level: Level;
  course: string; // course slug
  lede: string;
  /** Trusted authored HTML for the preview dialog. */
  body: string;
}

export const resources: Resource[] = [
  {
    id: 'methode-tau',
    title: 'Déterminer la constante de temps τ',
    type: 'Fiche méthode',
    level: '2BAC',
    course: 'dipole-rc',
    lede: 'Trois lectures possibles d’une courbe de charge, et comment choisir.',
    body: `<ol>
<li><strong>Méthode des 63 %.</strong> Calculer 0,63 × E, placer cette valeur sur l’axe des tensions, lire l’abscisse correspondante : c’est τ.</li>
<li><strong>Tangente à l’origine.</strong> Tracer la tangente à la courbe en t = 0 ; elle coupe l’asymptote u = E à la date t = τ.</li>
<li><strong>Par le calcul.</strong> Si R et C sont connus : τ = R × C (en Ω et en F).</li>
</ol>
<p class="note">En décharge, on lit τ à 37 % de la tension initiale.</p>`,
  },
  {
    id: 'formulaire-ondes',
    title: 'Ondes mécaniques et lumineuses',
    type: 'Formulaire',
    level: '2BAC',
    course: 'ondes-mecaniques-progressives',
    lede: 'Les relations à connaître, avec leurs unités.',
    body: `<dl>
<dt><i>v</i> = <i>d</i> / <i>τ</i></dt><dd>célérité (m·s⁻¹), distance (m), retard (s)</dd>
<dt><i>λ</i> = <i>v</i> · <i>T</i></dt><dd>longueur d’onde (m), période (s)</dd>
<dt><i>θ</i> = <i>λ</i> / <i>a</i></dt><dd>diffraction, θ en radians</dd>
<dt><i>n</i> = <i>c</i> / <i>v</i></dt><dd>indice de réfraction, sans unité</dd>
</dl>`,
  },
  {
    id: 'formulaire-nucleaire',
    title: 'Décroissance radioactive',
    type: 'Formulaire',
    level: '2BAC',
    course: 'decroissance-radioactive',
    lede: 'Loi de décroissance, demi-vie, activité et datation.',
    body: `<dl>
<dt><i>N</i>(<i>t</i>) = <i>N</i>₀ e<sup>−λt</sup></dt><dd>nombre de noyaux restants</dd>
<dt><i>t</i>½ = ln 2 / <i>λ</i></dt><dd>demi-vie</dd>
<dt><i>a</i> = <i>λ N</i></dt><dd>activité en becquerels</dd>
<dt><i>t</i> = (<i>t</i>½ / ln 2) · ln(<i>a</i>₀ / <i>a</i>)</dt><dd>datation</dd>
</dl>`,
  },
  {
    id: 'methode-avancement',
    title: 'Dresser un tableau d’avancement',
    type: 'Fiche méthode',
    level: '2BAC',
    course: 'suivi-temporel',
    lede: 'La structure qui sert dans tous les chapitres de chimie.',
    body: `<ol>
<li>Écrire l’équation équilibrée sur la première ligne.</li>
<li>État initial (x = 0) : quantités de matière initiales n₀.</li>
<li>État intermédiaire : n₀ − a·x pour les réactifs, b·x pour les produits.</li>
<li>Chercher x_max en annulant chaque réactif : la plus petite valeur l’emporte.</li>
</ol>
<p class="note">Le réactif limitant est celui qui donne le plus petit x_max.</p>`,
  },
  {
    id: 'methode-newton',
    title: 'Appliquer la deuxième loi de Newton',
    type: 'Fiche méthode',
    level: '2BAC',
    course: 'lois-de-newton',
    lede: 'Cinq étapes, toujours dans le même ordre.',
    body: `<ol>
<li>Définir le système.</li>
<li>Choisir un référentiel supposé galiléen et un repère.</li>
<li>Faire le bilan des forces extérieures (schéma).</li>
<li>Écrire Σ F⃗ = m a⃗ sous forme vectorielle.</li>
<li>Projeter sur les axes, puis intégrer avec les conditions initiales.</li>
</ol>`,
  },
  {
    id: 'fiche-ph',
    title: 'pH, pKa et domaines de prédominance',
    type: 'Fiche méthode',
    level: '2BAC',
    course: 'acide-base',
    lede: 'Savoir quelle espèce domine, sans calcul inutile.',
    body: `<p>Pour un couple AH / A⁻ :</p>
<ul>
<li>pH &lt; pKa : la forme acide AH prédomine ;</li>
<li>pH = pKa : [AH] = [A⁻] ;</li>
<li>pH &gt; pKa : la forme basique A⁻ prédomine.</li>
</ul>
<p class="note">À la demi-équivalence d’un dosage, pH = pKa.</p>`,
  },
  {
    id: 'fiche-energie',
    title: 'Théorème de l’énergie cinétique',
    type: 'Fiche méthode',
    level: '1BAC',
    course: 'energie-mecanique',
    lede: 'Quand l’utiliser, et comment le rédiger.',
    body: `<ol>
<li>Utile quand on cherche une vitesse ou une distance, sans le temps.</li>
<li>Choisir deux positions A et B.</li>
<li>Calculer le travail de chaque force entre A et B.</li>
<li>Écrire ½ m v_B² − ½ m v_A² = Σ W_AB.</li>
</ol>`,
  },
  {
    id: 'fiche-ohm',
    title: 'Loi d’Ohm et caractéristique',
    type: 'Formulaire',
    level: '3AC',
    course: 'loi-d-ohm',
    lede: 'Tension, intensité, résistance et conversions.',
    body: `<dl>
<dt><i>U</i> = <i>R</i> · <i>I</i></dt><dd>U en V, R en Ω, I en A</dd>
<dt>1 mA = 10⁻³ A</dt><dd>conversion indispensable</dd>
<dt>1 kΩ = 10³ Ω</dt><dd>lecture du code couleur</dd>
</dl>`,
  },
];
