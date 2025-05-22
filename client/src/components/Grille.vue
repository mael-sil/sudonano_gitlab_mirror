<script setup lang="ts">
import { onMounted, watch, onBeforeUnmount, ref } from 'vue';
import { useGameStore } from '@/stores/gameStore';
import { useRouter } from 'vue-router';
import { useSalonStore } from '@/stores/salonStore';
import { winGame } from '@/services/socket';
import { useScoreService } from '@/services/score';
import { storeToRefs } from 'pinia';

import AlienCoinIcon from './SuDoCoin.vue';

const router = useRouter();

const gameStore = useGameStore();
const salonStore = useSalonStore();

const messageFinVisible = ref(false);

const messageFin = ref('Félicitations ! Vous avez résolu le puzzle.')


watch(() => gameStore.isGameCompleted, (isGameCompleted) => {
  if (isGameCompleted === true && gameStore.typeJeu=== "solo")
  {

    const pseudo = localStorage.getItem('username')
    const scoreService = useScoreService()

    const addSoloWin = async () => {
      const success = await scoreService.postSoloWin(pseudo ?? '')
      if (success) {
        console.log('Score envoyé !')
      } else {
        console.log("Échec de l'envoi.")
      }
    }

    addSoloWin()

    messageFinVisible.value = true

    setTimeout(()=>{
      messageFinVisible.value = false
    },3000)
  }else if(isGameCompleted === true && gameStore.typeJeu=== "multi" )
  {
    messageFinVisible.value = true
    if(gameStore.gameProgressPercentage===100){
      messageFin.value='Félicitations ! Vous avez résolu le puzzle.'
      winGame()
    }else{
      const winner_username = localStorage.getItem('winner_username')
      messageFin.value='Dommage ! Vous n\'avez pas été assez rapide. '+winner_username+' à gagné'
    }


    setTimeout(()=>{
      gameStore.reset();
      salonStore.gameLaunchState=false
      messageFinVisible.value = false
      console.log("test fin de partie multi")
      router.push("/dashboard")
    },3000)
  }
});

function messageFinPerdu(){
  console.log('perdu')
}


watch(() => gameStore.chiffreSelectionne, (newChiffre) => {
  if (newChiffre !== null && gameStore.selectedCell) {
    gameStore.enterNumberInSelectedCell(newChiffre);
  }
});

function handleCellClick(row: number, col: number): void {
  gameStore.selectGridCell(row, col);
}

function handleKeyDown(event: KeyboardEvent) {
  const key = event.key
  if (/^[1-9]$/.test(key)) {
    gameStore.enterNumberInSelectedCell(parseInt(key))
  }


  if (key === 'Delete') {
    gameStore.enterNumberInSelectedCell(0)
  }
}
onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyDown)
})

const scoreService=useScoreService();
const pseudo = localStorage.getItem("username");

const addSoloGame = async () => {
  const success = await scoreService.postSoloGame(pseudo ?? '')
  if (success) {
    console.log('Score envoyé !')
  } else {
    console.log('Échec de l\'envoi.')
  }
}


function handleNewGame(): void {
  addSoloGame();
  gameStore.startNewGame();
}

onMounted(() => {
  if (!gameStore.currentBoard || gameStore.currentBoard.length === 0) {
    gameStore.fetchAndInitializePuzzle();
  }
});

let currentProgress = 0;
    const progressBar = document.querySelector('.progress-bar');
    const emoji = document.getElementById('moving-emoji');
    const percentageText = document.getElementById('percentage');
    const progressInput = document.getElementById('progress-input');


</script>

<template>

  <div v-if="gameStore.isLoading">Chargement du puzzle...</div>
  <div v-else-if="gameStore.hasError">Une erreur est survenue lors du chargement du puzzle</div>
  <div id="game-container">
    <div id="titre">


       <div class="progress-container" :class="{solo: gameStore.typeJeu === 'solo'}">
      <div class="progress-bar" :style="{ width: gameStore.gameProgressPercentage + '%' }"></div>
      <img height="35rem" width="35rem" src="/rocket.svg" class="emoji" :style="{ left: gameStore.gameProgressPercentage-0.6 + '%' }">
      </div>



      <h2 v-if="gameStore.typeJeu === 'multi'">{{ gameStore.points }}
         <span class="coin-perspective-wrapper">
          <AlienCoinIcon :width="40" :height="40" />
        </span>
        </h2>
    </div>

    <div class="difficulty">
      Difficulté: {{ gameStore.difficulty }}
    </div>

    <p v-if="gameStore.wrongInput && gameStore.isGameLocked" class="penalty-message">
        Mauvais choix !
    </p>
     <p v-else-if="gameStore.isGameLocked" class="penalty-message">
        Tu as été bloqué HAHAHA
    </p>
     <p v-else-if="gameStore.isBlur" class="penalty-message">
        Tu as été brouillé
    </p>
    <p v-else-if="gameStore.isDeleted" class="penalty-message">
        Une de tes cases a été effacée
    </p>
    <p v-else-if="gameStore.notEnoughPoints" class="penalty-message">
        T'as pas assez de SudoCoin le s
    </p>

    <div class="sudoku-container">
      <div class="sudoku-grid">
        <div
          v-for="(rowArray, rowIndex) in gameStore.currentBoard"
          :key="`row-${rowIndex}`"
          class="sudoku-row"
        >
          <div
            v-for="(cellValue, colIndex) in rowArray"
            :key="`cell-${rowIndex}-${colIndex}`"
            class="sudoku-cell"
            :class="{
              'prefilled': gameStore.isCellPrefilled(rowIndex, colIndex),
              'selected': gameStore.selectedCell?.row === rowIndex && gameStore.selectedCell?.col === colIndex,
              'locked': gameStore.isGameLocked,
              'blurred': gameStore.isCellInBlurredBlock(rowIndex, colIndex),
            }"
            @click="handleCellClick(rowIndex, colIndex)"
          >
            {{ gameStore.getCellDisplayValue(rowIndex, colIndex) }}
          </div>
        </div>
      </div>

      <div v-if="gameStore.typeJeu === 'solo' "class="game-controls">
        <button @click="handleNewGame" class="new-game-btn" :disabled="gameStore.isGameLocked">Nouveau jeu</button>
      </div>

      <div v-show="messageFinVisible" class="game-completed">
        {{messageFin}}
      </div>
    </div>
  </div>
