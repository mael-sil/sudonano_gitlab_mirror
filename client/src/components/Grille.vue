<script setup lang="ts">
import { ref, onMounted, watch, reactive } from 'vue';
import { useGameStore } from '@/stores/gameStore'

// Définition des types
interface SudokuResponse {
  difficulty: string;
  puzzle: string;
  solution: string;
}
interface Cell {
  row: number;
  col: number;
}

const gameStore = useGameStore()
const puzzleData = ref<SudokuResponse | null>(null);
const sudokuGrid = ref<number[][]>([]);
const originalGrid = ref<number[][]>([]);
const solutionGrid = ref<number[][]>([]);
const selectedCell = reactive<Cell>({ row: -1, col: -1 });
const isLoading = ref(true);
const hasError = ref(false);
const gameCompleted = ref(false);
const completedRows = ref<boolean[]>(Array(9).fill(false));
const colCompleted = ref(false);
const blockCompleted = ref(false);
const points = ref(0);

watch(() => gameStore.chiffreSelectionne, (newChiffre) => {
  if (newChiffre !== null) {
    setNumber(newChiffre);
  }
});

function displayValue(row: number, col: number): string {
  const value = sudokuGrid.value[row][col];
  return value !== 0 ? value.toString() : '';
}
function isPrefilled(row: number, col: number): boolean {
  return originalGrid.value[row][col] !== 0;
}
function isSelected(row: number, col: number): boolean {
  return selectedCell.row === row && selectedCell.col === col;
}
function selectCell(row: number, col: number): void {
  if (!isPrefilled(row, col)) {
    selectedCell.row = row;
    selectedCell.col = col;
  }
}
function sameRow(row: number, col: number) {
  if (selectedCell.row === -1) return false;
  // Même ligne ou colonne
  if (row === selectedCell.row) return true;
}
function sameCol(row: number, col: number) {
  if (selectedCell.row === -1) return false;
  // Même ligne ou colonne
  if (col === selectedCell.col) return true;
}
function sameBlock(row: number, col: number): boolean {
  if (selectedCell.row === -1) return false;

  // Même bloc 3x3
  const blockRow = Math.floor(row / 3);
  const blockCol = Math.floor(col / 3);
  const selectedBlockRow = Math.floor(selectedCell.row / 3);
  const selectedBlockCol = Math.floor(selectedCell.col / 3);

  return blockRow === selectedBlockRow && blockCol === selectedBlockCol;
}
function setNumber(num: number): void {
  const { row, col } = selectedCell;

  if (row === -1 || col === -1 || isPrefilled(row, col)) {
    return;
  }

  sudokuGrid.value[row][col] = num;
  checkRowCompletion(row);

  console.log(points.value);

  checkGameCompletion();
  if (gameStore.chiffreSelectionne === num) {
    gameStore.setChiffreSelectionne(null);
  }
}
function canSetNumber(num: number): boolean {
  const { row, col } = selectedCell;
  return row !== -1 && col !== -1 && !isPrefilled(row, col);
}
function checkRowCompletion(row: number): void {
  // Vérifie si la ligne n'a pas déjà été comptée
  if (completedRows.value[row]) {
    return; // Si la ligne a déjà été comptée, on sort de la fonction
  }

  let isRowComplete = true;

  // Vérifier chaque cellule de la ligne
  for (let col = 0; col < 9; col++) {
    // Si une cellule est vide ou incorrecte, la ligne n'est pas complète
    if (sudokuGrid.value[row][col] === 0 || sudokuGrid.value[row][col] !== solutionGrid.value[row][col]) {
      isRowComplete = false;
      break;
    }
  }

  // Si la ligne est complète et n'a pas déjà été comptée
  if (isRowComplete) {
    points.value++; // Ajouter un point
    completedRows.value[row] = true; // Marquer la ligne comme comptée
    console.log(`Ligne ${row} complétée! Points: ${points.value}`);
  }
}
function checkGameCompletion(): void {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      // Si une cellule est vide ou incorrecte, le jeu n'est pas terminé
      if (sudokuGrid.value[row][col] === 0 || sudokuGrid.value[row][col] !== solutionGrid.value[row][col]) {
        gameCompleted.value = false;
        return;
      }
    }
  }
  gameCompleted.value = true;
}


