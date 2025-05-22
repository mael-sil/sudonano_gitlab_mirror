<script setup lang="ts">
  defineSlots<{
    default: () => any
  }>()
</script>

<template>
  <div class='haut'>
    <div class="content">
      <h1 class="caption">SudoNano</h1>
      <div class="modif">
        <slot>
          <img src="/alien.png" alt="logo alien"/>
        </slot>
      </div>
    </div>
  </div>
</template>

<style scoped>
.haut {
  display: flex;
  background-image: linear-gradient(to bottom, rgba(0, 0, 0, 0) 70%, black 100%),url('/fond.jpg');
  background-size: cover;
  color: white;
  height: 10rem;
  justify-content: space-between;
  padding: 0px 2rem;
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
.modif{
  align-self: center;
}
 @media (max-width: 341px), (min-width: 341px) and (max-width:341)
  {
    .haut{
      display: flex;
      justify-content: center;
      align-items: center;
      height: 7.5rem;
    }
    .content {
      display: flex;
      align-items: center;
      justify-content: center;
      padding-left: 35px;
      height: 50%;
      width: 50%;

    }
    .caption {
      margin: 0;
    }
  }


img{
  width: 90px;
  padding-right: 1rem;
}

</style>
