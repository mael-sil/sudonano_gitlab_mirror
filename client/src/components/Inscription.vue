<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { API_CONFIG } from '@/config/api';

const router = useRouter();

const errorRegister = ref(false);
const errorMessage = ref('');

function listenRegister(event: Event): void {

  const form = event.target as HTMLFormElement; // 👈 on "force" le type ici
  const formData = new FormData(form);

  console.log(formData)

  errorRegister.value=false;
  errorMessage.value=""

  if(formData.get('password')!==formData.get('validation-password'))
{
  errorRegister.value=true;
  errorMessage.value="Les deux mot de passe sont différent"
  return;
}



  fetch(`${API_CONFIG.BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include',
    body: JSON.stringify({
      mail: formData.get('mail'),
      username: formData.get('username'),
      password: formData.get('password')
    })
  })
    .then(function (response) {
      if (response.ok) {
        errorRegister.value=false;
        return response.json();
      }
      else {
        console.log(response.status);
        if(response.status===409){
          errorRegister.value=true;
          errorMessage.value="Mail ou pseudo déjà utilisé";
        }
        throw ("Err " + response.json);
      }
    })
    .then(function (data) {
      console.log(data)
      localStorage.setItem("token", data.token)
      localStorage.setItem("username",data.username)
      router.push("/dashboard")
    })
    .catch(function (error) {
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
        <label for="mail">Email :</label>
        <input type="email" id="mail" name="mail" placeholder="Adresse email" required>
      </div>
      <div class="field">
        <label for="username">Nom d'utilisateur :</label>
        <input type="text" id="username" name="username" placeholder="Pseudo" required>
      </div>
      <div class="field">
        <label for="password">Mot de Passe :</label>
        <input pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
          title="Doit contenir au moins un chiffre, une lettre majuscule, une lettre minuscule, et au moins 8 caractères."
          type="password" id="password" name="password" placeholder="Mot de passe" required>
      </div>
      <div class="field">
        <label for="validation-password">Confirmer le mot de Passe :</label>
        <input pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
          title="Doit contenir au moins un chiffre, une lettre majuscule, une lettre minuscule, et au moins 8 caractères."
          type="password" id="validation-password" name="validation-password" placeholder="Mot de passe" required>
      </div>
      <div id="inscription_erreur" :class="{ error: errorRegister, hidden: !errorRegister, errorField: true }">
        <p>{{ errorMessage }}</p>
      </div>
      <button type="submit">Valider</button>
    </form>
  </div>
</template>
