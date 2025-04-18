<script setup lang="ts">

</script>

<template>
  <div class='pied'>
    <div class="content">
      <h1 class="caption">SudoNano</h1>
      <div class="icons">
        <img src='/fbicon.svg' alt="Facebook">
        <img src='/igicon.svg' alt="Instagram">
      </div>
    </div>
  </div>
</template>

<style scoped>
.pied {
  display: flex;
  background-image: url('/fond.jpg');
  background-size: cover;
  color: white;
  height: 20rem;
  justify-content: space-between;
  padding-left: 80px;
}

.content {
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

.icons {
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  margin-bottom: 30px;
  gap: 10px;
  height: 100%;
  width: 100%;
}

img {
  filter: invert(1);
  width: 30px;
  height: 30px;
}
</style>
