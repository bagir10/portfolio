/** Address of a file in /public, also when the site is served from a subfolder. */
export const asset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`
