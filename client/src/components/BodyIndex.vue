<script setup lang="ts">

</script>

<template>
  <div id="body">

<div id="intro">

  <div id="texte1">
    <h2 class="titre1">Concept</h2>

    <p class="intro"> Bienvenue dans SudoNano, un jeu de Sudoku multijoueur où la logique seule ne suffit pas ! Défie tes amis ou d'autres joueurs en ligne dans des parties stratégiques où chaque coup compte.
      Remplis la grille de Sudoku plus vite que tes adversaires... mais attention ! Ils peuvent te tendre des pièges ! </p>
    </div>
    <img src="/index1.png" alt="img1" class="img1"/>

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

    <img src="/index2.png" alt="img2" class="img2"/>
  </div>

  </div>

</template>

<style scoped>

#body{
  background-color: black;
  color: white;
  padding: 2rem;
  gap: 4rem;
  display: flex;
  flex-direction: column;
}

#intro{
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;
}

#nouveauté{
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row-reverse;
  gap: 2rem;

}



.img1, .img2 {
  width: 30rem;
  height: auto;
  border-radius: 1.5rem;
  box-shadow: 0 0 30px rgba(255, 0, 255, 0.6);



}

#texte1, #texte2{
  max-width: 40rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.titre1, .titre2{
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #ffffff;
}

.intro,
.explications {
  font-size: 1.2rem;
  line-height: 1.6;
  color: #dddddd;
}

/* Listes */
.explications {
  list-style: none;
  padding: 0;
}

.explications li::before {
  content: "🔷 ";
  margin-right: 0.5rem;
  color: #00d0ff;
}

</style>
