<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore'
import { ref, computed } from 'vue'

const gameStore = useGameStore()

// Numéro sélectionné pour mise en évidence
const selected = computed(() => gameStore.chiffreSelectionne)

function setNumber(chiffre: number) {
  // Si le chiffre est déjà sélectionné, le désélectionner
  if (gameStore.chiffreSelectionne === chiffre) {
    gameStore.setChiffreSelectionne(Infinity)
  } else {
    gameStore.setChiffreSelectionne(chiffre)
  }
}
</script>

<template>

  <div id="boutons">
    <div class="ligne1">
      <button
        v-for="n in 4"
        :key="n"
        @click="setNumber(n)"
        :class="{ 'selected': selected === n }"
      >
        {{ n }}
      </button>
    </div>
    <div class="ligne2">
      <button
        v-for="m in 5"
        :key="m+4"
        @click="setNumber(m+4)"
        :class="{ 'selected': selected === m+4 }"
      >
        {{ m+4 }}
      </button>
    </div>
  </div>
</template>

<style scoped>
#boutons {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
  justify-items: center;
  margin-top: 0.5rem;
}

.ligne1,
.ligne2 {
  display: contents;
}

button {
  cursor: pointer;
  padding: 2rem;
  margin-top: 0;
  background-color: purple;
  margin: 0.5rem;
  color: white;
  border: 2px solid transparent;
  border-radius: 4px;
  transition: all 0.2s ease;
}

button.selected {
  background-color: #9c27b0;
  border-color: white;
  box-shadow: 0 0 5px rgba(255, 255, 255, 0.5);
}

@media (max-width: 800px) {
  #boutons {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  #boutons button {
    width: 50px;
    height: 50px;
    font-size: 0.9rem;
    padding: 1rem;
  }

  .ligne1 {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    position: relative;
  }

  .ligne2 {
    display: grid;
    grid-template-columns: repeat(5, auto);
    gap: 0.5rem;
    justify-content: center;
  }
}
</style>