// Fonction pour convertir la chaîne du puzzle en tableau 2D
function stringToGrid(puzzleString: string): number[][] {
  const grid: number[][] = [];

  for (let i = 0; i < 9; i++) {
    const row: number[] = [];
    for (let j = 0; j < 9; j++) {
      // Convertir le caractère en nombre
      const value = parseInt(puzzleString[i * 9 + j]);
      row.push(value);
    }
    grid.push(row);
  }

  return grid;
}
function newGame(): void {
  fetchSudokuData();
}
function fetchSudokuData(): void {
  isLoading.value = true;
  hasError.value = false;

  fetch('https://localhost:3000/api/sudoku')
    .then(response => {
      if (!response.ok) {
        throw new Error('Erreur réseau ou serveur');
      }
      return response.json();
    })
    .then((data: SudokuResponse) => {
      console.log(data);
      puzzleData.value = data;

      // Convertir les chaînes en grilles 2D
      sudokuGrid.value = stringToGrid(data.puzzle);
      originalGrid.value = stringToGrid(data.puzzle);
      solutionGrid.value = stringToGrid(data.solution);

      // Réinitialiser les états
      selectedCell.row = -1;
      selectedCell.col = -1;
      gameCompleted.value = false;
      points.value = 0;
      isLoading.value = false;
    })
    .catch(error => {
      console.error('Erreur:', error);
      hasError.value = true;
      isLoading.value = false;
    });
}
onMounted(() => {
  fetchSudokuData();
});
</script>

<template>

  <!-- Affichage selon l'état de chargement -->
  <div v-if="isLoading">Chargement du puzzle...</div>
  <div v-else-if="hasError">Une erreur est survenue lors du chargement du puzzle</div>
  <div v-else-if="puzzleData">
    <div id="titre">
    <h2>Progression : 20%</h2>
    <h2 v-if="gameStore.typeJeu === 'multi'">10 Pts</h2>
  </div>

    <div class="difficulty">
      Difficulté: {{ puzzleData.difficulty }}
    </div>


    <div class="sudoku-container">
      <div class="sudoku-grid">
        <div
          v-for="(row,rowIndex) in sudokuGrid"
          :key="rowIndex"
          class="sudoku-row"
          >
          <div
            v-for="(cell,cellIndex) in row"
            key="cellIndex"
            class="sudoku-cell"
            :class="{'prefilled': isPrefilled(rowIndex,cellIndex),
                      'selected' : isSelected(rowIndex,cellIndex),
            }"
            @click="selectCell(rowIndex, cellIndex)"
            >
            {{ displayValue(rowIndex, cellIndex) }}
          </div>
        </div>
      </div>

      <div class="game-controls">
        <button @click="newGame" class="new-game-btn">Nouveau jeu</button>
        <button @click="setNumber(0)" class="erase-btn">Effacer</button>
      </div>

        <div v-if="gameCompleted" class="game-completed">
        Félicitations ! Vous avez résolu le puzzle avec {{ points }} point(s).
      </div>
  </div>
  </div>
</template>

<style scoped>
#titre{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  color: white;
  margin-left: 20px;
}

.difficulty {
  margin-bottom: 10px;
  font-weight: bold;
  color: white;
  margin-left: 30px;
}

.sudoku-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 20px auto;
  max-width: 600px;
  margin-left: 15px;
}

.sudoku-grid {
  display: flex;
  flex-direction: column;
  border: 2px solid #333;
  width: fit-content;
}

.sudoku-row {
  display: flex;
}

.sudoku-row:nth-child(3n) {
  border-bottom: 2px solid #000000;
}

.sudoku-row:last-child {
  border-bottom: none;
}

.sudoku-cell {
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid #ccc;
  font-size: 18px;
  background-color: rgb(88, 82, 90);
  color: purple;
  transition: all 0.3s ease;
  cursor: pointer;
}

.sudoku-cell:nth-child(3n) {
  border-right: 2px solid #000000;
}

.sudoku-cell:last-child {
  border-right: none;
}

.prefilled {
  font-weight: bold;
  background-color: rgb(46, 44, 46);
  color: purple;
  cursor: default;
}

.selected {
  background-color: #ac74b8;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
  z-index: 2;
  color: #333;
}

.game-controls {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 15px;
}

.game-controls button {
  padding: 8px 15px;
  border: 1px solid #2b113b;
  background-color: #621769;
  cursor: pointer;
  border-radius: 4px;
}

.new-game-btn {
  background-color: #4caf50;
  color: whitesmoke;
  border-color: #388e3c;
}


.erase-btn {
  background-color: #f44336;
  color: white;
  border-color: #d32f2f;
}

.game-completed {
  margin-top: 20px;
  padding: 10px;
  text-align: center;
  background-color: #6e2e74;
  color: white;
  border: 1px solid #3c2a41;
  border-radius: 4px;
}

@media (max-width: 800px) {
  .sudoku-container {
    width: 80vw;
    max-width: 400px;
  }

  #titre{
    justify-content: flex-start;
    gap: 16vw;
  }
}
</style>
