<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['close', 'selectBonus'])
const selected = ref('')

const selectBonus = (bonus: string) => {
  selected.value = bonus
  emit('selectBonus', bonus)
  emit('close')

}
</script>

<template>
  <div class="choixNb">
    <button class="close-btn" @click="emit('close')">×</button>
    <div class="titre">
      <p>Choisissez un bonus</p>
    </div>
    <div class="listeBonus">
      <button
        class="nb"
        @click="selectBonus('Vision')"
      > Vision (10pts)</button>
      <button
        class="nb"
        @click="selectBonus('Remplissage')"
      > Remplissage (6pts)</button>
    </div>
  </div>
</template>

<style scoped>
.choixNb{
  background-color: black;
}
.titre{
  display: flex;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
}
.listeBonus{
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
