<script setup lang="ts">



</script>
<template>
  <div id="description" class="div-principale">
    <h2>Le projet</h2>
    <p>Sudonano est un projet réalisé dans le cadre d'une SAE (Situation d'Apprentissage et d'Évaluation) du BUT
      Informatique à l'IUT lyon 1.
      L'objectif était de mettre en pratique nos compétences en développement et de travailler en équipe sur une
      application complète.</p>
  </div>
  <div id="equipe" class="div-principale">
    <h2>L'équipe</h2>
    <p>Le projet à été réalisé par : </p>
    <div class="img-grid">
      <div class="img-div">
        <img class="round-img pulse-glow" src="/bottts-ito.svg" alt="Avatar Ito">
        <h3>Ito <a href="https://www.linkedin.com/in/hariniaina-itokiana-rak/"><font-awesome-icon :icon="['fab', 'linkedin']" /></a></h3>
      </div>

      <div class="img-div">
        <img class="round-img pulse-glow" src="/bottts-salome.svg" alt="Avatar Salome">
        <h3>Salomé <a href="https://www.linkedin.com/in/salom%C3%A9-amenouche-67b33534b/"><font-awesome-icon :icon="['fab', 'linkedin']" /></a></h3>
      </div>


      <div class="img-div">
        <img class="round-img pulse-glow" src="/bottts-mael.svg" alt="Avatar Mael">
        <h3>Mael <a href="https://www.linkedin.com/in/mael-silvestre-siaz/"><font-awesome-icon :icon="['fab', 'linkedin']" /></a></h3>
      </div>
    </div>
  </div>
  <div id="techno" class="div-principale">
    <h2>Technologies utilisées</h2>
    <p>Le projet a été développé avec les technologie suivante :</p>
    <div class="img-grid" id="img-techno">
      <div class="img-div" >
        <img class="round-img pulse-glow" src="/Vue-logo.svg" alt="logo vue.js">
        <h3>Vue.js</h3>
      </div>
      <div class="img-div">
        <img class="round-img pulse-glow" src="/Pinia-logo.svg" alt="logo pinia">
        <h3>Pinia</h3>
      </div>
      <div class="img-div">
        <img class="round-img pulse-glow" src="/Axios-logo.svg" alt="logo axios">
        <h3>Axios</h3>
      </div>
      <div class="img-div">
        <img class="round-img pulse-glow" src="/Node-logo.svg" alt="logo node.js">
        <h3>Node.js</h3>
      </div>
      <div class="img-div">
        <img class="round-img pulse-glow" src="/Socket-logo.svg" alt="logo socket.io">
        <h3>Socket.io</h3>
      </div>
      <div class="img-div">
        <img class="round-img pulse-glow" src="/Mysql-logo.svg" alt="log mysql">
        <h3>MySql</h3>
      </div>
    </div>
  </div>

  <div id="credit" class="div-principale">
    <h2>Ressources</h2>
    <p>Les ressources utilisé pour ce projet proviennent de :</p>
    <div class="img-grid">
      <div class="img-div">
        <img class="round-img pulse-glow" src="/alien.svg" alt="emoji openmoji">
        <h3><a href="https://openmoji.org/library/emoji-1F47E/">Openmoji</a></h3>
        <p>Emoji alien et fusée</p>
      </div>

      <div class="img-div">
        <img class="round-img pulse-glow" src="/avatar1.png" alt="Avatar dicebear">
        <h3><a href="https://www.dicebear.com/">Dicebear</a></h3>
        <p>Avatar des joueurs</p>
      </div>

      <div class="img-div">
        <img id="fond" class="round-img pulse-glow" src="/fond.jpg" alt="image de fond de Manolo Gómez">
        <h3><a href="https://www.flickr.com/photos/verborrea/53134950198/">Manolo Gómez</a></h3>
        <p>Image de fond</p>
      </div>





    </div>
  </div>


</template>

<style scoped>
.div-principale {
  padding: 1rem;
  margin: 1rem;
}

.round-img {
  width: 10rem;
  height: 10rem;
  padding: 0.5rem;
  margin: 1rem;
  border-radius: 50%;
  position: relative;
  z-index: 2;
  background: rgb(0, 0, 0);
  /* fallback background */
  display: block;

}

#fond {
  object-fit: cover;
}

#img-techno{
  row-gap: 1.5rem;
}

.round-img.glow {
  box-shadow:
    0 0 20px rgba(147, 51, 234, 0.8),
    0 0 40px rgba(147, 51, 234, 0.6),
    0 0 60px rgba(147, 51, 234, 0.4),
    0 0 80px rgba(147, 51, 234, 0.2);
  border: 3px solid rgba(147, 51, 234, 0.9);
}

.round-img.pulse-glow {
  border: 3px solid #9333ea;
  animation: pulse-glow 2s ease-in-out infinite alternate;
}

.img-div {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

@keyframes pulse-glow {
  from {
    box-shadow:
      0 0 20px rgba(147, 51, 234, 0.8),
      0 0 40px rgba(147, 51, 234, 0.6),
      0 0 60px rgba(147, 51, 234, 0.4);
  }

  to {
    box-shadow:
      0 0 30px rgba(147, 51, 234, 1),
      0 0 60px rgba(147, 51, 234, 0.8),
      0 0 90px rgba(147, 51, 234, 0.6),
      0 0 120px rgba(147, 51, 234, 0.4);
  }
}

.img-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: center;
  justify-items: center;
}

a {
  text-decoration: none;
  color: white;
}
</style>
