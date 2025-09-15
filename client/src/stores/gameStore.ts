import { defineStore } from 'pinia';
import { API_CONFIG } from '@/config/api';
import {
  stringToGrid,
  isMoveCorrect,
  isRowCompleteAndCorrect,
  isColumnCompleteAndCorrect,
  isBlockCompleteAndCorrect,
  isPuzzleSolved,
  updateGridWithValue,
  BLANK_CHAR,
  type Cell,
  type BlockCoordinates,
} from '@/engine/gameEngine';
import { updateScore } from '@/services/socket';



const PENALTY_DELAY = 2000; // Temps de pénalité en ms
const ATTACK_DELAY = 5000;

// Interface pour la réponse de l'API
export interface SudokuResponse {
  difficulty: string;
  puzzle: string;
  solution: string;
}


export const useGameStore = defineStore('game', {
  // STATE
  state: () => ({
    difficulty: 'chargement...',
    rawPuzzle: '',
    rawSolution: '',
    currentBoard: [] as number[][],
    initialPuzzle: [] as number[][],
    solution: [] as number[][],
    selectedCell: null as Cell | null,
    chiffreSelectionne: null as number | null,
    isLoading: true,
    hasError: false,
    isGameCompleted: false,
    isGameLocked: false,
    isDeleted: false,
    isBlur: false,
    blurredBlockInfo: null as BlockCoordinates | null,
    points: 0,
    notEnoughPoints: false,
    wrongInput: false,
    completedRows: Array(9).fill(false) as boolean[],
    completedCols: Array(9).fill(false) as boolean[],
    completedBlocks: Array(9).fill(false) as boolean[],
    typeJeu: 'solo' as 'solo' | 'multi',

    opponentGridForVision: null as number[][] | null,
    opponentUsernameForVision: null as string | null,
    showVisionOverlay: false,
    visionBonusActive: false,
  }),

  persist: true,

  // GETTERS
  getters: {
    isCellPrefilled: (state) => (row: number, col: number): boolean => {
      return state.initialPuzzle.length > 0 && state.initialPuzzle[row]?.[col] !== BLANK_CHAR;
    },
    getCellDisplayValue: (state) => (row: number, col: number): string => {
      if (!state.currentBoard || state.currentBoard.length === 0 || !state.currentBoard[row]) return '';
      const value = state.currentBoard[row][col];
      return value === BLANK_CHAR ? '' : value.toString();
    },
    canEnterNumberInSelectedCell: (state): boolean => {
      if (!state.selectedCell || state.isGameLocked || state.isGameCompleted) return false;
      return !(state.initialPuzzle.length > 0 &&
        state.initialPuzzle[state.selectedCell.row]?.[state.selectedCell.col] !== BLANK_CHAR);
    },
    gameProgressPercentage: (state): number => {
      if (state.initialPuzzle.length === 0 || state.currentBoard.length === 0) return 0;
      let filledByUserCorrectly = 0;
      let totalToFill = 0;
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (state.initialPuzzle[r][c] === BLANK_CHAR) {
            totalToFill++;
            if (state.currentBoard[r][c] !== BLANK_CHAR && state.currentBoard[r][c] === state.solution[r][c]) {
              filledByUserCorrectly++;
            }
          }
        }
      }
      return totalToFill > 0 ? Math.round((filledByUserCorrectly / totalToFill) * 100) : 0;
    }
  },

  // ACTIONS
  actions: {

      initializeMultiplayerPuzzle(data: SudokuResponse) {
      console.log("GameStore: Initializing multiplayer puzzle with data:", data);
      this.isLoading = true;
      this.hasError = false;
      this.typeJeu = 'multi';

      this.difficulty = data.difficulty;
      this.rawPuzzle = data.puzzle;
      this.rawSolution = data.solution;

      try {
        this.initialPuzzle = stringToGrid(data.puzzle);
        this.currentBoard = stringToGrid(data.puzzle);
        this.solution = stringToGrid(data.solution);
        this.resetGameMetrics();
      } catch (e) {
        console.error("Erreur:", e);
        this.hasError = true;
      } finally {
        this.isLoading = false;
      }
    },

    async fetchAndInitializePuzzle(difficulty?: string) {
      this.isLoading = true;
      this.hasError = false;
      if (this.typeJeu === 'solo'){
      try {

        const apiUrl = `${API_CONFIG.BASE_URL}/api/sudoku`;
        const response = await fetch(apiUrl, { method: 'GET' });
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }
        const data: SudokuResponse = await response.json();
        console.log(data);
        this.difficulty = data.difficulty;
        this.rawPuzzle = data.puzzle;
        this.rawSolution = data.solution;

        this.initialPuzzle = stringToGrid(data.puzzle);
        this.currentBoard = stringToGrid(data.puzzle);
        this.solution = stringToGrid(data.solution);

        this.resetGameMetrics();
      } catch (error) {
        console.error('Erreur lors de la récupération du puzzle:', error);
        this.hasError = true;
      } finally {
        this.isLoading = false;
      }
    }

  }
    ,

    resetGameMetrics() {
      this.selectedCell = null;
      this.isGameCompleted = false;
      this.isGameLocked = false;
      this.isBlur= false
      this.isDeleted= false
      this.points = 0;
      this.completedRows.fill(false);
      this.completedCols.fill(false);
      this.completedBlocks.fill(false);
      this.blurredBlockInfo = null;
      this.notEnoughPoints = false,
      this.wrongInput = false
    },


    reset(){
      this.difficulty= 'chargement...'
      this.rawPuzzle= ''
      this.rawSolution= ''
      this.currentBoard= []
      this.initialPuzzle= []
      this.solution= []
      this.selectedCell= null
      this.chiffreSelectionne= null
      this.isLoading= true
      this.hasError= false
      this.isGameCompleted= false
      this.isGameLocked= false
      this.isBlur= false
      this.isDeleted= false
      this.isGameLocked= false
      this.blurredBlockInfo= null
      this.points= 0
      this.notEnoughPoints= false
      this.wrongInput= false
      this.completedRows= Array(9).fill(false)
      this.completedCols= Array(9).fill(false)
      this.completedBlocks= Array(9).fill(false)
      this.typeJeu= 'solo'

      this.opponentGridForVision = null;
      this.opponentUsernameForVision = null;
      this.showVisionOverlay = false;
      this.visionBonusActive = false;
    },

    startNewGame(difficulty?: string) {
      this.fetchAndInitializePuzzle(difficulty || this.difficulty);
    },

    selectGridCell(row: number, col: number) {
      if (!this.isGameLocked && !this.isGameCompleted) {
        if (this.isCellPrefilled(row, col)) {
          this.selectedCell = null;
        } else {
          this.selectedCell = { row, col };
        }
      }
    },

    enterNumberInSelectedCell(num: number) {
      if (!this.canEnterNumberInSelectedCell || !this.selectedCell) {
        this.setChiffreSelectionne(null);
        return;
      }

      const { row, col } = this.selectedCell;
      const correctMove = isMoveCorrect(this.solution, row, col, num);

      if (correctMove || num === BLANK_CHAR) {
        this.currentBoard = updateGridWithValue(this.currentBoard, row, col, num);

        this._updateAllCompletionsAndGameStatus(row, col, num !== BLANK_CHAR);
      } else {
        const tempBoard = updateGridWithValue(this.currentBoard, row, col, num);
        this.currentBoard = tempBoard;
        this.isGameLocked = true;
        this.wrongInput = true;
        setTimeout(() => {
          this.currentBoard = updateGridWithValue(this.currentBoard, row, col, BLANK_CHAR);
          this.isGameLocked = false;
          this.wrongInput = false;
        }, PENALTY_DELAY);
      }
      if(this.typeJeu==="multi")
      {
        updateScore(this.gameProgressPercentage)
      }
      this.setChiffreSelectionne(null);
    },

    // Méthode interne pour gérer la mise à jour des complétions et des points
    _updateAllCompletionsAndGameStatus(row: number, col: number, numberWasAdded: boolean) {
      const blockRow = Math.floor(row / 3);
      const blockCol = Math.floor(col / 3);
      const blockIndex = blockRow * 3 + blockCol;

      // Vérifier Ligne
      const isRowNowCorrectAndComplete = isRowCompleteAndCorrect(this.currentBoard, this.solution, row);
      if (this.completedRows[row] && !isRowNowCorrectAndComplete) { // Était complète, ne l'est plus
        this.completedRows[row] = false;
        this.updatePoints(-1);
      } else if (!this.completedRows[row] && isRowNowCorrectAndComplete) { // N'était pas complète, l'est devenue
        this.completedRows[row] = true;
        this.updatePoints(1);
      }

      // Vérifier Colonne
      const isColNowCorrectAndComplete = isColumnCompleteAndCorrect(this.currentBoard, this.solution, col);
      if (this.completedCols[col] && !isColNowCorrectAndComplete) {
        this.completedCols[col] = false;
        this.updatePoints(-1);
      } else if (!this.completedCols[col] && isColNowCorrectAndComplete) {
        this.completedCols[col] = true;
        this.updatePoints(1);
      }

      // Vérifier Bloc
      const isBlockNowCorrectAndComplete = isBlockCompleteAndCorrect(this.currentBoard, this.solution, blockRow, blockCol);
      if (this.completedBlocks[blockIndex] && !isBlockNowCorrectAndComplete) {
        this.completedBlocks[blockIndex] = false;
        this.updatePoints(-2);
      } else if (!this.completedBlocks[blockIndex] && isBlockNowCorrectAndComplete) {
        this.completedBlocks[blockIndex] = true;
        this.updatePoints(2);
      }

      // Si un chiffre a été effacé, le jeu ne peut plus être complété (s'il l'était)
      if (!numberWasAdded) {
          this.isGameCompleted = false;
      } else { // Un chiffre a été ajouté, vérifier si le puzzle est résolu
          this.isGameCompleted = isPuzzleSolved(this.currentBoard, this.solution);
          if (this.isGameCompleted) {
            this.selectedCell = null;
            console.log("Jeu terminé ! Points finaux :", this.points);
          }
      }
    },

    isCellInBlurredBlock(rowIndex: number, colIndex: number): boolean {
      if (!this.blurredBlockInfo) {
        return false;
      }
      const cellBlockRow = Math.floor(rowIndex / 3);
      const cellBlockCol = Math.floor(colIndex / 3);
      return (
        cellBlockRow === this.blurredBlockInfo.blockRow &&
        cellBlockCol === this.blurredBlockInfo.blockCol
      );
    },

    setBlurredBlock(blockRow: number, blockCol: number) {
      this.blurredBlockInfo = { blockRow, blockCol };
      setTimeout(() => {
        this.clearBlurredBlock();
      }, ATTACK_DELAY);
    },

    clearBlurredBlock() {
      this.blurredBlockInfo = null;
    },

    getRandomIntInclusive(min: number, max: number) {
      const minCeiled = Math.ceil(min);
      const maxFloored = Math.floor(max);
      return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
    },

    //brouillage
    triggerBlur() {
      if (this.isGameCompleted || !this.currentBoard.length) return;

      const blockRow = this.getRandomIntInclusive(0, 2);
      const blockCol = this.getRandomIntInclusive(0, 2);

      if (!isBlockCompleteAndCorrect(this.currentBoard, this.solution, blockRow, blockCol)) {
        this.setBlurredBlock(blockRow, blockCol);
        this.isBlur = true;
        setTimeout(() => {
          this.isBlur = false;},
          5000
       );
      }
    },


    //supprime un chiffre au hasard
    triggerDeleteRandomUserNumber() {
      if (this.isGameCompleted || !this.currentBoard.length) return;

      console.log(`Suppression d'un chiffre à cause de l'attaque.`);
      const userFilledCells: Cell[] = [];
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (this.currentBoard[r]?.[c] !== undefined &&
              this.currentBoard[r][c] !== BLANK_CHAR &&
              this.initialPuzzle[r]?.[c] === BLANK_CHAR) {
            userFilledCells.push({ row: r, col: c });
          }
        }
      }

      if (userFilledCells.length === 0) {
        return;
      }

      const randomIndex = this.getRandomIntInclusive(0, userFilledCells.length - 1);
      const cellToDelete = userFilledCells[randomIndex];
      const { row, col } = cellToDelete;


      this.currentBoard = updateGridWithValue(this.currentBoard, row, col, BLANK_CHAR);


      this._updateAllCompletionsAndGameStatus(row, col, false);
      this.isDeleted = true;
      setTimeout(() => {
        this.isDeleted = false;},
      2000
       );
    },
       triggerFillRandomEmptyCellBonus() {
      if (this.isGameCompleted || !this.currentBoard.length || !this.solution.length) {
        return;
      }

      const emptyCells: Cell[] = [];
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (this.currentBoard[r] && this.currentBoard[r][c] === BLANK_CHAR) {
            emptyCells.push({ row: r, col: c });
          }
        }
      }

      const randomIndex = this.getRandomIntInclusive(0, emptyCells.length - 1);
      const cellToFill = emptyCells[randomIndex];
      const { row, col } = cellToFill;

      if (!this.solution[row] || this.solution[row][col] === undefined) {
          console.error(`Bonus: Solution for [${row},${col}] is missing or undefined.`);
          return;
      }

      const correctValue = this.solution[row][col];

      if (correctValue === BLANK_CHAR) {
          console.error(`Bonus: Solution for [${row},${col}] is BLANK_CHAR. This should not happen.`);
          return;
      }

      console.log(`Bonus: Filling cell [${row}, ${col}] with correct value: ${correctValue}`);

      this.currentBoard = updateGridWithValue(this.currentBoard, row, col, correctValue);

      this._updateAllCompletionsAndGameStatus(row, col, true);
    },

     displayOpponentGridForVision(username: string, grid: number[][]) {
      this.opponentUsernameForVision = username;
      this.opponentGridForVision = grid;
      this.showVisionOverlay = true;
      this.visionBonusActive = true;

      setTimeout(() => {
        this.clearOpponentGridVision();
      }, 6000);
    },

    clearOpponentGridVision() {
      this.opponentGridForVision = null;
      this.opponentUsernameForVision = null;
      this.showVisionOverlay = false;
      this.visionBonusActive = false;
    },

    setChiffreSelectionne(chiffre: number | null) {
      this.chiffreSelectionne = chiffre;
      if (chiffre !== null && this.selectedCell && this.canEnterNumberInSelectedCell) {
        this.enterNumberInSelectedCell(chiffre);
      }
    },

    setTypeJeu(type: 'solo' | 'multi') {
      this.typeJeu = type;
    },

    setIsGameCompleted(isGameCompleted: boolean) {
      this.isGameCompleted = isGameCompleted;
    },

    updatePoints(amount: number) {
      this.points += amount;
    },
  },
});
