<script setup>

</script>

<template>

<div class="multijoueur">
    <button class="malus">
      Malus 15pts
    </button>
    <button class="bonus">
      Bonus 15pts
    </button>
</div>

<table>

  <tbody>
    <tr>
        <td><button class="1">1</button></td> <td><button class="2">2</button></td> <td><button class="3">3</button></td>
    </tr>

    <tr>
      <td><button class="4">4</button></td> <td><button class="5">5</button></td> <td><button class="6">6</button></td>
    </tr>

    <tr>
      <td><button class="7">7</button></td> <td><button class="8">8</button></td> <td><button class="9">9</button></td>
    </tr>


  </tbody>
</table>


</template>



<style scoped>


  button{
    padding: 2rem;
    margin-top: 0;
    background-color: purple;


  }

  td {
    justify-content: center;
    width: 4rem;
    height: 4rem;

  }

  .multijoueur{
    gap: 1rem;

  }

  .malus, .bonus {
  width: 6.7rem; /* Ajuste la largeur */
  height: 2.5rem;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;

}

.multijoueur{
  display: flex;

}


</style>
