<script setup lang="ts">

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
    <button class="1">1</button>
    <button class="2">2</button>
    <button class="3">3</button>
    <button class="4">4</button>
   </div>
   <div class="ligne2">
    <button class="5">5</button>
    <button class="6">6</button>
    <button class="7">7</button>
    <button class="8">8</button>
    <button class="9">9</button>
   </div>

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
