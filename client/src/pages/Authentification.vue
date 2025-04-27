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

    <HautPage />
    <main>
        <nav>
            <p id="onglet-connexion" @click="changeForm" :class="{ active: page }">Connexion</p>
            <p id="onglet-inscription" @click="changeForm" :class="{ active: !page }">Inscription</p>
        </nav>
        <div id="formulaire">
            <Connexion v-if="page" />
            <Inscription v-else />
        </div>


    </main>

    <PiedPage />


</template>


<style>

.errorField{
  padding: 0rem 1rem;
  margin: 0.5rem 0rem;
}

.error {
    visibility: visible;
    color: white;

    background-color: red;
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

main {
    display: flex;
    flex-direction: column;


    align-content: center;
    align-items: center;

    background-color: black;
}

nav {
    display: flex;
    flex-direction: row;
}

nav p {
    margin: 2rem 4.5vw 2rem 4.5vw;
    color: white;

    font-size: 1.5rem;
}



#formulaire {
    background-color: #4D022E;
    color: white;

    width: 40vw;
    padding: 1rem 1rem;
    margin-bottom: 6rem;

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
}

button,
input {
    background-color: white;
    border-radius: 0.4rem;
}

input {
    padding: 0.5rem 5rem;
    text-align: center;
}

::placeholder {
    text-align: center;
}

label {
    margin-bottom: 0.5rem;
}


.active {
    text-decoration: underline;
    outline-color: #4D022E;

    text-shadow:
        -1px -1px 0 #974575,
        1px -1px 0 #974575,
        -1px 1px 0 #974575,
        1px 1px 0 #974575;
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
