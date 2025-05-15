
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
    <p class="timer-info">Petit malin (ツ)</p>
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
  border: 2px solid #4d2574;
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
  background-color: #271727;
  color: #7a448f;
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
  color: rgb(101, 67, 156);
}
.timer-info {
    font-size: 0.8em;
    color: #a54555;
}
</style>

