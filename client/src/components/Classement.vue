<script setup lang="ts">
import { ref } from 'vue';
const joueurs = ref([
  { id: 1, img:"/avatar1.png", nom: "Pierre Pliff", score: 52 },
  { id: 2, img:"/avatar2.png", nom: "Slalom dd", score: 31 },
  { id: 3, img:"/avatar3.png", nom: "Petit Pois", score: 10},
  { id: 4, img:"/avatar4.png", nom: "Infierno", score: 0 },
  { id: 5, img:"/avatar5.png", nom: "Hater du 69", score: 0 },
  { id: 6, img:"/avatar6.png", nom: "Amandine du 38", score: 0},
  { id: 7, img:"/avatar7.png", nom: "Feu rouge du 42", score: 0 },
  { id: 8, img:"/avatar8.png", nom: "Solange", score: 0 },
]);
</script>
<template>
<div id="all">
<div id="classement">
    <div class="participant" v-for="p in joueurs" :key="p.id">
    <div class="avatar">
      <img :src="p.img" alt="test" />
    </div>
    <div class="infos">
      <p class="rang"> 1er </p>
      <p class="nom"> {{ p.nom }} </p>
      <p class="score"> {{ p.score }} % </p>
    </div>
    </div>
</div>
</div>
</template>
<style scoped>
#all{

  border-radius: 4rem;
  background-color: purple;
  box-shadow: 0 0 30px rgba(255, 0, 255, 0.6);
  background-repeat: no-repeat;
  background-size: cover;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 2rem;
}
h2{
  color: white;
  align-items: center;

}
#classement{
  display: flex;
  flex-direction: row;
  color: white;

}
.participant{
  display: flex;
  align-items: center;
  padding: 0.5rem;
  position: relative;
}
.avatar{
  margin-right: 1rem;
  width: 8vh;
  height: 8vh;
  border-radius: 50%;
  background: conic-gradient(purple 0% 52%, transparent 52% 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
img{
  width: 7vh;
  height: 7vh;
  border-radius: 50%;
  background-color: white;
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
  margin-bottom: 0.3rem;
}
.infos .score {
  text-shadow: 0 0 10px rgba(255, 0, 255, 0.6);
}
@media (max-width: 800px) {
h2{
  text-align: center;
}
#classement{
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}
}
</style>
