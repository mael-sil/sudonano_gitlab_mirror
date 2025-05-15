import axios, { type AxiosInstance } from 'axios'

const apiClient: AxiosInstance = axios.create({
  baseURL: 'https://localhost:3000/score',
  headers: { Accept: 'application/json' },
})

async function postSoloGame(username: string): Promise<boolean> {
  try {
    await apiClient.post('/add-solo-game', { username })
    return true
  } catch (error) {
    console.error('Erreur lors de l\'envoi du score solo:', error)
    return false
  }
}

async function getScore(username: string): Promise<object | null> {
  try {
    const response = await apiClient.get('/get-score', {
      params: { username }
    })
    return response.data
  } catch (error) {
    console.error('Erreur lors de la récupération du score:', error)
    return null
  }
}



export function useScoreService() {
  return {
    postSoloGame,
    getScore,
  }
}
