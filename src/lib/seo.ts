/** Titre d'onglet : « Page | Site », ou le nom du site seul pour l'accueil. */
export function pageTitle(siteName: string, title?: string): string {
  return title && title !== siteName ? `${title} | ${siteName}` : siteName;
}

/** Ajoute le sous-chemin de publication (BASE_PATH) devant un chemin interne. */
export function withBase(base: string, path: string): string {
  return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}
