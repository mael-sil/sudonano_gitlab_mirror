<script setup lang="ts">
import { useRouter } from 'vue-router';
import Connexion from './Connexion.vue';
import AlienMonster from './AlienMonster.vue';

const router = useRouter();

function connexion(event : Event): void{
  event.preventDefault();
  router.push('/dashboard')
}
</script>

<template>
  <div id="header">
    <p>By Mael Ito Salomé</p>

    <div class="titre">
      <h1> SudoNano </h1>
      <AlienMonster class="header-alien" />
    </div>

    <div class="intro-section">
      <p class="intro-text">Sauras-tu résoudre la grille avant tes adversaires tout en évitant leurs pièges ?</p>
    </div>

    <form>
      <button name="play" id="play" @click="connexion"> PLAY GAME </button>
    </form>
  </div>
</template>

<style scoped>
#header{
  display: flex;
  flex-direction: column;
  align-items: center;
  background-image: linear-gradient(to bottom, rgba(0, 0, 0, 0) 70%, black 100%),url("/fond.jpg");
  background-size: cover;
  color: white;
  font-family: 'Inter', sans-serif;
  justify-content: center;
  text-align: center;
  padding: 2rem;
  text-shadow: 5px 5px 5px black;
}

.titre{
  display: flex;
  align-items: center;
}


.header-alien {
  margin-left: 1rem;
  width: 10rem;
  height: 10rem;

}

h1{
  font-size: 5rem;
}

p:first-of-type{
  align-self: flex-start ;
  margin-left: 1.5rem;
  color: white;
}


.intro-text {
  font-size: 1.6rem;

  font-weight: bold;
  margin-top: 1rem;
  margin-bottom: 1.5rem;
  animation: pulse 2s ease infinite alternate;
}
@keyframes pulse {
  0% {
    color: #e0e0e0;
  }

  100% {
    color: #a565a5;
  }
}


.intro-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}


button{
  background-color: black;
  color: white;
  border: 0;
  border-radius: 5px;
  border: 2px solid white;
  padding: 1rem;
  font-size: large;
  margin-bottom: 5rem;
  transition: all 0.5s ease;
  cursor: pointer;
}
#play:hover {
  transform: scale(1.2);
}

@media (max-width: 800px) {
  #header{
    padding: 1rem;
  }
  h1{
    font-size: 3rem;
  }
  .intro-text {
    font-size: 1rem;
  }
  .header-alien {
    width: 8vh;
    height: 8vh;
  }

}
</style>
