<script setup lang="ts">
import Header from '../components/HautPage.vue'
import Footer from '../components/PiedPage.vue'
import Grille from '@/components/Grille.vue'
import ClavierMulti from '@/components/ClavierMulitjoueur.vue';
import Classement from '@/components/Classement.vue';
import ClavierSolo from '@/components/ClavierSolo.vue'
import Abandon from '@/components/Abandon.vue';
import { useGameStore } from '@/stores/gameStore'
import {ref} from 'vue'

const gameStore = useGameStore()
const showOverlay = ref(false);


</script>

<template>

    <Header>
      <button class="abandonner" @click="showOverlay = true"> J'abandonne </button>
      <Abandon :visible="showOverlay" @close="showOverlay=false"></Abandon>
    </Header>

  <main>

    <div id="global">
      <Grille/>
      <div id="clavier">
        <Claviermulti v-if="gameStore.typeJeu === 'multi'" />
        <ClavierSolo/>
      </div>


    <div id="classement-container" v-if="gameStore.typeJeu === 'multi'">
      <Classement  />
    </div>
  </div>
  </main>


    <Footer/>


</template>

<style scoped>

main{
  background-color:black;
}


#global{
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap
}

#clavier{
  grid-column:3/4 ;
  grid-row:1/3 ;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 8rem;
}

#classement-container{
  color: white;
  width: 100vw;
  padding: 2vh;
}

.abandonner {
  cursor: pointer;
  background-color: purple;
  color: white;
  margin-bottom: 2rem ;
  border: none;
  height: 3rem;
  font-size: 1.2rem;
  transition: all 0.5s ease;
}
.abandonner:hover {
  transform: scale(1.2);
}



@media (max-width: 800px) {

    .abandonner {
      align-items: center;
      font-size: 1rem;
      padding: 0.4rem 0.8rem;
      width: 100%;
    }

    main {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2rem;
    }

    #global{
      flex-direction: column;
      align-items: center;
    }

    #grille {
        padding-left: 0;
    }
    #grille.solo {
        margin-left: 0;
    }

    #clavier {
        width: 7vw;
        margin-top: 0.5rem;
        align-items: center;
        display: flex;
        flex-direction: column-reverse;
    }

    #classement-container {
      order: -1;
      margin-bottom: 1.5rem;
      padding: 0;
    }


}



</style>
