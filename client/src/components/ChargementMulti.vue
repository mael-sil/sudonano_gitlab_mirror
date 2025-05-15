<script setup lang="ts">

</script>
<template>
  <div class="wait">
    <p>Veuillez patienter...</p>
    <div class="spinner">
      <div class="line"></div>
      <div class="line"></div>
      <div class="line"></div>
      <div class="line"></div>
      <div class="line"></div>
      <div class="line"></div>
      <div class="line"></div>
      <div class="line"></div>
    </div>
  </div>
</template>

<style scoped>
.wait {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  color: white;
  font-size: 1.5rem;
}

.spinner {
  position: relative;
  width: 80px;
  height: 80px;
}

.line {
  position: absolute;
  width: 4px;
  height: 20px;
  background: #974575;
  border-radius: 2px;
  left: 50%;
  transform-origin: 0px 35px;
  animation: spin 1.2s ease-in-out infinite;
}

.line:nth-child(1) {
  transform: rotate(0deg);
  animation-delay: -1.05s;
}

.line:nth-child(2) {
  transform: rotate(45deg);
  animation-delay: -0.9s;
}

.line:nth-child(3) {
  transform: rotate(90deg);
  animation-delay: -0.75s;
}

.line:nth-child(4) {
  transform: rotate(135deg);
  animation-delay: -0.6s;
}

.line:nth-child(5) {
  transform: rotate(180deg);
  animation-delay: -0.45s;
}

.line:nth-child(6) {
  transform: rotate(225deg);
  animation-delay: -0.3s;
}

.line:nth-child(7) {
  transform: rotate(270deg);
  animation-delay: -0.15s;
}

.line:nth-child(8) {
  transform: rotate(315deg);
  animation-delay: 0s;
}

@keyframes spin {
  0% {
    opacity: 1;
  }
  100% {
    opacity: 0.15;
  }
}
</style>
