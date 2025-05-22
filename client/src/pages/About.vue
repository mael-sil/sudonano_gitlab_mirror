<script setup lang="ts">
import HautPage from '@/components/HautPage.vue';
import PiedPage from '@/components/PiedPage.vue';
import { onMounted } from 'vue';

onMounted(() => {
  window.scrollTo(0, 0)
})

</script>

<template>
  <header>
    <HautPage>
      <RouterLink to="/"><button>Retour Home</button></RouterLink>
    </HautPage>
  </header>
  <main>
    <div id="credit">
      Les ressources utilisé pour ce projet sont:
      <ul>
        <li><a href="https://openmoji.org/library/emoji-1F47E/">Logo d'alien: Openmoji</a></li>
        <li><a href="https://www.dicebear.com/">Avatar des joueurs: Dicebear</a></li>
        <li><a href="https://www.flickr.com/photos/verborrea/53134950198/">Image de fond: Manolo Gómez (modifié)</a></li>
      </ul>

    </div>
  </main>
</template>

<style scoped>

main{
  padding: 1rem 5rem;
}

*{
  color: white;
}

</style>
