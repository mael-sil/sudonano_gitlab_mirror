<script setup lang="ts">
import type { Result } from '@/models/result';
import { useScoreService } from '@/services/score';
import { useGameStore } from '@/stores/gameStore';
import { useSalonStore } from '@/stores/salonStore';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';



const scoreRef=ref<Result>({
                solo_games: 0,
                solo_wins: 0,
                multiplayer_games: 0,
                multiplayer_wins: 0
            })

const emit = defineEmits(['toggle-overlay'])
const router = useRouter();

onMounted(()=>{
  fetchScore()
})


const gameStore = useGameStore()
const salonStore = useSalonStore()
const pseudo = localStorage.getItem("username");
const scoreService=useScoreService();

const fetchScore = async () => {
  const score = await scoreService.getScore(pseudo ?? '');
  if (score) {
    console.log('Score récupéré :', score);
    scoreRef.value = score;
  } else {
    console.log('Échec de la récupération du score.');
  }
}


const addSoloGame = async () => {
  const success = await scoreService.postSoloGame(pseudo ?? '')
  if (success) {
    console.log('Score envoyé !')
  } else {
    console.log('Échec de l\'envoi.')
  }
}

function solo(event : Event): void{
  gameStore.setTypeJeu('solo');

  console.log("start solo")
  salonStore.gameLaunchState= true;
  addSoloGame();

  router.push('/game');
}



</script>

<template>


  <div id="body">
    <div class="perso">
      <img :src= "`/avatar${salonStore.nb}.png`"  :alt="`Icône de ${salonStore.pseudoLocal}`">
      <h1 class="mess"> Bienvenue {{ pseudo }} !</h1>
      <h2 class="stats">Statistiques</h2>
      <p class="stats">Nombre partie Solo: {{ scoreRef.solo_games }} </p>
      <p class="stats">Nombre de grille solo résolue: {{ scoreRef.solo_wins }} </p>
      <p class="stats">Nombre partie multijoueur: {{ scoreRef.multiplayer_games }} </p>
      <p class="stats">Nombre partie multijoueur gagné: {{ scoreRef.multiplayer_wins }}</p>
    </div>
    <div class="boutons">
      <h2 class="mess"> Rejoindre une partie </h2>
      <button class="join" @click="$emit('toggle-overlay', 'multiplayer')" disabled> Rejoint une partie public (à venir)</button>
      <button class="join" @click="$emit('toggle-overlay', 'friends')"> Partage une partie avec tes amis</button>
      <button class="join" @click="solo"> Jouer au Sudoku en solo</button>
    </div>
  </div>


</template>
<style scoped>


#body{
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  padding: 2rem;
  background-color: black;
  border-radius: 0.4rem;
  box-shadow: 0 0 30px black;
}
h1 {
  animation: pulse 2s ease infinite alternate;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.05);
  }
}
h1.mess{
  font-size: 1.6rem;
  word-break: break-all;
}


.perso{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: baseline;
  padding: 2rem;
  color: white;
}

img {
  align-self: center;
  transition: all 0.8s ease;
}
img:hover {
  transform: scale(1.2);
}


.perso h2{
  font-size: 1.4rem;
}

.perso p{
  margin: 0.2rem;
}

.join {
  cursor: pointer;
  background-color: #974575;
  color: white;
  border: none;
  height: 5rem;
  width: 30rem;
  font-size: 1.2rem;
  transition: all 0.5s ease;
}

button:disabled {
  background-color: #ccc;
  color: #666;
  cursor: not-allowed;
  opacity: 0.6;
}

.join:hover {
  background-color: #6c157e;
  transform: scale(1.1);
}
.stats{
  color: whitesmoke;
  transition: all 0.8s ease;
}
.stats:hover {
  color: rgb(120, 52, 175);
}
.boutons {
  display: flex;
  flex-direction: column;
  color: white;
  font-size: larger;
  padding: 3vh;
}

.boutons{
  align-items: center;
}

.mess {
  font-weight: bold;
  font-size: 1.4rem;
  margin-bottom: 1rem;
  justify-content: space-around;
}

@media (max-width: 950px) {
  img{
    width: 20vh;
    height: 20vh;
  }


  .join{
      width: 15rem;
      padding: 0.5rem;
  }
}

</style>
