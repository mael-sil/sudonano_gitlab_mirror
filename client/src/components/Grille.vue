<script setup>

</script>

<template>

<div id="titre">
  <h2>Progression : 20%</h2>
  <h2>10 Pts</h2>
</div>


<table class="sudoku">
  <tbody>

    <tr>
      <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
    </tr>
    <tr>
      <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
    </tr>
    <tr>
      <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
    </tr>
    <tr>
      <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
    </tr>
    <tr>
      <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
    </tr>
    <tr>
      <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
    </tr>
    <tr>
      <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
    </tr>
    <tr>
      <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
    </tr>
    <tr>
      <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
    </tr>


  </tbody>
</table>

</template>



<style scoped>

#titre{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  color: white;

}


.sudoku {
    border-collapse: collapse;
    width: 35vw;
    height: 35vw;
    text-align: center;
    font-size: 20px;
    border: 4px solid purple;
    background-color: rgb(75, 73, 73);

}

.sudoku td {
    width: 40px;
    height: 40px;
    border: 1px solid white;
}


.sudoku tr:nth-child(3n) td {
    border-bottom: 3px solid white;
}
.sudoku td:nth-child(3n) {
    border-right: 3px solid white;
}

@media (max-width: 800px) {
    .sudoku {
        width: 80vw; /* Adapte la largeur à l'écran */
        max-width: 400px; /* Taille maximale plus petite */
        align-items: center;
    }

    .sudoku td {
        width: 30px;
        height: 30px;
    }

    #titre{
      justify-content: flex-start;
      gap: 16vw;
    }
  }
</style>
