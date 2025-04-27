<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

function listenRegister(event: Event): void{

const form = event.target as HTMLFormElement; // 👈 on "force" le type ici
const formData = new FormData(form);

console.log(formData)

fetch('https://localhost:3000/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      mail: formData.get('mail'),
      username: formData.get('username'),
      password: formData.get('password')
    })})
  .then(function(response){
  if (response.ok) {
    return response.json();
  }
  else {
    console.log(response.status);
    throw ("Err " + response.status);
  }
  })
  .then(function(data){
  console.log(data)
  localStorage.setItem("token",data.token)
  router.push("/dashboard")
  })
  .catch(function(error){
    console.log(error);
  });

}

</script>

<template>
    <div id="inscription">
        <h3>Inscrivez-vous</h3>
        <p>Créez votre compte pour pouvoir jouer</p>
        <form id="inscription-form" @submit.prevent="listenRegister">

            <div class="field">
                <label for="mail">Email</label>
                <input type="text" id="mail" name="mail" placeholder="Adresse email" required>
            </div>
            <div class="field">
                <label for="username">Nom d'utilisateur</label>
                <input type="text" id="username" name="username" placeholder="pseudo" required>
            </div>
            <div class="field">
                    <label for="password">Mot de Passe :</label>
                    <input type="password" id="password" name="password" placeholder="Mot de passe" required>
            </div>
            <div class="field">
                    <label for="password">Confirmer le mot de Passe :</label>
                    <input type="password" id="password" name="password" placeholder="Mot de passe" required>
                </div>
            <button type="submit">Valider</button>
        </form>
    </div>
</template>
