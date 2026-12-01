class Ship {
  constructor(length) {
    this.length = length;
    this.hitCount = 0;
    this.sunk = false;
  }

  hit() {
    this.hitCount += 1;
    if (this.hitCount >= this.length) this.sunk = true;
  }

  isSunk() {
    if (this.hitCount >= this.length) {
      this.sunk = true;
      return true;
    } else return false;
  }
}

class Gameboard {
  constructor() {
    this.rows = 10;
    this.cols = 10;
    const grid = [];
    for (let i = 0; i < this.rows; i++) {
      grid[i] = [];
      for (let j = 0; j < this.cols; j++) {
        grid[i][j] = 0;
      }
    }
    console.log(grid);
  }
  // be able to place ships at specific coordinates
  // by calling the Ship class
}

export { Ship, Gameboard };

// CREATION ALGORITHM
// Create 8 ships
// 1 ship length 1
// 3 ships length 2
// 2 ships length 3
// 1 ship length 4
