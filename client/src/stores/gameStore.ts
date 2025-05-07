// stores/gameStore.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGameStore = defineStore('game', () => {
  // État pour le chiffre actuellement sélectionné dans le clavier
  const chiffreSelectionne = ref<number | null>(null)

  // Type de jeu (solo ou multi)
  const typeJeu = ref<'solo' | 'multi'>('solo')

  // Score actuel (utilisé en mode multi)
  const score = ref(0)

  // Fonction pour définir le chiffre sélectionné
  function setChiffreSelectionne(chiffre: number | null) {
    chiffreSelectionne.value = chiffre
  }

  // Fonction pour changer le type de jeu
  function setTypeJeu(type: 'solo' | 'multi') {
    typeJeu.value = type
  }

  // Fonction pour mettre à jour le score
  function updateScore(points: number) {
    score.value += points
  }

  // Fonction pour réinitialiser le score
  function resetScore() {
    score.value = 0
  }

  return {
    chiffreSelectionne,
    typeJeu,
    score,
    setChiffreSelectionne,
    setTypeJeu,
    updateScore,
    resetScore
  }
})
