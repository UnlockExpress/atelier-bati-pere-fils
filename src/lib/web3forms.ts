/**
 * Clés d'accès Web3Forms : une par formulaire, lues dans le fichier .env (jamais écrites dans le code).
 *   PUBLIC_WEB3FORMS_KEY_ACCUEIL = formulaire de la page d'accueil
 *   PUBLIC_WEB3FORMS_KEY_DEVIS   = formulaire de la page « Devis »
 * En production (build), une clé manquante bloque la build avec un message clair.
 */
function readKey(name: string, value: string | undefined): string {
  if (value && value.trim()) return value.trim();
  const message = `Clé Web3Forms manquante : définissez ${name} dans le fichier .env (voir .env.example) ou dans les secrets GitHub.`;
  if (import.meta.env.PROD) throw new Error(message);
  console.warn(`[web3forms] ${message}`);
  return "";
}

export const web3formsKeyAccueil = readKey("PUBLIC_WEB3FORMS_KEY_ACCUEIL", import.meta.env.PUBLIC_WEB3FORMS_KEY_ACCUEIL);
export const web3formsKeyDevis = readKey("PUBLIC_WEB3FORMS_KEY_DEVIS", import.meta.env.PUBLIC_WEB3FORMS_KEY_DEVIS);

/**
 * Formulaire « partenariat syndics » (/pages/coproprietes) : clé dédiée facultative PUBLIC_WEB3FORMS_KEY_SYNDIC ;
 * sans elle, les demandes partent avec la clé du formulaire Devis (même boîte mail).
 */
export const web3formsKeySyndic: string =
  (import.meta.env.PUBLIC_WEB3FORMS_KEY_SYNDIC ?? "").trim() || web3formsKeyDevis;
