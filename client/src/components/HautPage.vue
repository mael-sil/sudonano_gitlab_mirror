<script setup lang="ts">
  defineSlots<{
    default: () => any
  }>()
</script>

<template>
  <div class='pied'>
    <div class="content">
      <h1 class="caption">SudoNano</h1>
      <div class="bouton">
        <slot>
          <img src='/Items.png'>
        </slot>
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
  height: 10rem;
  justify-content: space-between;
  padding-left: 80px;
}

.content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  width: 100%;
}

.caption {
  margin-top: 20px;

}
.bouton {
  display: flex;
  align-items: center;
}

</style>
