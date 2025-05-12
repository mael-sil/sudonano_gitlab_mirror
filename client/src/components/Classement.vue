<script setup lang="ts">
import { useSalonStore } from '@/stores/salonStore';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';

const salonStore = useSalonStore();

const { joueurs } = storeToRefs(salonStore);
</script>
<template>
<div id="all">
<div id="classement">
    <div class="participant" v-for="p in joueurs.slice().sort((a, b) =>(b.progression ?? 0) - (a.progression ?? 0))" :key="p.id">
    <div class="avatar">
      <img :src="p.iconPath" alt="test" />
    </div>
    <div class="infos">
      <p class="rang"> 1er </p>
      <p class="nom"> {{ p.name }} </p>
      <p class="score"> {{ p.progression }} % </p>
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
