import axios, { type AxiosInstance } from 'axios'
import type { Result } from '@/models/result';
import { getScoreUrl } from '@/config/api';

const apiClient: AxiosInstance = axios.create({
  baseURL: getScoreUrl(),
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

async function postSoloWin(username: string): Promise<boolean> {
  try {
    await apiClient.post('/add-solo-victory', { username })
    return true
  } catch (error) {
    console.error('Erreur lors de l\'envoi du score solo:', error)
    return false
  }
}

async function postMultiplayerGame(username: string): Promise<boolean> {
  try {
    await apiClient.post('/add-multiplayer-game', { username })
    return true
  } catch (error) {
    console.error('Erreur lors de l\'envoi du score solo:', error)
    return false
  }
}

async function postMultiplayerWin(username: string): Promise<boolean> {
  try {
    await apiClient.post('/add-multiplayer-victory', { username })
    return true
  } catch (error) {
    console.error('Erreur lors de l\'envoi du score solo:', error)
    return false
  }
}

async function getScore(username: string): Promise<Result | null> {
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
    postSoloWin,
    postMultiplayerGame,
    postMultiplayerWin,
    getScore,
  }
}
