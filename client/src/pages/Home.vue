<script setup lang="ts">
import Header from '../components/HeaderIndex.vue'
import Footer from '../components/PiedPage.vue'


</script>

<template>

      <Header/>


  <main>

    <div id="intro">

    <div id="texte1">
      <h2 class="titre1">Concept</h2>

      <p class="intro"> Bienvenue dans SudoNano, un jeu de Sudoku multijoueur où la logique seule ne suffit pas ! Défie tes amis ou d'autres joueurs en ligne dans des parties stratégiques où chaque coup compte.
       Remplis la grille de Sudoku plus vite que tes adversaires... mais attention ! Ils peuvent te tendre des pièges ! </p>
    </div>
    <img src="/grille.png" alt="capture de la grille de sudoku" class="img1"/>

    </div>
    <div id="nouveauté">
      <div id="texte2">
        <h2 class="titre2">Nouveauté</h2>
        <ul class="explications">
          <li> Joue en temps réel contre d'autres joueurs</li>
          <li> Pose des pièges pour ralentir tes concurrents</li>
          <li> Utilise des bonus pour prendre l’avantage </li>
          <li> Classe-toi parmi les meilleurs et deviens le maître du Sudoku</li>

         </ul>
      </div>
    <img src="/salon.png" alt="capture du salon de joueurs" class="img2"/>
    </div>


  </main>


    <Footer/>



</template>

<style scoped>

main{
  background-color: black;
  color: white;
  padding: 2rem;
  gap: 4rem;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  align-items: unset;
}



#intro, #nouveauté{
  display: grid;
  grid-template-columns: auto auto;
  gap: 3rem;
  justify-items: center;
  align-items: center;
}



.img1, .img2 {
  width: 25rem;
  height: 25rem;
  border-radius: 1.5rem;
  box-shadow: 0 0 30px rgba(255, 0, 255, 0.6);
  padding: 1rem;
  transition: all 0.8s ease;
}
.img1:hover, .img2:hover {
  transform: scale(1.05);
}
.img2{
  grid-area: 1 / 1 / 2 / 2;
}

#texte2{
  grid-area: 1 / 2 / 3 / 2;
}

#texte1, #texte2{
  width: 28rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;
}

.titre1, .titre2{
  font-size: 2.6rem;
  margin-bottom: 1rem;
  color: #ffffff;
  margin-top: 0;
}

.intro,
.explications {
  font-size: 1.4rem;
  line-height: 1.6;
  color: #828282;
}



.explications {
  list-style: none;
  padding: 0;
}

.explications li::before {
  content: "👾 ";
  margin-right: 0.5rem;
  color: #00d0ff;
}


@media (max-width: 1000px)
  {

    main{
      align-items: center;
    }
    #body{
      justify-content: center;
      flex-wrap: wrap;
    }

    .img1{
      width: 19rem;
      height: 19rem;
    }

    .img2{
      display: none;
    }

    #intro, #nouveauté{
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
    }

    .titre1, .titre2{
      font-size: 2.2rem;
    }

    .explications, .intro{
      font-size: 1rem;
    }
    .titre1, .titre2, .intro, .explications{

      justify-content: flex-start;
      text-align: left;

    }
  }

@media (max-width: 750px) {
  #texte1, #texte2{
    width: 20rem;
  }
}


</style>
