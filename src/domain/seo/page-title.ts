export function buildPageTitle(siteName: string, title?: string): string {
  return title && title !== siteName ? `${title} | ${siteName}` : siteName;
}
