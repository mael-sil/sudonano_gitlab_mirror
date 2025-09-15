<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { API_CONFIG } from '@/config/api';

const router = useRouter();

const errorLogin = ref(false);

function listenLogin(event: Event): void{

  const form = event.target as HTMLFormElement; // 👈 on "force" le type ici
  const formData = new FormData(form);

  console.log(formData)


  fetch(`${API_CONFIG.BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({
        username: formData.get('username'),
        password: formData.get('password')
      })})
  .then(function(response){
  if (response.ok) {
    errorLogin.value=false;
    return response.json();
  }
  else {
    console.log(response.status);
    if(response.status===401){
      errorLogin.value=true;
    }
    throw ("Err " + response.status);
  }
  })
  .then(function(data){
  console.log(data)
  localStorage.setItem("token",data.token)
  localStorage.setItem("username",data.username)
  router.push("/dashboard")
  })
  .catch(function(error){
    console.log(error);
  });

}

</script>

<template>
    <div id="connexion">
            <h3>Connectez vous</h3>
            <p>Connectez vous pour pouvoir jouer </p>
            <form id="connexion-form" @submit.prevent="listenLogin">

                <div class="field">
                    <label for="username">Nom d'utilisateur :</label>
                    <input type="text" id="username" name="username" placeholder="Pseudo" required >
                </div>
                <div class="field">
                    <label for="password">Mot de Passe :</label>
                    <input type="password" id="password" name="password" placeholder="Mot de passe" required>
                </div>
                <div id="connexion_erreur" :class="{ error: errorLogin, hidden : !errorLogin , errorField: true} ">
                    <p>Invalid login or password</p>
                </div>
                <button type="submit">Valider</button>
            </form>
        </div>
</template>
