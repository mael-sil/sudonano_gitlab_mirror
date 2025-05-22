<script setup lang="ts">


import { deleteRoom, leaveRoom, saveState } from '@/services/socket';
import { useGameStore } from '@/stores/gameStore';
import { useSalonStore } from '@/stores/salonStore';
import { defineProps, defineEmits } from 'vue'
import { useRouter } from 'vue-router';


const gameStore = useGameStore();
const salonStore = useSalonStore()
const router = useRouter();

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
  const typeJeu=gameStore.typeJeu
  console.log('reset abandon')
  gameStore.reset();




  if (typeJeu === "multi") {
    console.log("save abandon")
    saveState();
    if (salonStore.isCreateur === true) {
      deleteRoom()
    } else {
      leaveRoom();
    }
  }



  salonStore.reset()
  console.log("quitter")
  router.push("/dashboard")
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
  border: 4px solid #974575;
  background: black;
  padding: 2rem;
  border-radius: 0.5rem;
  min-width: 300px;
  text-align: center;
}

.fermer, .quitter {
  margin-top: 1rem;
  background-color: #974575;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  transition: all 0.5s ease;
  cursor: pointer;
}
.fermer:hover, .quitter:hover {
  transform: scale(1.2);
  background-color: #6c157e;
}


.boutons{
  display: flex;
  flex-direction: column;
  align-items: center;
}

@media (max-width: 600px) {
  .modal{
    padding: 1rem;
    margin: 3rem;
  }
}

</style>
