<script setup lang="ts">
  import { ref, watch } from 'vue'
  import { useRouter } from 'vue-router';
  import { useGameStore } from '@/stores/gameStore'
  import type { Player } from '@/models/player';
  import { storeToRefs } from 'pinia';
  import { useSalonStore } from '@/stores/salonStore';
  import { deleteRoom, launchGame } from '@/services/socket';



  const router = useRouter();

  const salonStore = useSalonStore();
  const { gameLaunchState } = storeToRefs(salonStore);
  const { joueurs } = storeToRefs(salonStore);

  const emit = defineEmits<{
  close:[],
  launch:[]
}>()
const gameStore = useGameStore()

function choisirMulti() {
  emit('launch')
  gameStore.setTypeJeu('multi')
  launchGame();
  router.push('/game')
}

watch(gameLaunchState, (isLaunched) => {
  if (isLaunched === true) {
    router.push('/game');
  }
}, { immediate: false });

function listenQuit(){
  deleteRoom();

  emit('close')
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
      <button class="begin" @click="choisirMulti" :disabled="joueurs.length<2">Commencer la partie</button>
      <button class="quit" @click="listenQuit">Fermer le salon</button>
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
  flex-direction: row;
  justify-content: space-around;
  gap: 1.5rem;
}

button:disabled {
  background-color: #ccc;
  color: #666;
  cursor: not-allowed;
  opacity: 0.6;
}

.begin, .quit {
  cursor: pointer;
  background-color: #974575;
  color: white;
  border: none;
  height: 5rem;
  font-size: 1.2rem;
  transition: all 0.5s ease;
}
.begin:hover, .quit:hover {
  background-color: #6c157e;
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

@media (max-width: 700px) {
  .hautPage{
    display: flex;
    flex-direction: column;
    align-items: baseline;
    justify-content: start;
  }

  .boutons{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  button{
    margin: 0;
  }

  h1{
    margin-bottom: 0;
  }

  .envoiCode{
    margin-top: 0;
  }
}

</style>
