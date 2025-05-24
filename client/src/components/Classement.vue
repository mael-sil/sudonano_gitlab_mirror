<script setup lang="ts">
import { useSalonStore } from '@/stores/salonStore';
import { storeToRefs } from 'pinia';
import { computed, ref } from 'vue';

const salonStore = useSalonStore();

const { joueurs } = storeToRefs(salonStore);

const joueurRang = computed(() => {
  return [...joueurs.value].sort((a, b) => (b.progression ?? 0) - (a.progression ?? 0));
});

function getSuffix(index: number) {
  if (index === 0) return '1er';
  return `${index + 1}ème`;
}

</script>
<template>
<div id="all">
  <div id="classement">
    <div class="participant" v-for="(joueur, index) in joueurRang" :key="joueur.id">
      <div class="position">
        <p class="rang"> {{ getSuffix(index) }} </p>
      </div>
      <div id="profil">
        <div class="avatar">
          <img :src="joueur.iconPath" :alt="`Icône de ${joueur.name}`" />
        </div>
        <div class="infos">
        <p class="nom"> {{ joueur.name }} </p>
        <p class="score"> {{ joueur.progression }} % </p>
        </div>
      </div>
    </div>
  </div>
</div>

</template>
<style scoped>
#all{
  border-radius: 1rem;
  background-color: black;
  box-shadow: 0 0 30px rgba(255, 0, 255, 0.6);
  padding: 2vh;
}
h2{
  color: white;
  align-items: center;

}
#classement{
  display: flex;
  flex-direction: row;
  gap: 1rem;
  width: fit-content;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
}
.participant{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  border-radius: 1rem;
  width: 10rem;
  height: auto;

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
  text-align: center;
  word-break: break-all;
}

.score {
  font-size: 0.9rem;
  text-align: center;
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


.participant{
  width: 5rem;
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
