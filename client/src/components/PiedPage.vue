<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class='pied'>
    <div class="content" :class="{hidden: route.path === '/game'}">
      <div class="element">
        <a href="https://forge.univ-lyon1.fr/sudonano/sudonano">
          <img src='/gitlab-logo-400.svg' alt="Gitlab">

        </a>
      </div>
      <div id="droit-image" class="element">
        <font-awesome-icon :icon="['fab', 'creative-commons']" />
        <font-awesome-icon :icon="['fab', 'creative-commons-by']" />
        <a href="https://www.flickr.com/photos/verborrea/53134950198/">Image de fond de Manolo Gómez (modifié)</a>
      </div>
      <div id="about" class="element">
        <RouterLink to="about">About</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>

hidden{
  visibility: hidden;
}


svg{
  padding-right: 0.2rem;
}
.pied {
  display: flex;
  background-image: linear-gradient(to top, rgba(0, 0, 0, 0) 70%, black 100%),url('/fond.jpg');
  background-size: cover;
  color: white;
  height: 20rem;
  justify-content: space-between;
  padding: 0rem 2rem;
}

a{
  color: white;
  text-decoration: none;
}

#droit-image, #droit-image a{
  opacity: 90%;

}

#about{
  font-size: 1.2rem;
  padding: 0rem 1rem;
}

.icons {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  height: 100%;
  width: 100%;
}

.caption {
  margin-top: 40px;
  align-self: flex-start;
}

.content {
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  height: 100%;
  width: 100%;
}

.element{
  height: 50px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}
img  {
  width: 120px;

}

@media (max-width: 600px){
  img  {
  width: 90px;
  }

  .pied{
    padding: 0;
  }

  #droit-image a{
    font-size: 0.6rem;
  }
}

@media (max-width: 341px), (min-width: 341px) and (max-width:341) {
    .pied {
      display: flex;
      align-items: center;
      justify-content: center;
      background-size: cover;
    }
    .content {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }
    .caption {
      margin: 0;
      text-align: center;
    }
    .icons {
      display: flex;
      flex-direction: row;
      margin-bottom: 0;
      gap: 10px;
      height: auto;
      width: auto;
    }
}
</style>
