<script setup lang="ts">
  import { ref } from 'vue'
  import { useRouter } from 'vue-router';
  import { useGameStore } from '@/stores/gameStore'
  const router = useRouter();
  interface Player {
    id:number
    name: string
    iconPath: string
  }
  const players = ref<Player[]>([
    { id: 1, name: 'Pierre Pliff',iconPath:'/test.png'},
    { id: 2, name: 'Slalom dd',iconPath:'/test2.png'},
  ])

  const emit = defineEmits<{
  close:[]
}>()
const gameStore = useGameStore()

function choisirMulti() {
  gameStore.setTypeJeu('multi')
  router.push('/game')
}

</script>

<template>
  <div class="salon">

    <div class="hautPage">
      <h1 class="nomSalon">Salon #1750</h1>
      <p class="envoiCode">Envoyez le code à vos amis pour qu'ils puissent vous rejoindre</p>
    </div>
    <div class="listeJoueurs">
      <div v-for="player in players"
        :key="player.id"
        class="player-container">
        <img :src="player.iconPath"
             :alt="`Icône de ${player.name}`"
             class="player-icon"/>
        <p class="player-name">{{  player.name }}</p>
      </div>
    </div>
    <div class="boutons">
      <button class="begin" @click="choisirMulti">Commencer la partie</button>
      <button class="quit" @click="emit('close')">Fermer le salon</button>
    </div>
  </div>
</template>

<style scoped>
  .salon{
    display: flex;
    flex-direction: column;
    color: white;
  }
  .hautPage{
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-around;
    gap: 1rem;
  }
  .listeJoueurs {
  display: flex;
  flex-flow: column wrap;
  align-items: center;
  max-height: 300px;
  gap: 0.5rem;
  width: 100%;
  padding: 1rem;
}
  .boutons{
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  gap: 1.5rem;
}
.begin, .quit {
  cursor: pointer;
  background-color: purple;
  color: white;
  border: none;
  height: 5rem;
  font-size: 1.2rem;
  transition: all 0.5s ease;
}
.begin:hover, .quit:hover {
  background-color: #6c157e;
}
.player-container {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem;
  border-radius: 4px;
}

.player-icon {
  width: 2.5rem;
  height: 2.5rem;
  object-fit: cover;
  border-radius: 50%;
}

.player-name {
  margin: 0;
  font-size: 1.2rem;
  color: white;
}

</style>
