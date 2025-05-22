<script setup lang="ts">
import { ref } from 'vue'
import AlienCoinIcon from './SuDoCoin.vue';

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
      > Vision (10
      <span class="coin-perspective-wrapper">
          <AlienCoinIcon :width="25" :height="25" />
        </span>
      )</button>
      <button
        class="nb"
        @click="selectBonus('Remplissage')"
      > Remplissage (6
      <span class="coin-perspective-wrapper">
          <AlienCoinIcon :width="25" :height="25" />
        </span>
      )</button>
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
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.1em;
  white-space: nowrap;
  text-align: center;
  background-color: #974575;
  color: white;
  border: none;
  padding: 10px 15px;
  font-size: 1.2rem;
  transition: all 0.5s ease;
  cursor: pointer;
  border-radius: 4px;
}
.coin-perspective-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  perspective: 500px;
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
@media (max-width: 800px) {



  #boutons{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  #boutons button{
    width: 50px;
    height: 50px;
    font-size: 0.9rem;
    padding: 1rem;
  }
  }
</style>
