
export interface CookieCategory {
  id: string;
  title: string;
  description: string;
  required: boolean;
}

export interface CookieService {
  id: string;
  name: string;
  provider: string;
  purpose: string;
  category: "necessary" | "external";
}

export const cookieConfig = {
  storageKey: "atelier-bati-cookie-consent",

  consentDurationDays: 180,

  categories: [
    {
      id: "necessary",
      title: "Cookies nécessaires",
      description:
        "Ces éléments sont indispensables au fonctionnement du site et ne peuvent pas être désactivés.",
      required: true,
    },
    {
      id: "external",
      title: "Services externes",
      description:
        "Ces services peuvent collecter des données lors de leur utilisation, notamment Google Maps.",
      required: false,
    },
  ] satisfies CookieCategory[],

  services: [
    {
      id: "google-maps",
      name: "Google Maps",
      provider: "Google LLC",
      purpose:
        "Afficher une carte interactive et faciliter la localisation de notre établissement.",
      category: "external",
    },
  ] satisfies CookieService[],

  messages: {
    bannerTitle: "Votre confidentialité compte",
    bannerDescription:
      "Nous utilisons des services externes, notamment Google Maps (voir la politique de confidentialité). Vous pouvez accepter ou refuser leur activation.",

    acceptAll: "Tout accepter",
    rejectAll: "Tout refuser",
    customize: "Personnaliser",

    preferencesTitle: "Gérer vos préférences",
    necessaryLabel: "Toujours actif",
    save: "Enregistrer mes choix",
    back: "Retour",
  },
} as const;
