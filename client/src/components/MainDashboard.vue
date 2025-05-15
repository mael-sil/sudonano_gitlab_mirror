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
        <img src='/test.png' alt="test">
        <p class="mess"> Bienvenue {{ pseudo }} !</p>
        <p>Statistiques <br /><br />
         Nombre partie Solo: {{ scoreRef.solo_games }} <br />
         Nombre de grille solo résolue: {{ scoreRef.solo_wins }} <br />
         Nombre partie multijoueur: {{ scoreRef.multiplayer_games }} <br />
         Nombre partie multijoueur gagné: {{ scoreRef.multiplayer_wins }}
        </p>
      </div>
      <div class="boutons">
        <p class="mess"> Rejoindre une partie  </p>
        <button class="join" @click="$emit('toggle-overlay', 'multiplayer')"> Partage une partie avec d'autres joueurs connectés</button>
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

.join:hover {
  background-color: #6c157e;
  transform: scale(1.1);
}
.perso,.boutons {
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

@media (max-width: 800px) {
  img{
    width: 20vh;
    height: 20vh;
  }
  .perso{
    align-items: center;
  }

  .join{
      width: 15rem;
      padding: 0.5rem;
  }
}

</style>
