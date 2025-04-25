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
<h2>
  Classement
</h2>

<div id="classement">

    <div class="participant" v-for="p in joueurs" :key="p.id">
    <div class="avatar">
    <img :src="p.img" alt="test" />
    </div>
    <p> 1er  </p>
    <p> {{ p.nom }} </p>
    <p> {{ p.score }} % </p>
    </div>



</div>

</div>

</template>



<style scoped>
#all{
  border: 4px solid purple;
}

h2{
  color: white;
}

#classement{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  color: white;
  justify-content: center;
  margin: 1rem;
}



.participant{
  display: grid;
  align-items: center;
  text-align: center;
}

.column {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.avatar{
  grid-column: 1/2;
  grid-row: 1/3;
  margin-right: 1rem;
  margin-top: 0.5rem;
  width: 8vh;
  height: 8vh;
  border-radius: 50%;
  background: conic-gradient(purple 0% 52%, transparent 52% 100%);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

img{

  width: 7vh;
  height: 7vh;
  border-radius: 50%;
  background-color: white;

}


p:nth-child(2) {
  grid-row: 1/2;
  grid-column: 3/4;
  font-weight: bold;
}

p:nth-child(3) {
  grid-row: 2/3;
  grid-column: 3/4;
}

p:nth-child(4) {
  grid-row: 1/2;
  grid-column: 4/5;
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
