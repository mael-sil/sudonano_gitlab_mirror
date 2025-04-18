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
  background-image: linear-gradient(to top, rgba(0, 0, 0, 0) 70%, black 100%),url('/fond.jpg');
  background-size: cover;
  color: white;
  height: 20rem;
  justify-content: space-between;
  padding: 0rem 2rem;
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
@media (max-width: 341px), (min-width: 341px) and (max-width:341) {
    .pied {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 7.5rem;
      padding-left: 0;
    }
    .content {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      height: auto;
      width: auto;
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
