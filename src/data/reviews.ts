/**
 * AVIS CLIENTS — source unique (accueil, composant ReviewCard).
 * AJOUTER   : copier un bloc { … } dans `reviews`, mettre date ISO « AAAA-MM-JJ ».
 * SUPPRIMER : retirer le bloc.   MASQUER : `hidden: true`.   MODIFIER : éditer le bloc.
 * Les avis sont triés du plus récent au plus ancien ; l'accueil en affiche `homeLimit`.
 * N'afficher que des avis réellement laissés sur la fiche Google de l'entreprise.
 */
export interface Review {
  author: string;
  rating: number;
  text: string;
  /** Date ISO AAAA-MM-JJ (affichée « mois année »). Approximative si convertie depuis « il y a N mois ». */
  date: string;
  source?: string;
  hidden?: boolean;
}

export const reviewStats = {
  rating: 5.0,
  /** Nombre total d'avis sur la fiche Google — À METTRE À JOUR à la main. */
  count: 28,
  /** Date de la dernière vérification de ces chiffres (AAAA-MM-JJ). */
  updated: "2026-03-03",
  mapsUrl:
    "https://www.google.com/maps/place/Serrurerie+Atelier+Bati/@48.8564143,2.5317103,16z/data=!4m18!1m9!3m8!1s0x47e61309d038da1f:0xe76c97e9ec1fe1c9!2sSerrurerie+Atelier+Bati!8m2!3d48.8570284!4d2.5327511!9m1!1b1!16s%2Fg%2F11zfj8_x6w",
};

export const homeLimit = 6;

const allReviews: Review[] = [
  {
    author: "Ilan Az", rating: 5, date: "2026-02-03", source: "Google",
    text: `Intervention rapide et efficace. Le serrurier est arrivé à l’heure, a travaillé proprement et a tout expliqué clairement. Travail sérieux à un prix honnête, je recommande sans hésiter.`,
  },
  {
    author: "Hugo GRENTE", rating: 5, date: "2026-01-09", source: "Google",
    text: `Intervention rapide et efficace. Le serrurier d'atelier Bati père & fils a ouvert ma porte en perçant le cylindre de manière propre et professionnelle. Travail soigné, sans dégâts inutiles, et prise en charge très rapide, prix transparent et très honnête. Je recommande sans hésiter. Merci pour tout !`,
  },
  {
    author: "Imade Jamai", rating: 5, date: "2025-11-20", source: "Google",
    text: `Intervention rapide et efficace. Ma porte était fermée à clé mais le technicien la ouverte rapidement et proprement. Merci pour le travail rapide et à prix transparent du début à la fin !!! Je recommande totalement !`,
  },
  {
    author: "melyan haddadi", rating: 5, date: "2025-11-30", source: "Google",
    text: `Appeler pour un problème de porte, il a été rapide, efficace et de bonne humeur. Ce serrurier n’est pas là pour prendre votre argent mais vraiment pour vous aider je recommande fortement les prix sont acceptables et il répond et se déplace très rapidement.`,
  },
  {
    author: "no.mar06", rating: 5, date: "2026-02-15", source: "Google",
    text: `Intervention superbe. Rapide et efficace en plus d'être très sympathique et avec des tarifs plus qu'honnêtes`,
  },
  {
    author: "Red ouane",
    rating: 5,
    text: `Très satisfait de l’intervention ! Serrurier sérieux, professionnel et ponctuel. Travail rapide et soigné, avec de très bonnes explications. Le tarif était correct et l’intervention s’est parfaitement déroulée.
Je recommande vivement ce serrurier pour son professionnalisme et son efficacité. Merci encore pour votre intervention !`,
    date: "2026-10-01",
    source: "Google",
  },
  {
    author: "Amine Kacer",
    rating: 5,
    text: `J’ai perdu mes clés en pleine nuit et j’ai fait appel à ce serrurier. Franchement, très bonne expérience ! Il a pris le temps de m’expliquer les choses étape par étape, il a été clair, professionnel et m’a tout de suite mis en confiance. Le prix était vraiment correct, surtout pour une intervention de nuit. Rien à redire, je recommande sans hésiter. Merci encore pour votre sérieux et votre professionnalisme !`,
    date: "2026-11-01",
    source: "Google",
  },
  {
    author: "Aymen Toumi",
    rating: 5,
    text: `Merci beaucoup pour votre intervention tardive dans le 17eme arrondissement de Paris. J’avais beaucoup d’appréhension avant l’intervention mais le technicien a su me rassurer et m’expliquer le procédé par lequel il allait passer pour ouvrir notre porte. Prix raisonnable d’autant plus que la prestation est remboursé par mon assurance. Merci infiniment et bonne continuation !`,
    date: "2026-11-24",
    source: "Google",
  },
  {
    author: "Rémy Martin",
    rating: 5,
    text: `J'ai fait un appel à ce serrurier. Ce dernier très sympa, très professionnel, et surtout très honnête.
Il a fait payé le prix juste pas d'arnaque. De plus il explique quel est le soucis.
C'est quelq'un qui aime et qui passionné par son métier.
Je recommande vivement.
Merci bien.`,
    date: "2026-11-24",
    source: "Google",
  },
  {
    author: "Hamza Chahid",
    rating: 5,
    text: `Merci beaucoup, je les ai contactés dans l’urgence, ils se sont déplacés et m’ont sauvé littéralement.
Merci beaucoup pour la réactivité, le professionnalisme et la sympathie`,
    date: "2026-11-01",
    source: "Google",
  },
  {
    author: "Arouna Bubacar Bubacar",
    rating: 5,
    text: `Excellent serrurier ! Intervention rapide et efficace, avec une grande disponibilité. Très professionnel, sérieux et à l’écoute. Le travail a été réalisé rapidement et parfaitement.
Je recommande très très fortement !`,
    date: "2026-11-01",
    source: "Google",
  },
  {
    author: "Lynn Kabbani",
    rating: 5,
    text: `Très bonne expérience ! Le serrurier a été très gentil, réactif et flexible. Il m’a contacté dès le matin et s’est déplacé jusqu’au 15e arrondissement un dimanche pour m’aider. Un service au top, avec beaucoup de gentillesse et de disponibilité. Je le recommande vivement !`,
    date: "2026-11-03",
    source: "Google",
  },
  {
    author: "Khaoula Maraf",
    rating: 5,
    text: `Excellent service ! Monsieur s'est déplacé pour récupérer les clés et nous les a rendues à l'heure convenue. Travail soigné et efficace. Il nous a même fait un geste commercial sur le prix sans que nous ayons à le demander. Une personne très respectueuse et professionnelle, je recommande vivement !`,
    date: "2026-11-01",
    source: "Google",
  },
  {
    author: "soukouna bintou",
    rating: 5,
    text: `Je recommande à 100 % ! Une personne sérieuse, efficace, rapide et surtout très disponible. Elle est également très sociable, aimable et à l’écoute. Franchement, je suis totalement satisfaite de la prestation. Merci encore pour votre professionnalisme et votre disponibilité 😊🙏 …`,
    date: "2026-10-01",
    source: "Google",
  },
];
/** Avis visibles, du plus récent au plus ancien. */
export const reviews: Review[] = allReviews
  .filter((r) => !r.hidden)
  .sort((a, b) => b.date.localeCompare(a.date));
