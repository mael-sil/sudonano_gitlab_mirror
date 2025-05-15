<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['close', 'selectMalus'])
const selected = ref('')

const selectMalus = (malus: string) => {
  selected.value = malus
  emit('selectMalus', malus)
  emit('close')
}
</script>

<template>
  <div class="choixNb">
    <button class="close-btn" @click="emit('close')">×</button>
    <div class="titre">
      <p>Choisissez un malus</p>
    </div>
    <div class="listeMalus">
      <button
        class="nb"
        @click="selectMalus('Brouillage')"
      > Brouillage (4pts)</button>
      <button
        class="nb"
        @click="selectMalus('Blocage')"
      > Blocage (4pts)</button>
      <button
        class="nb"
        @click="selectMalus('Suppression')"
      > Supression (4pts)</button>
    </div>
  </div>
</template>

<style scoped>
.choixNb{
  background-color: black;
  border-color: #974575;
}
.titre{
  display: flex;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
}
.listeMalus{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
}
.nb {
  background-color: #974575;
  color: white;
  border: none;
  height: 5rem;

  font-size: 1.2rem;
  transition: all 0.5s ease;
  cursor: pointer;
}
.nb:hover {
  background-color: #6c157e;
}
.close-btn {
  cursor: pointer;
  position: absolute;
  top: -2rem;
  right: -3rem;
  background: transparent;
  border: none;
  color: white;
  font-size: 3rem;
  cursor: pointer;
}
</style>
