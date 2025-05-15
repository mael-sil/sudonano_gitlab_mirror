
<template>
  <div class="opponent-grid-view-container">
    <h3>Grille de {{ username }}</h3>
    <div class="opponent-sudoku-grid">
      <div v-for="(row, rowIndex) in grid" :key="`row-${rowIndex}`" class="grid-row">
        <div
          v-for="(cell, colIndex) in row"
          :key="`cell-${rowIndex}-${colIndex}`"
          class="grid-cell"
          :class="{
            'thick-border-right': (colIndex + 1) % 3 === 0 && colIndex !== 8,
            'thick-border-bottom': (rowIndex + 1) % 3 === 0 && rowIndex !== 8,
          }"
        >
          {{ cell === 0 ? '' : cell }}
        </div>
      </div>
    </div>
    <div class="timer-info">
        <p >Ce texte est-il rose ou rouge ?</p>
        <p > ¯\_(ツ)_/¯</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { BLANK_CHAR } from '@/engine/gameEngine';

defineProps<{
  grid: number[][];
  username: string;
}>();


</script>

<style scoped>
.opponent-grid-view-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
}

.opponent-sudoku-grid {
  display: grid;
  grid-template-columns: repeat(9, minmax(20px, 35px));
  grid-template-rows: repeat(9, minmax(20px, 35px));
  border: 2px solid #262329;
  margin-bottom: 10px;
}

.grid-row {
  display: contents;
}

.grid-cell {
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid #19141a;
  font-size: 1em;
  background-color: #252425;
  color: whitesmoke;
}

.grid-cell.thick-border-right {
  border-right: 2px solid #010002;
}

.grid-cell.thick-border-bottom {
  border-bottom: 2px solid #0d0614;
}

h3 {
  margin-top: 0;
  margin-bottom: 10px;
  color: rgb(120, 52, 175);
}

.timer-info {
  display: flex;
  flex-direction: column;

  align-items: center;
  font-size: 0.8em;
  color: red;
  transition: all 0.8s ease;
}
.timer-info p {
  margin: 0;
  padding: 2px 0;
}
.timer-info:hover{
  cursor: pointer;
  color: rgb(240, 4, 200);
  transform: scale(1.05);
}
</style>

