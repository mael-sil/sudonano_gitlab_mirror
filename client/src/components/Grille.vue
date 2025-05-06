<script setup lang="ts">
import { ref, onMounted } from 'vue';

// Définition des types
interface SudokuResponse {
  difficulty: string;
  puzzle: string;
  solution: string;
}

const typejeu = ref<string>('solo');
const puzzleData = ref<SudokuResponse | null>(null);
const sudokuGrid = ref<number[][]>([]);
const isLoading = ref(true);
const hasError = ref(false);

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

// Charger les données du Sudoku
onMounted(() => {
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
      // Convertir la chaîne du puzzle en grille 2D
      sudokuGrid.value = stringToGrid(data.puzzle);
      isLoading.value = false;
    })
    .catch(error => {
      console.error('Erreur:', error);
      hasError.value = true;
      isLoading.value = false;
    });
});
</script>

<template>
  <div id="titre">
    <h2>Progression : 20%</h2>
    <h2 v-if="typejeu === 'multiplayer'">10 Pts</h2>
  </div>

  <!-- Affichage selon l'état de chargement -->
  <div v-if="isLoading">Chargement du puzzle...</div>
  <div v-else-if="hasError">Une erreur est survenue lors du chargement du puzzle</div>
  <div v-else-if="puzzleData">
    <!-- Affichage de la difficulté -->
    <div class="difficulty">
      Difficulté: {{ puzzleData.difficulty }}
    </div>

    <!-- Grille de Sudoku -->
    <table class="sudoku">
      <tbody>
        <tr v-for="(row, rowIndex) in sudokuGrid" :key="rowIndex">
          <td v-for="(cell, cellIndex) in row" :key="cellIndex" :class="{ 'prefilled': cell !== 0 }">
            {{ cell !== 0 ? cell : '' }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
#titre{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  color: white;
}

.difficulty {
  margin-bottom: 10px;
  font-weight: bold;
  color: white;
}

.sudoku {
  border-collapse: collapse;
  width: 35vw;
  height: 35vw;
  text-align: center;
  font-size: 20px;
  border: 4px solid purple;
  background-color: rgb(75, 73, 73);
}

.sudoku td {
  width: 40px;
  height: 40px;
  border: 1px solid white;
  color: white;
  font-weight: normal;
}

.sudoku .prefilled {
  font-weight: bold;
  color: #9670b6; /* Couleur or pour les chiffres préremplis */
}

.sudoku tr:nth-child(3n) td {
  border-bottom: 3px solid white;
}

.sudoku td:nth-child(3n) {
  border-right: 3px solid white;
}

@media (max-width: 800px) {
  .sudoku {
    width: 80vw;
    max-width: 400px;
    align-items: center;
  }

  #titre{
    justify-content: flex-start;
    gap: 16vw;
  }
}
</style>
