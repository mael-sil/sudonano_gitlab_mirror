<script setup lang="ts">

</script>


<template>

  <div id="header">
    <p>By Mael Ito Salomé</p>

    <div class="titre">
    <h1> SudoNano </h1>
    <img src="/alien.png" alt="alien"/>
    </div>
   <p>Sauras-tu résoudre la grille avant tes adversaires tout en évitant leurs pièges ? </p>

   <form>
     <button name="play" id="play"> PLAY GAME </button>
   </form>

  </div>
</template>

<style scoped>



#header{

  display: flex;
  flex-direction: column;
  align-items: center;
  background-image: linear-gradient(to bottom, rgba(0, 0, 0, 0) 70%, black 100%),url("/fond.jpg");
  background-size: cover;
  color: white;
  font-family: 'Inter', sans-serif; /* Applique la police Inter */
  justify-content: center;
  text-align: center;
  padding: 2rem;
}



.titre{
  display: flex;
  align-items: center; /* Aligne l'image et le titre verticalement */
}

img{
  margin-left: 2rem;
  width: 10rem;
}

h1{
  font-size: 5rem;
}

p:first-of-type{
  align-self: flex-start ;
  margin-left: 1.5rem;
}

p{
  font-size: 1.3rem;
}
h2{
font-weight: lighter;
}

button{
  background-color: black;
  color: white;
  border: 0;
  border-radius: 5px;
  padding: 1rem;
  font-size: large;
  margin-bottom: 5rem;
  transition: all 0.5s ease;
}
#play:hover {
  transform: scale(1.2);
}
</style>
