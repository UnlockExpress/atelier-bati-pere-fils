/**
 * DESTINATIONS À CONFIRMER : départements et villes où nous pouvons nous déplacer sur demande,
 * mais SANS page dédiée (disponibilité, délai et prix confirmés par téléphone avant tout déplacement).
 * Ajouter une ville = ajouter son nom dans la liste du département. Aucune page n'est générée.
 */
export interface DestinationConfirm {
  code: string;
  nom: string;
  villes: string[];
}

export const destinationsAConfirmer: DestinationConfirm[] = [
  { code: "02", nom: "Aisne", villes: ["Saint-Quentin", "Laon", "Soissons", "Château-Thierry", "Chauny", "Hirson", "Villers-Cotterêts", "Guise", "Tergnier", "Bohain-en-Vermandois"] },
  { code: "10", nom: "Aube", villes: ["Troyes", "La Chapelle-Saint-Luc", "Romilly-sur-Seine", "Saint-André-les-Vergers", "Sainte-Savine", "Bar-sur-Aube", "Nogent-sur-Seine", "Bar-sur-Seine", "Saint-Julien-les-Villas", "Pont-Sainte-Marie"] },
  { code: "27", nom: "Eure", villes: ["Évreux", "Vernon", "Louviers", "Gisors", "Pont-Audemer", "Les Andelys", "Bernay", "Val-de-Reuil", "Gaillon", "Pacy-sur-Eure"] },
  { code: "28", nom: "Eure-et-Loir", villes: ["Chartres", "Dreux", "Châteaudun", "Nogent-le-Rotrou", "Vernouillet", "Mainvilliers", "Lucé", "Anet", "Épernon", "Maintenon"] },
  { code: "45", nom: "Loiret", villes: ["Orléans", "Fleury-les-Aubrais", "Olivet", "Saint-Jean-de-Braye", "Saran", "Gien", "Montargis", "Amilly", "Pithiviers", "Briare"] },
  { code: "51", nom: "Marne", villes: ["Reims", "Châlons-en-Champagne", "Épernay", "Vitry-le-François", "Tinqueux", "Bétheny", "Sézanne", "Fismes", "Sainte-Menehould", "Bazancourt"] },
  { code: "89", nom: "Yonne", villes: ["Auxerre", "Sens", "Joigny", "Avallon", "Migennes", "Saint-Florentin", "Tonnerre", "Villeneuve-sur-Yonne", "Pont-sur-Yonne", "Toucy"] },
];
export const confirmNote =
  "Ces destinations sont à confirmer : nous nous y déplaçons sur demande, après accord par téléphone sur la disponibilité, le délai et le prix. Aucun déplacement n'est engagé sans votre accord préalable.";