</template>

<style scoped>


#titre {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  color: white;
  margin-left: 20px;
  margin-right: 20px;
  align-items: stretch;

}

.progress-container {
  position: relative;
  height: 15px;
  background-color: #e0e0e0;
  border-radius: 5px;
  margin: 30px 0;
  width: 70%;
  max-width: 250vw;
}
.solo {
  margin-left: 2.3vw;
  width: 80%;
}

.progress-bar {
  height: 100%;
  background-color: purple; /* Couleur de votre choix */
  border-radius: 5px;
  transition: width 0.5s ease-in-out;
}

.emoji {
  position: absolute;
  top: 50%;
  transform: translateY(-50%) translateX(-50%);
  font-size: 24px;
  transition: left 0.5s ease-in-out;
}



.coin-perspective-wrapper {
  display: inline-block;
  vertical-align: middle;
  perspective: 500px;
  margin-left: 5px;
}
.difficulty {
  margin-bottom: 10px;
  font-weight: bold;
  color: white;
  text-align: center;
}

.penalty-message {
  color: red;
  font-weight: bold;
  font-size: 2rem;
  text-align: center;
  margin-bottom: 10px;
  transform: translate(-50%, -50%);
  z-index: 9999;
  top: 50%;
  left: 50%;
  position: fixed;
}



.sudoku-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 20px auto;
  max-width: 600px;
}

.sudoku-grid {
  display: flex;
  flex-direction: column;
  width: fit-content;
}

.sudoku-row {
  display: flex;
}

.sudoku-row:nth-child(3n) {
  border-bottom: 5px solid #000000;
}

.sudoku-row:last-child {
  border-bottom: none;
}

.sudoku-cell:nth-child(3n){
  margin-right: 0.5rem;
}

.sudoku-cell {
  width: clamp(30px, 8vw, 40px);
  height: clamp(30px, 8vw, 40px);
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid #ccc;
  font-size: 18px;
  background-color: black;
  color: fuchsia;
  transition: background-color 0.3s ease, color 0.3s ease;
  cursor: pointer;
}




.prefilled {
  font-weight: bold;
  background-color: rgb(46, 44, 46) !important;
  color: white;
  cursor: default !important;
}

.selected {
  background-color: #974575;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
  z-index: 2;
  color: #f0edf1;
}

.sudoku-cell.locked {
    background-color: #78737a;
    cursor: not-allowed;
    color: #b0a8b3;
}
.sudoku-cell.blurred {
  filter: blur(4px);
  pointer-events: none; /* Empêche l'interaction pendant le flou */
  color: transparent; /* Cache le numéro pendant le flou */
  text-shadow: 0 0 8px rgba(0,0,0,0.5); /* Optionnel: pour un effet de texte flou */
}
.sudoku-cell.locked.prefilled { /* S'assurer que les prefilled restent distincts même lockés */
    background-color: rgb(66, 64, 66) !important;
    color: #974575;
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
  background-color: #974575;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.2s ease;
}
.game-controls button:hover:not(:disabled) {
  background-color: #7d2f85;
}
.game-controls button:disabled {
  background-color: #cccccc;
  color: #666666;
  cursor: not-allowed;
  border-color: #999999;
}

.new-game-btn {
  background-color: #4caf50;
  border-color: #388e3c;
}
.new-game-btn:hover:not(:disabled) {
  background-color: #5cb85c;
}

.erase-btn:hover:not(:disabled) {
  background-color: #e5534b;
}

.game-completed {
  margin-top: 20px;
  padding: 10px;
  text-align: center;
  font-size: 2rem;
  background-color: #6e2e74;
  color: white;
  border: 1px solid #3c2a41;
  border-radius: 4px;
  transform: translate(-50%, -50%);
  z-index: 9999;
  top: 50%;
  left: 50%;
  position: fixed;
}

@media (max-width: 800px) {
  .sudoku-container {
    width: 80vw;
    max-width: 400px;

  }


  #titre{
    justify-content: space-around;
    gap: 10px;
    font-size: 0.9em; /* Taille de police légèrement réduite si nécessaire */
  }
}
</style>
