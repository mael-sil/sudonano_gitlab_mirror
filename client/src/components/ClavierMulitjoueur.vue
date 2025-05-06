<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore'
const gameStore = useGameStore()

function setNumber(chiffre: number) {
  gameStore.setChiffreSelectionne(chiffre)
}
</script>

<template>

<div class="attaques">
    <button class="malus">
      Malus 15pts
    </button>
    <button class="bonus">
      Bonus 15pts
    </button>
</div>

<div id="boutons">

<div class="ligne1">
  <button v-for="n in 4"
          :key="n"
          @click="setNumber(n)"
  >
    {{ n }}
</button>
 </div>
 <div class="ligne2"></div>
 <button v-for="m in 9"
          :key="m"
          @click="setNumber(m)"

  >
    {{ m }}
</button>

</div>


</template>



<style scoped>

  #boutons{
    display: grid;
    grid-template-columns: repeat(3, 1fr);

    gap: 0.5rem;
    justify-items: center;
    margin-top: 0.5rem;

  }

  .ligne1,
  .ligne2 {
    display: contents;
  }

  button{
    cursor: pointer;
    padding: 2rem;
    margin-top: 0;
    background-color: purple;
    margin: 0.5rem;
  }

  .attaques{
    gap: 1rem;
    display: flex;
  }

  .malus, .bonus {
  width: 5.5rem;
  height: 2.5rem;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;

}

@media (max-width: 800px) {



  #boutons{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  #boutons button{
    width: 50px;
    height: 50px;
    font-size: 0.9rem;
    padding: 1rem;
  }

  .ligne1  {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    position: relative;
  }


  .ligne2 {
    display: grid;
    grid-template-columns: repeat(5, auto);
    gap: 0.5rem;
    justify-content: center;
  }

}


</style>
