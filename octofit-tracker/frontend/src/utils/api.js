export function getApiBaseUrl() {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;

  if (codespaceName && typeof codespaceName === 'string' && codespaceName.trim()) {
    return `https://${codespaceName.trim()}-8000.app.github.dev`;
  }

  return 'http://localhost:8000';
}

export async function fetchCollection(collectionName) {
  const response = await fetch(`${getApiBaseUrl()}/api/${collectionName}/`);
  if (!response.ok) {
    throw new Error(`Failed to load ${collectionName}`);
  }
  const data = await response.json();
  return Array.isArray(data) ? data : data.results || [];
}
