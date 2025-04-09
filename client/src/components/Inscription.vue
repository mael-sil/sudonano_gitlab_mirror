<script setup lang="ts">

</script>

<template>
    <div id="inscription">
        <h3>Inscrivez-vous</h3>
        <p>Créez votre compte pour pouvoir jouer</p>
        <form id="inscription-form">
            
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