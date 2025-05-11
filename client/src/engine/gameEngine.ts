
export const BLANK_CHAR = 0;
export interface Cell {
  row: number;
  col: number;
}
export interface BlockCoordinates {
  blockRow: number;
  blockCol: number;
}

export function stringToGrid(puzzleString: string): number[][] {
  const grid: number[][] = [];
  for (let i = 0; i < 9; i++) {
    const row: number[] = [];
    for (let j = 0; j < 9; j++) {
      const char = puzzleString[i * 9 + j];
      const value = (char === '.' || char === '0') ? BLANK_CHAR : parseInt(char, 10);
      row.push(isNaN(value) ? BLANK_CHAR : value); // Sécurité pour NaN
    }
    grid.push(row);
  }
  return grid;
}

export function isMoveCorrect(solutionGrid: number[][], row: number, col: number, num: number): boolean {
  if (num === BLANK_CHAR) return true;
  return solutionGrid[row][col] === num;
}

export function isRowCompleteAndCorrect(currentGrid: number[][], solutionGrid: number[][], rowIndex: number): boolean {
  for (let col = 0; col < 9; col++) {
    if (currentGrid[rowIndex][col] === BLANK_CHAR || currentGrid[rowIndex][col] !== solutionGrid[rowIndex][col]) {
      return false;
    }
  }
  return true;
}

export function isColumnCompleteAndCorrect(currentGrid: number[][], solutionGrid: number[][], colIndex: number): boolean {
  for (let row = 0; row < 9; row++) {
    if (currentGrid[row][colIndex] === BLANK_CHAR || currentGrid[row][colIndex] !== solutionGrid[row][colIndex]) {
      return false;
    }
  }
  return true;
}

export function isBlockCompleteAndCorrect(currentGrid: number[][], solutionGrid: number[][], blockRow: number, blockCol: number): boolean {
  const startRow = blockRow * 3;
  const startCol = blockCol * 3;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const row = startRow + r;
      const col = startCol + c;
      if (currentGrid[row][col] === BLANK_CHAR || currentGrid[row][col] !== solutionGrid[row][col]) {
        return false;
      }
    }
  }
  return true;
}

export function isPuzzleSolved(currentGrid: number[][], solutionGrid: number[][]): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (currentGrid[r][c] === BLANK_CHAR || currentGrid[r][c] !== solutionGrid[r][c]) {
        return false;
      }
    }
  }
  return true;
}

export function updateGridWithValue(grid: number[][], row: number, col: number, value: number): number[][] {
  const newGrid = grid.map(r => [...r]);
  newGrid[row][col] = value;
  return newGrid;
}
