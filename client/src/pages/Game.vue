<script setup>
import Header from '../components/HautPage.vue'
import Footer from '../components/PiedPage.vue'
import Grille from '../components/Grille.vue'
import Clavier from '../components/Clavier.vue';
import Classement from '../components/Classement.vue';
</script>

<template>

    <Header>

      <button class="abandonner"> J'abandonne </button>

    </Header>

    <main>
      <div id="grille">
      <Grille/>
      </div>
      <div id="clavier">

        <Clavier/>
      </div>
      <div id="classement">
      <Classement/>
      </div>
    </main>


    <Footer/>


</template>



<style scoped>

main{
  display: grid;
  justify-items: start;
  align-items: start;
  overflow-x: hidden;
}



#grille{
  grid-column: 1/3;
  grid-row: 1/3;
  padding-left: 2rem;
}

#clavier{
  grid-column:3/4 ;
  grid-row:1/3 ;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 10rem;
}

#classement{
  margin-top: 5rem;
  margin-left: 2rem;
  border: 4px solid purple;
  grid-column: 4/6;
  grid-row: 1/3;
}


.abandonner {
  background-color: purple;
  color: white;
  margin-bottom: 2rem ;
  border: none;
  height: 3rem;
  font-size: 1.2rem;
  transition: all 0.5s ease;
}


@media (max-width: 800px) {

    .abandonner {
      align-items: center;
      font-size: 1rem;
      padding: 0.4rem 0.8rem;
      width: 100%;
    }


    /* Adapte la disposition principale */
    main {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2rem;
    }

    /* Réduction de la grille */
    #grille {
        padding-left: 0;
        width: 80vw; /* Adapte la largeur de la grille */
        align-self: center;
    }

    /* Ajustement du clavier */
    #clavier {
        width: 10vw;
        margin-top: 2rem;
        align-items: center;
    }

    /* Classement en une colonne */
    #classement {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 90%;
        margin: 2rem auto;
    }

    /* Boutons "Malus" et "Bonus" ajustés */
    .multijoueur {
        flex-direction: column;
        gap: 0.5rem;
        align-items: center;
    }

    .malus, .bonus {
        width: 100%; /* Prend toute la largeur disponible */
    }

    /* Ajustement des boutons du clavier */
    button {
        width: 3rem;
        height: 3rem;

}
}



</style>
