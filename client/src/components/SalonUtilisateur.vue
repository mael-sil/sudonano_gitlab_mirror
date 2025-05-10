<script setup lang="ts">
  import { storeToRefs } from 'pinia';
import { ref, watch } from 'vue'
import { useSalonStore } from '@/stores/salonStore';
import { leaveRoom } from '@/services/socket';
import { useRouter } from 'vue-router';
import { useGameStore } from '@/stores/gameStore';
const router = useRouter();

  const salonStore = useSalonStore();
  const gameStore = useGameStore()

  const { joueurs, gameLaunchState} = storeToRefs(salonStore);

  const emit = defineEmits(['close'])

  watch(joueurs, (newJoueurs) => {
    if (newJoueurs.length === 0) {
      console.log('vide');

      alert('Le créateur du salon a supprimé le salon')
      emit('close');
    }
  });

  watch(gameLaunchState, (gameLaunchState) =>
  {
    console.log("gameLaunchState"+gameLaunchState);
    if(gameLaunchState===true){
      gameStore.setTypeJeu('multi')
      router.push('/game')
    }
  });



  function listenQuit(){
    leaveRoom(salonStore);


    emit('close');
  }
</script>

<template>
  <div class="salon">

    <div class="hautPage">
      <h1 class="nomSalon">Salon #{{String(salonStore.codeSalon).padStart(4,'0')}}</h1>
      <p class="envoiCode">Envoyez le code à vos amis pour qu'ils puissent vous rejoindre</p>
    </div>
    <div class="listeJoueurs">
      <div v-for="player in joueurs"
        :key="player.id"
        class="player-container">
        <img :src="player.iconPath"
             :alt="`Icône de ${player.name}`"
             class="player-icon"/>
        <p class="player-name">{{  player.name }}</p>
      </div>
    </div>
    <div class="boutons">
      <p class="wait">Patientez pendant que le créateur lance sa partie...</p>
      <button class="quit" @click="listenQuit">Quitter le salon</button>
    </div>
  </div>
</template>

<style scoped>
  .salon{
    display: flex;
    flex-direction: column;
    color: white;
  }
  .hautPage{
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-around;
    gap: 1rem;
  }
  .listeJoueurs {
  display: flex;
  flex-flow: column wrap;
  align-items: center;
  max-height: 300px;
  gap: 0.5rem;
  width: 100%;
  padding: 1rem;
}
  .boutons{
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  gap: 1.5rem;
}
 .quit {
  cursor: pointer;
  background-color: purple;
  color: white;
  border: none;
  height: 5rem;
  font-size: 1.2rem;
  transition: all 0.5s ease;
}
 .quit:hover {
  background-color: #6c157e;
}
.wait{
  cursor: pointer;
  color:white;
  font-size: 1.5rem;
  transition: all 0.5s ease;
}
.wait:hover{
  color: #6c157e;
}
.player-container {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem;
  border-radius: 4px;
}

.player-icon {
  width: 2.5rem;
  height: 2.5rem;
  object-fit: cover;
  border-radius: 50%;
}

.player-name {
  margin: 0;
  font-size: 1.2rem;
  color: white;
}

</style>
