/** Shared between Vite, offline assets and deployment checks. */
export function getBasePath(value = '/') {
  if (!value || value === '/') return '/';
  const normalized = `/${value.replace(/^\/+|\/+$/g, '')}/`;
  if (!/^\/(?:[A-Za-z0-9._-]+\/)+$/.test(normalized) || normalized.split('/').some(s => s === '.' || s === '..')) {
    throw new Error('BASE_PATH doit être un chemin comme /revision-aot5121/.');
  }
  return normalized;
}
export function githubPagesBase(repository) {
  const [owner, name, extra] = (repository || '').split('/');
  if (!owner || !name || extra) throw new Error('GITHUB_REPOSITORY doit contenir proprietaire/depot.');
  return name.toLowerCase() === `${owner.toLowerCase()}.github.io` ? '/' : getBasePath(name);
}
