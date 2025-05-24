<script setup lang="ts">
import HautPage from '@/components/HautPage.vue';
import About from '@/components/About.vue'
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
    <About/>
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
