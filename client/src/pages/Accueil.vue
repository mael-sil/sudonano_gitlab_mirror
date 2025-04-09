<script setup lang="ts">
import HelloWorld from '../components/HelloWorld.vue'
import PiedPage from '../components/PiedPage.vue'
import HautPage from '../components/HautPage.vue'

</script>

<template>
  <div class="accueil">
    <header><HautPage/></header>
    <footer><PiedPage/></footer>
  </div>

</template>

<style scoped>
.accueil {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
