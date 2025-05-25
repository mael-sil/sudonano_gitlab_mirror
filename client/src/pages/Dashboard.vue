<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';

import MainDashboard from '../components/MainDashboard.vue';
import ChoixNb from '../components/ChoixNb.vue';
import ChoixAmis from '../components/ChoixAmis.vue';
import SalonCreateur from '../components/SalonCreateur.vue';
import SalonUtilisateur from '@/components/SalonUtilisateur.vue';
import ChargementMulti from '@/components/ChargementMulti.vue';
import { useRouter } from 'vue-router';
import {connectSocket, createRoomAndJoin, disconnectSocket, joinRoom, saveState } from '@/services/socket';
import { useSalonStore } from '@/stores/salonStore';
import { useGameStore } from '@/stores/gameStore';

const overlayType = ref<string>('');
const showOverlay = ref(false);
const salonCode = ref<number>(-1);

const salonStore = useSalonStore();
const gameStore = useGameStore();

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


watch(() => salonStore.codeSalon, () => {
  if (salonStore.codeSalon !== -1) {
    if (salonStore.isCreateur === true) {
      overlayType.value = 'createSalon';
    } else {
      overlayType.value = 'joinSalon';
    }
    showOverlay.value = true;
  }
}, { immediate: true });

watch(() => salonStore.gameLaunchState, (gameLaunchState) => {
  if (gameLaunchState === true) {
    router.push('/game')
  }
}, { immediate: true });



const toggleOverlay = (type?: string, code?: string) => {
  console.log('debut toggle overlay')
  if (type){
  overlayType.value =type;
  showOverlay.value=true
  console.log(type);
    if (code) {
      salonCode.value = parseInt(code);
      console.log(code)
    }
  }else{
    showOverlay.value= false;
  }

  console.log("showOverlay.value",showOverlay.value);
  console.log('fin toggle overlay')
}



const router = useRouter();

function logout():void
{
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  router.push("/")
}

const username = ref<string>('')

const savedUsername = localStorage.getItem("username");

if(savedUsername!==null)
{
  username.value=savedUsername
}else{
  logout();
}


function listenCreateSalon(){
  toggleOverlay('createSalon')
  console.log('listenCreateSalon');
  createRoomAndJoin();
}

function listenJoinSalon(code: string){
  toggleOverlay('joinSalon',code)
  console.log('listenJoinSalon');
  joinRoom(salonCode.value);
}

/*
watch(
  () => ({ show: showOverlay.value, type: overlayType.value }),
  ({ show, type }) => {
    if (show && type === 'createSalon') {
      createRoomAndJoin(username.value, salonStore);
    }else if(show && type === 'joinSalon'){
      joinRoom(salonCode.value,username.value, salonStore);
    }
  }
);
*/

</script>

<template>


  <main class="dashboard-container">

    <header>
      <button class="pub"> Découvrez aussi <img src="/mcd.png" id="mcd" alt="log de mot compte double"></button>
      <button class="deco" @click="logout"> Se déconnecter</button>
    </header>

     <MainDashboard @toggle-overlay="toggleOverlay"/>


    <teleport to="body">
      <ChoixNb
        v-if="showOverlay && overlayType === 'multiplayer'"
        class="overlay"
        @close="toggleOverlay"
        @selectPlayers="(nb) => toggleOverlay('loading')"/>
        <ChargementMulti
          v-if="showOverlay && overlayType === 'loading'"
          class="overlay"
          />
        <ChoixAmis
        v-if="showOverlay && overlayType === 'friends'"
        class="overlay"
        @close="toggleOverlay"
        @createSalon=listenCreateSalon
        @joinSalon=listenJoinSalon
        />
        <SalonCreateur
          v-if="showOverlay && overlayType ==='createSalon'"
          class="overlay"
          @close="toggleOverlay"
          @launch="() => toggleOverlay('loading')"
          />
        <SalonUtilisateur
          v-if="showOverlay && overlayType ==='joinSalon'"
          class="overlay"
          @close="toggleOverlay"
          />
    </teleport>

</main>
</template>

<style scoped>
#body{
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  padding: 2rem;
  margin-bottom: 2rem;
  margin: 1rem;
}
.join {
  background-color: purple;
  color: white;
  border: none;
  height: 5rem;
  font-size: 1.2rem;
  transition: all 0.5s ease;
}

.deco, .pub {
  cursor: pointer;
  background-color: black;
  color: white;
  border: none;
  margin-bottom: 5rem ;
  height: 3rem;
  font-size: 1.2rem;
  transition: all 0.5s ease;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

}
.deco{
  margin-right: 1rem;
  margin-left: 0.5rem;

}


.deco:hover{
  background-color: #6c157e;
  transform: scale(1.1);
}

.pub{
  margin-left: 1rem;
  margin-right: 0.5rem;
  padding: 0.5rem 1rem
}

.pub:hover{
  background-color: #6c157e;
  transform: scale(1.06);
}
.dashboard-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-image: url('/fond.jpg');
  background-repeat: no-repeat;
  background-size: cover;
}
.overlay {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 9999;
  background-color: black;
  padding: 2rem;
  border: 3px solid purple;
  border-radius: 8px;
}

header{
  display: flex;
  width: 100%;
  justify-content: space-between;

}

@media (max-width: 800px) {
    #body {
      flex-direction: column;
      justify-content: center;
      margin-bottom: 4vh;
      padding: 1.2rem;
    }
    .perso{
      align-items: center;
    }
    .deco, .pub {
      align-items: center;
      padding-left: 20px;
      padding-right: 20px;
      height: auto;
      flex-direction: column;
      font-size: 1rem;
    }

    #mcd {
    height: 1.5rem;
}


  }


#mcd {
    max-width: 100%;
    height: 2.5rem;
    object-fit: contain;
}
</style>

