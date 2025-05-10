
import { defineStore } from 'pinia';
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
} from '@/engine/gameEngine';
import { updateScore } from '@/services/socket';

const PENALTY_DELAY = 2000; // Temps de pénalité en ms

// Interface pour la réponse de l'API
export interface SudokuResponse {
  difficulty: string;
  puzzle: string;
  solution: string;
}

export const useGameStore = defineStore('game', {
  // STATE: Toutes les données réactives de ton jeu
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

    points: 0,
    completedRows: Array(9).fill(false) as boolean[],
    completedCols: Array(9).fill(false) as boolean[],
    completedBlocks: Array(9).fill(false) as boolean[],


    typeJeu: 'solo' as 'solo' | 'multi',
  }),

  // GETTERS: Propriétés calculées basées sur l'état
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
    // Un exemple de getter pour la progression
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


  actions: {
    async fetchAndInitializePuzzle(difficulty?: string) {
      this.isLoading = true;
      this.hasError = false;
      try {
        const apiUrl = 'https://localhost:3000/api/sudoku';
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
    },

    resetGameMetrics() {
      this.selectedCell = null;
      this.isGameCompleted = false;
      this.isGameLocked = false;
      this.points = 0;
      this.completedRows.fill(false);
      this.completedCols.fill(false);
      this.completedBlocks.fill(false);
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

        if (num !== BLANK_CHAR) {
             this.checkAndUpdateCompletions(row, col);
             this.isGameCompleted = isPuzzleSolved(this.currentBoard, this.solution);
             if (this.isGameCompleted) {
                this.selectedCell = null;
                console.log("Jeu terminé ! Points finaux :", this.points);
             }
        } else {
            this.isGameCompleted = false;
        }

        updateScore(this.gameProgressPercentage)

      } else {
        const tempBoard = updateGridWithValue(this.currentBoard, row, col, num);
        this.currentBoard = tempBoard;
        this.isGameLocked = true;
        setTimeout(() => {
          this.currentBoard = updateGridWithValue(this.currentBoard, row, col, BLANK_CHAR); // Efface le mauvais chiffre
          this.isGameLocked = false;
        }, PENALTY_DELAY);
      }
      this.setChiffreSelectionne(null);
    },

    checkAndUpdateCompletions(row: number, col: number) {
        const blockIndex = Math.floor(row / 3) * 3 + Math.floor(col / 3);

        if (!this.completedRows[row] && isRowCompleteAndCorrect(this.currentBoard, this.solution, row)) {
            this.completedRows[row] = true;
            this.updatePoints(1);
        }

        if (!this.completedCols[col] && isColumnCompleteAndCorrect(this.currentBoard, this.solution, col)) {
            this.completedCols[col] = true;
            this.updatePoints(1);
        }

        if (!this.completedBlocks[blockIndex] && isBlockCompleteAndCorrect(this.currentBoard, this.solution, Math.floor(row / 3), Math.floor(col / 3))) {
            this.completedBlocks[blockIndex] = true;
            this.updatePoints(2);
        }
    },

    eraseSelectedNumber() {
        if (this.selectedCell && this.canEnterNumberInSelectedCell) {
            this.enterNumberInSelectedCell(BLANK_CHAR);
        }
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

    updatePoints(amount: number) {
      this.points += amount;
    },
  },
});
