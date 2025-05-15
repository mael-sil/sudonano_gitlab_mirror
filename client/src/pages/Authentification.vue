<script setup lang="ts">
import { ref } from 'vue';
import Connexion from '../components/Connexion.vue'
import Inscription from '../components/Inscription.vue'
import HautPage from '../components/HautPage.vue';
import PiedPage from '../components/PiedPage.vue';

const page = ref<boolean>(true);


function changeForm(event: Event): void {
    const element = event.target as HTMLElement;
    if (element.id === 'onglet-connexion') {
        page.value = true;
    }
    if (element.id === 'onglet-inscription') {
        page.value = false;
    }

}


</script>

<template>


    <main id="authmain">
      <div id="auth">
        <nav>
            <h2 id="onglet-connexion" @click="changeForm" :class="{ active: page }">Connexion</h2>
            <h2 id="onglet-inscription" @click="changeForm" :class="{ active: !page }">Inscription</h2>
        </nav>
        <div id="formulaire">
            <Connexion v-if="page" />
            <Inscription v-else />
        </div>
      </div>

    </main>




</template>


<style>

.errorField{
  padding: 0rem 1rem;
  margin: 0.5rem 0rem;
}

.error {
    visibility: visible;
    color: white;

    background-color: #974575;
    border-radius: 0.4rem;
}

.hidden {
  visibility: hidden;
}

.field {
    display: flex;
    flex-direction: column;
    font-size: 1.1rem;

    margin: 1rem 0rem;
}

form {
    display: flex;
    flex-direction: column;
    align-items: center;
    align-content: center;
}
button:hover {
  cursor: pointer;
}
#authmain {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-image: url('/fond.jpg');
  background-repeat: no-repeat;
  background-size: cover;
}

nav {
    display: flex;
    flex-direction: row;

    justify-content: space-evenly;
    align-items: center;
    margin-bottom: 2rem;
}

nav h2 {
    margin: 0;
    color: lightgrey;

    font-size: 1.5rem;
}



#auth {
    background-color: black;
    box-shadow: 0 0 30px black;



    color: white;

    padding: 2rem 2rem;
    margin-bottom: 2rem;
    margin-top: 2rem;

    border-radius: 0.4rem;
}

#formulaire p {
    margin: 0.5rem 0rem;
}

h3 {
    margin: 0rem;
    font-size: 1.5rem;
}

button {
    margin-top: 1rem;
    padding: 0.5rem 5rem;

    background-color: black;
    color: white;
    border: 2px solid white;
    border-radius: 0.4rem;
}



input {
    background-color: black;
    color: white;
    padding: 0.5rem 5rem;
    text-align: center;
    border: none;
    border-bottom: solid 2px #974575;
}

::placeholder {
    text-align: center;
    color: lightgrey;
}

label {
    margin-bottom: 0.5rem;
}


.active {
    text-decoration: underline;
    text-decoration-color: #974575;
    color: white;
}

@media (max-width: 800px) {
    #formulaire {

        width: auto;

        input {
            padding: 0.5rem 3.5rem;

        }

    }
}
</style>
