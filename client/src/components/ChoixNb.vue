<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['close', 'selectPlayers','startLoading'])
const selectedPlayers = ref(0)

const selectNbPlayers = (nb: number) => {
  selectedPlayers.value = nb
  emit('selectPlayers', nb)
  emit('close')
  emit('startLoading','loading')
}
</script>

<template>
  <div class="choixNb" v-bind="$attrs">
    <button class="close-btn" @click="emit('close')">×</button>
    <div class="titre">
      <p>Choisissez le nombre de joueurs</p>
    </div>
    <div class="listenb">
      <button
        class="nb"
        @click="selectNbPlayers(2)"
        :class="{ active: selectedPlayers === 2 }"
      > 2 </button>
      <button
        class="nb"
        @click="selectNbPlayers(4)"
        :class="{ active: selectedPlayers === 4 }"
      > 4 </button>
      <button
        class="nb"
        @click="selectNbPlayers(6)"
        :class="{ active: selectedPlayers === 6 }"
      > 6 </button>
      <button
        class="nb"
        @click="selectNbPlayers(8)"
        :class="{ active: selectedPlayers === 8 }"
      > 8 </button>
    </div>
  </div>
</template>

<style scoped>
.titre{
  display: flex;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
}
.listenb{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 1.5rem;
}
.nb {
  background-color: purple;
  color: white;
  border: none;
  height: 5rem;
  width: 2rem;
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
