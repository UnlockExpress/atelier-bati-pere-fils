/**
 * Source unique des informations légales et de contact de l'entreprise.
 * Modifier ici = modifié partout (mentions légales, CGV, confidentialité, footer, SEO).
 *
 * Les champs laissés vides ('') ne sont PAS affichés sur le site.
 * À COMPLÉTER avant la mise en ligne : capital, tva, mediateur, assurance.
 */
export const company = {
  // Identité (source : Registre National des Entreprises / INPI, consulté le 30/11/2026)
  nom: 'Atelier Bati Père & Fils',
  denomination: 'ATELIER BATI PERE & FILS',
  formeJuridique: 'SAS, société par actions simplifiée',
  formeCourte: 'SAS',
  capital: '', // ex. '1 000 €'  → à compléter
  siren: '101 316 909',
  siret: '101 316 909 00015',
  tva: 'FR75 101 316 909', // ex. 'FR12 101316909' → à compléter (laisser vide si non assujetti)
  rcsGreffe: 'Bobigny', // à vérifier sur l'extrait Kbis
  codeApe: '43.32B',
  libelleApe: 'Travaux de menuiserie métallique et serrurerie',
  dateCreation: '16/02/2026',
  president: 'Ilies Atia FADHLI',

  // Siège et contact
  adresse: {
    rue: '20 rue Gambetta',
    codePostal: '93330',
    ville: 'Neuilly-sur-Marne',
  },
  telephone: '07 59 65 60 65',
  telephoneLien: '0759656065',
  whatsapp: 'https://wa.me/33759656065',
  email: 'atelierbati10@gmail.com',

  // Activité
  activite: 'Dépannage en serrurerie et vitrerie, 24h/24 et 7j/7',
  zone: 'Paris et Île-de-France',

  // Site
  domaine: 'serrurerieatelierbati.fr',
  url: 'https://serrurerieatelierbati.fr',
  hebergeur: {
    nom: 'GitHub, Inc. (GitHub Pages)',
    adresse: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
    site: 'https://pages.github.com',
  },
  registrarNomDeDomaine: 'IONOS',

  // Obligations consommateurs (à compléter, affichées seulement si renseignées)
  mediateur: {
    nom: '', // médiateur de la consommation auquel l'entreprise adhère
    adresse: '',
    site: '',
  },
  assurance: {
    assureur: 'RC professionnelle / garantie décennale', // RC professionnelle / garantie décennale
    contact: '',
    couverture: '', // ex. 'France métropolitaine'
  },

  // Dernière mise à jour des pages légales
  miseAJourLegale: '30 novembre 2026',
} ;

export const adresseComplete = `${company.adresse.rue}, ${company.adresse.codePostal} ${company.adresse.ville}`;
