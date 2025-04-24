<script setup lang="ts">
import { ref } from 'vue';
import HautPage from '../components/HautPage.vue';
import PiedPage from '../components/PiedPage.vue';

</script>

<template>

  <HautPage >
    <button class="deco"> Se déconnecter</button>
  </HautPage>

  <main>
    <div id="body">
      <div class="perso">
        <img src='/avatar1.png' alt="test">
        <p class="mess"> Bienvenue !</p>
        <p>Statistiques <br /><br />
         Victoires Solo: <br />
         Victoires Multijoueur : 1 <br />
         Victoires privées : 4
        </p>
      </div>
      <div class="boutons">
        <p class="mess"> Rejoindre une partie  </p>
        <button class="join"> Partage une partie avec d'autres joueurs connectés</button>
        <button class="join"> Partage une partie avec tes amis</button>
        <button class="join"> Jouer au Sudoku en solo</button>
      </div>
    </div>

  </main>

  <PiedPage />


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
  background-color: purple;
  color: white;
  border: none;
  margin-bottom: 2rem ;
  height: 3rem;
  font-size: 1.2rem;
  transition: all 0.5s ease;
}
.deco:hover,.join:hover {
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
