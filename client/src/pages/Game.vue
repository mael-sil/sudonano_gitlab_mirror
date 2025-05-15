<script setup lang="ts">
import Header from '../components/HautPage.vue'
import Footer from '../components/PiedPage.vue'
import Grille from '@/components/Grille.vue'
import ClavierMulti from '@/components/ClavierMulitjoueur.vue';
import Classement from '@/components/Classement.vue';
import ClavierSolo from '@/components/ClavierSolo.vue'
import Abandon from '@/components/Abandon.vue';
import { useGameStore } from '@/stores/gameStore'
import {onMounted, ref, watch} from 'vue'
import { attaque, bonus, saveState } from '@/services/socket';
import MalusComponent from '@/components/MalusComponent.vue';
import BonusComponent from '@/components/BonusComponent.vue';
import OpponentGridView from '@/components/OpponentGridView.vue';
import { useSalonStore } from '@/stores/salonStore';
import { useRouter } from 'vue-router';
import { connectSocket } from '@/services/socket';


const gameStore = useGameStore()
const salonStore = useSalonStore();
const router = useRouter();

onMounted(() => {
  console.log('Composant monté !')
  connectSocket()
})

gameStore.$subscribe((mutation, state) => {
  console.log('a change happened')
  console.log(mutation, state)
  saveState()
})

salonStore.$subscribe((mutation, state) => {
  console.log('a change happened')
  console.log(mutation, state)
  saveState()
})

const overlayType = ref<string>('');
const showOverlay = ref(false);
const toggleOverlay = (type?: string) => {
  if (type){
    overlayType.value = type;
    showOverlay.value = true;
  } else {
    showOverlay.value = false;
    overlayType.value = '';
  }
};

const applyMalus = (malusType: string ) => {
  if (malusType === 'Brouillage') {
    if (gameStore.points >= 4){
      attaque("brouillage")
    gameStore.points = gameStore.points - 4;
    } else {
      gameStore.notEnoughPoints = true;
      setTimeout(() => {
      gameStore.notEnoughPoints = false;},
      2000
    );
    }
  } else if (malusType === 'Blocage') {
    if (gameStore.points >= 4) {
      attaque("blocage")
    gameStore.points = gameStore.points - 4;
    } else {
      gameStore.notEnoughPoints = true;
      setTimeout(() => {
      gameStore.notEnoughPoints = false;},
      2000);
    }
  } else if (malusType === 'Suppression'){
    if (gameStore.points >= 4){
      attaque("suppression");
    gameStore.points = gameStore.points - 4;
  } else {
    gameStore.notEnoughPoints = true;
      setTimeout(() => {
      gameStore.notEnoughPoints = false;},
      2000);
    }
  };
}


const applyBonus = (bonusType: string) => {
  if (bonusType === 'Vision') {
    if (gameStore.points >= 10) {
      if (gameStore.visionBonusActive) {
        console.log("Vision bonus already active or recently used.");
        return;
      }
      bonus('vision');
      gameStore.points -= 10;

    } else {
      gameStore.notEnoughPoints = true;
      setTimeout(() => { gameStore.notEnoughPoints = false; }, 2000);
    }
  } else if (bonusType === 'Remplissage') {
    if (gameStore.points >= 6) {
      gameStore.triggerFillRandomEmptyCellBonus();
      gameStore.points -= 6;
    } else {
      gameStore.notEnoughPoints = true;
      setTimeout(() => { gameStore.notEnoughPoints = false; }, 2000);
    }
  }
};

  watch(() => salonStore.gameLaunchState, (gameLaunchState) => {
  if (gameLaunchState === false) {
    router.push('/dashboard')
  }
}, { immediate: true });

</script>

<template>

    <Header>

      <button class="abandonner" @click="toggleOverlay('abandon')"> J'abandonne </button>

      <Abandon :visible="showOverlay && overlayType === 'abandon'" @close="toggleOverlay()"></Abandon>


    </Header>

  <main>

    <div id="global">
      <Grille/>
      <Teleport to="body">
      <OpponentGridView
        v-if="gameStore.showVisionOverlay && gameStore.opponentGridForVision"
        :grid="gameStore.opponentGridForVision"
        :username="gameStore.opponentUsernameForVision || 'Adversaire'"
        class="overlay vision-overlay"
      />
    </Teleport>
      <div id="clavier">
        <ClavierMulti v-if="gameStore.typeJeu === 'multi'" @toggle-overlay="toggleOverlay"/>
        <Teleport to="body">
        <MalusComponent
        v-if="showOverlay && overlayType === 'Malus'"
        class="overlay"
        @close="toggleOverlay"
        @selectMalus="applyMalus"/>

        <BonusComponent
        v-if="showOverlay && overlayType === 'Bonus'"
        class="overlay"
        @close="toggleOverlay"
        @selectBonus="applyBonus"/>

        </Teleport>
        <ClavierSolo  v-if="gameStore.typeJeu === 'solo'"/>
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
  margin-top: 5.6rem;
}

#classement-container{
  color: white;
  width: 100vw;
  padding: 2vh;
}

.abandonner {
  cursor: pointer;
  background-color: #974575;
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
.overlay {
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 9999;
  padding: 2rem;
  border: 3px solid #974575;
  border-radius: 8px;
}

.vision-overlay { /* Stylez cet overlay comme vous le souhaitez */
  background-color: rgba(0, 0, 0, 0.85);
  border: 2px solid cyan;
  color: white;
  padding: 20px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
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
