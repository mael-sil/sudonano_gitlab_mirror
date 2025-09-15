// Configuration centralisée pour l'API
export const API_CONFIG = {
  BASE_URL: 'https://api.sudonano.fr',
  SOCKET_URL: 'https://api.sudonano.fr',
  SCORE_ENDPOINT: '/score'
} as const

// Fonction utilitaire pour construire l'URL complète
export function getApiUrl(endpoint: string = ''): string {
  return `${API_CONFIG.BASE_URL}${endpoint}`
}

// Fonction utilitaire pour l'URL des scores
export function getScoreUrl(): string {
  return `${API_CONFIG.BASE_URL}${API_CONFIG.SCORE_ENDPOINT}`
}
