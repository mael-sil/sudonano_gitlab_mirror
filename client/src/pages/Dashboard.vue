<script setup lang="ts">
import { ref } from 'vue';
import HautPage from '../components/HautPage.vue';
import PiedPage from '../components/PiedPage.vue';
import MainDashboard from '../components/MainDashboard.vue';
import ChoixNb from '../components/ChoixNb.vue';
import ChoixAmis from '../components/ChoixAmis.vue';
import SalonCreateur from '../components/SalonCreateur.vue';
import SalonUtilisateur from '@/components/SalonUtilisateur.vue';
import ChargementMulti from '@/components/ChargementMulti.vue';
import { useRouter } from 'vue-router';

const overlayType = ref<string>('');
const showOverlay = ref(false);
const salonCode = ref('');
const toggleOverlay = (type?: string, code?: string) => {
  if (type){
  overlayType.value =type;
  console.log("test type overlay");
    if (code) {
      salonCode.value = code;
    }
  }
  showOverlay.value= !showOverlay.value;
  console.log("test overlay");
}

const router = useRouter();

function listenLogout():void
{
  localStorage.removeItem("token");
  router.push("/")
}
</script>

<template>
  <div class="dashboard-container">
    <HautPage >
      <button class="deco" @click="listenLogout"> Se déconnecter</button>
    </HautPage>

     <MainDashboard @toggle-overlay="toggleOverlay"/>

    <PiedPage />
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
        @createSalon="() => toggleOverlay('createSalon') "
        @joinSalon="(code) => toggleOverlay('joinSalon',code)"
        />
        <SalonCreateur
          v-if="showOverlay && overlayType ==='createSalon'"
          class="overlay"
          @close="toggleOverlay"
          />
        <SalonUtilisateur
          v-if="showOverlay && overlayType ==='joinSalon'"
          class="overlay"
          @close="toggleOverlay"
          />
    </teleport>
  </div>
</template>
<style scoped>
#body{
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  width: 100%;
  padding: 2rem;
}
.join {
  background-color: purple;
  color: white;
  border: none;
  height: 5rem;
  font-size: 1.2rem;
  transition: all 0.5s ease;
}

.deco {
  cursor: pointer;
  background-color: purple;
  color: white;
  border: none;
  margin-bottom: 2rem ;
  height: 3rem;
  font-size: 1.2rem;
  transition: all 0.5s ease;
}
.deco:hover{
  background-color: #6c157e;
  transform: scale(1.1);
}
.dashboard-container {
  position: absolute;
  width: 100%;
  height: 100vh;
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
</style>

