/** Original demo quizzes (scientifically checked; to be validated by the teacher). */
export interface Question {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}
export interface Quiz {
  id: string;
  title: string;
  level: string;
  course: string;
  questions: Question[];
}

export const quizzes: Quiz[] = [
  {
    id: 'rc',
    title: 'Le dipôle RC',
    level: '2BAC',
    course: 'dipole-rc',
    questions: [
      {
        q: 'R = 10 kΩ et C = 100 µF. Que vaut la constante de temps τ ?',
        options: ['0,1 s', '1 s', '10 s', '1 000 s'],
        answer: 1,
        explain: 'τ = R·C = 10 × 10³ Ω × 100 × 10⁻⁶ F = 1 s. Toujours convertir en ohms et en farads.',
      },
      {
        q: 'Lors de la charge, quelle fraction de E atteint u_C à la date t = τ ?',
        options: ['37 %', '50 %', '63 %', '100 %'],
        answer: 2,
        explain: 'u_C(τ) = E(1 − e⁻¹) ≈ 0,63 E. La valeur 37 % concerne la décharge.',
      },
      {
        q: 'Quelle est l’équation différentielle de la charge ?',
        options: ['RC·du_C/dt − u_C = E', 'RC·du_C/dt + u_C = E', 'du_C/dt + RC·u_C = E', 'R·du_C/dt + C·u_C = 0'],
        answer: 1,
        explain: 'u_R + u_C = E avec u_R = R·i et i = C·du_C/dt donne RC·du_C/dt + u_C = E.',
      },
      {
        q: 'En régime permanent (condensateur chargé), que vaut l’intensité i ?',
        options: ['E / R', 'E / (RC)', 'i = 0', 'i est maximale'],
        answer: 2,
        explain: 'u_C est constante donc du_C/dt = 0 et i = C·du_C/dt = 0.',
      },
      {
        q: 'Si l’on double R sans changer C, la charge est…',
        options: ['deux fois plus rapide', 'deux fois plus lente', 'inchangée', 'quatre fois plus lente'],
        answer: 1,
        explain: 'τ = RC double : il faut deux fois plus de temps pour atteindre le même pourcentage de E.',
      },
      {
        q: 'Quelle est l’énergie stockée par un condensateur sous la tension u_C ?',
        options: ['C·u_C', '½·C·u_C²', '½·C²·u_C', 'R·C·u_C'],
        answer: 1,
        explain: 'E_e = ½·C·u_C², en joules si C est en farads et u_C en volts.',
      },
    ],
  },
  {
    id: 'ondes',
    title: 'Ondes mécaniques progressives',
    level: '2BAC',
    course: 'ondes-mecaniques-progressives',
    questions: [
      {
        q: 'Une onde mécanique progressive transporte…',
        options: ['de la matière', 'de l’énergie sans transport de matière', 'de la matière et de l’énergie', 'uniquement de la lumière'],
        answer: 1,
        explain: 'Les points du milieu oscillent autour de leur position : seule l’énergie se propage.',
      },
      {
        q: 'Un son de fréquence 170 Hz se propage à 340 m·s⁻¹. Sa longueur d’onde vaut…',
        options: ['0,5 m', '2 m', '57 800 m', '170 m'],
        answer: 1,
        explain: 'λ = v / N = 340 / 170 = 2 m.',
      },
      {
        q: 'Deux points distants de 6 m ; célérité 3 m·s⁻¹. Quel est le retard τ ?',
        options: ['0,5 s', '2 s', '3 s', '18 s'],
        answer: 1,
        explain: 'τ = d / v = 6 / 3 = 2 s.',
      },
      {
        q: 'Une onde est transversale lorsque…',
        options: [
          'la perturbation est parallèle à la direction de propagation',
          'la perturbation est perpendiculaire à la direction de propagation',
          'elle se propage dans le vide',
          'sa célérité est nulle',
        ],
        answer: 1,
        explain: 'Exemple : une corde secouée verticalement, l’onde avançant horizontalement.',
      },
      {
        q: 'La diffraction est particulièrement marquée lorsque l’ouverture a est…',
        options: ['très grande devant λ', 'de l’ordre de λ ou plus petite', 'nulle', 'indépendante de λ'],
        answer: 1,
        explain: 'θ = λ / a : plus a est petit devant λ, plus l’écart angulaire est grand.',
      },
    ],
  },
];
