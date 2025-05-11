<script setup lang="ts">
import { ref } from 'vue';
import { useGameStore } from '@/stores/gameStore'
import { storeToRefs } from 'pinia';
import { useSalonStore } from '@/stores/salonStore';
import { deleteRoom } from '@/services/socket';


  const salonStore = useSalonStore();

  const { joueurs } = storeToRefs(salonStore);

const joueur = ref([
  { id: 1, img:"/avatar1.png", nom: "Pierre Pliff", score: 52 },
  { id: 2, img:"/avatar2.png", nom: "Slalom dd", score: 31 },
  { id: 3, img:"/avatar3.png", nom: "Petit Pois", score: 10},
  { id: 4, img:"/avatar4.png", nom: "Infierno", score: 0 },
  { id: 5, img:"/avatar5.png", nom: "Hater du 69", score: 0 },
  { id: 6, img:"/avatar6.png", nom: "Amandine ", score: 0},
  { id: 7, img:"/avatar7.png", nom: "Feu rouge ", score: 0 },
  { id: 8, img:"/avatar8.png", nom: "Solange", score: 0 },
]);
</script>
<template>
<div id="all">
  <div id="classement">
    <div class="participant" v-for="p in joueurs" :key="p.id">
      <div id="position">
        <p class="rang"> 1er </p>
      </div>
      <div id="profil">
        <div class="avatar">
          <img :src="p.iconPath" alt="avatar du joueur" />
        </div>
        <div class="infos">
          <p class="nom"> {{ p.name }} </p>
          <p class="score"> 50 % </p>
        </div>
      </div>
    </div>
  </div>
</div>
</template>
<style scoped>
#all{
  border-radius: 3vw;
  background-color: black;
  box-shadow: 0 0 30px rgba(255, 0, 255, 0.6);
  padding: 2vh;
  margin-bottom: 2rem;
}
h2{
  color: white;
  align-items: center;

}
#classement{
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); /* Répartit équitablement */
  gap: 1rem;
  width: 100%;
}
.participant{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  border-radius: 1rem;
  width: 100%;
  height: 100%;

}
#profil{
  display: flex;
  align-items: center;
}
.avatar{
  margin-right: 1rem;
  width: 8vh;
  height: 8vh;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
img{
  width: 7vh;
  border-radius: 50%;
  background-color: purple;
}
.infos {
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
}
.infos .rang {
  position: absolute;
  top: -0.1;
  right: -0.005;

}
.infos .nom {
  font-weight: bold;
  white-space: nowrap;

}

.score {
  font-size: 0.9rem;
}

.rang {
  font-weight: bold;
  font-size: 0.9rem;
  margin-bottom: 0.2rem;
}

@media (max-width: 1150px) {
h2{
  text-align: center;
}
#all{
  margin-top: 2rem;
  margin-bottom: 0;
}

#classement{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  flex-wrap: nowrap;
  width: 100%;
  gap: 0.5rem;
}
.participant {
  flex: 1 1 0;               /* chaque carte prend une part égale */
  min-width: 0;              /* pour que le texte soit tronqué si besoin */
  padding: 0.3rem;

}
#profil{
  flex-direction: column;
}

.avatar{
  margin-right: 0;
}
.score{
  text-align: center;
}
}

@media (max-width: 800px) {
h2{
  text-align: center;
}
#all{
  width: fit-content;
  margin-bottom: 0;
  padding: 0;
  box-shadow: 0 0 10px rgba(255, 0, 255, 0.6);
}

#classement{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  flex-wrap: nowrap;
  width: 100vw;

}
.participant {
  flex: 1 1 0;               /* chaque carte prend une part égale */
  padding: 0.2vh;
  width: 100vw;
}

#profil{
  flex-direction: column;
}

img{
  width: 5vh;
}
.rang{
  font-size: 2vw;
}
.infos{
  font-size: 1.7vw;
}
.nom{
  font-size: 1.7vw;
  text-align: center;
}
.avatar{
  margin-right: 0;;
}
.score{
  text-align: center;
  font-size: 1.7vw;
}
}
</style>
