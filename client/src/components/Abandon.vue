<script setup lang="ts">


import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  visible: Boolean
})

const emit = defineEmits<{
  close:[]
  quitter:[]
}>()


function close() {
  emit('close')
}

function quitter(){

   window.location.href= "./dashboard"
}
</script>


<template>

<div v-if="visible" class="overlay" @click.self="close">

  <div class="modal">
    <h3> Êtes-vous sur d'abandonner ? </h3>
      <div class="boutons">
        <button class="fermer" @click="close">Non, je continue</button>
        <button class="quitter" @click="quitter">Oui, j'abandonne</button>
      </div>
  </div>
</div>

</template>



<style scoped>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  position: absolute;
  border: 4px solid purple;
  background: black;
  padding: 2rem;
  border-radius: 0.5rem;
  min-width: 300px;
  text-align: center;
}

.fermer, .quitter {
  margin-top: 1rem;
  background-color: purple;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  transition: all 0.5s ease;
  cursor: pointer;
}
.fermer:hover, .quitter:hover {
  transform: scale(1.2);
}


.boutons{
  display: flex;
  flex-direction: column;
  align-items: center;
}

</style>
