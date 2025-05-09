<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore';
import { useRouter } from 'vue-router';

const emit = defineEmits(['toggle-overlay'])
const router = useRouter();


const gameStore = useGameStore()
const pseudo = localStorage.getItem("username");

function solo(event : Event): void{
  gameStore.setTypeJeu('solo');
  router.push('/game');
}



</script>

<template>

    <div id="body">
      <div class="perso">
        <img src='/test.png' alt="test">
        <p class="mess"> Bienvenue {{ pseudo }} !</p>
        <p>Statistiques <br /><br />
         Victoires Solo: <br />
         Victoires Multijoueur : 1 <br />
         Victoires privées : 4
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
    #body {
      flex-direction: column;
      justify-content: center;
      width: auto;
    }
    .perso{
      align-items: center;
    }
    .boutons,.deco {
      align-items: center;
      padding-left: 20px;
      padding-right: 20px;
      height: inherit;
    }
}
</style>
