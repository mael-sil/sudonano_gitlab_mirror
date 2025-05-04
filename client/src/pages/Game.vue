<script setup lang="ts">
import Header from '../components/HautPage.vue'
import Footer from '../components/PiedPage.vue'
import Grille from '@/components/Grille.vue'
import ClavierMulti from '@/components/ClavierMulitjoueur.vue';
import Classement from '@/components/Classement.vue';
import ClavierSolo from '@/components/ClavierSolo.vue'
import Abandon from '@/components/Abandon.vue';

import {ref} from 'vue'

const props = defineProps({
  typejeu :
  {type: String,
  default: "solo"}
});

console.log("Valeur de typejeu :", props.typejeu);

const showOverlay = ref(false);


</script>

<template>

    <Header>

      <button class="abandonner" @click="showOverlay = true"> J'abandonne </button>
      <Abandon :visible="showOverlay" @close="showOverlay=false"></Abandon>
    </Header>

    <main>
      <div id="grille" :class="{ solo: props.typejeu !== 'multiplayer' }">
      <Grille/>
      </div>
      <div id="clavier">

        <ClavierMulti v-if="props.typejeu === 'multiplayer'"/>
        <ClavierSolo v-else/>

      </div>
      <div id="classement" v-if="typejeu === 'multiplayer'">
      <Classement  />
      </div>
    </main>


    <Footer/>


</template>



<style scoped>

main{
  display: grid;
  justify-items: start;
  align-items: start;
  overflow-x: hidden;
}

#grille{
  grid-column: 1/3;
  grid-row: 1/3;
  padding-left: 2rem;
}
#grille.solo {
  margin-left: 10rem; /* Décale la grille vers la droite */
}

#clavier{
  grid-column:3/4 ;
  grid-row:1/3 ;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 8rem;
}

#classement{
  margin-top: 5rem;
  margin-left: 2rem;

  grid-column: 4/6;
  grid-row: 1/3;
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


    #classement {
        width: 80%;
        margin: 2rem auto;
    }


}



</style>
