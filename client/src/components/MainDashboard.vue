<script setup lang="ts">
import { useRouter } from 'vue-router';
const emit = defineEmits(['toggle-overlay'])
const router = useRouter();
function solo(event : Event): void{
  router.push('/game');
}
</script>

<template>
<main>
    <div id="body">
      <div class="perso">
        <img src='/test.png' alt="test">
        <p class="mess"> Bienvenue !</p>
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
  </main>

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
  cursor: pointer;
  background-color: purple;
  color: white;
  border: none;
  height: 5rem;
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
}
.mess {
  font-weight: bold;
  font-size: 1.4rem;
  margin-bottom: 1rem;
}
@media (max-width: 800px) {
    #body {
      flex-direction: column;
      justify-content: center;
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
