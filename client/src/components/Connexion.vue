<script setup lang="ts">

</script>

<template>
    <div id="connexion">
            <h3>Connectez vous</h3>
            <p>Connectez vous pour pouvoir jouer </p>
            <form id="connexion-form">
                
                <div class="field">
                    <label for="username">Nom d'utilisateur :</label>
                    <input type="text" id="username" name="username" placeholder="Pseudo" required >
                </div>
                <div class="field">
                    <label for="password">Mot de Passe :</label>
                    <input type="password" id="password" name="password" placeholder="Mot de passe" required>
                </div>
                <div id="connexion_erreur" class="hidden">
                    <p>Invalid login or password</p>
                </div>
                <button type="submit">Valider</button>
            </form>
        </div>
</template>