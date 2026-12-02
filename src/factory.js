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
    this.grid = [];
    for (let i = 0; i < this.rows; i++) {
      this.grid[i] = [];
      for (let j = 0; j < this.cols; j++) {
        this.grid[i][j] = null;
      }
    }
    console.log(this.grid);
  }

  placeShip(ship, row, column, direction) {
    this.grid[row][column] = ship;

    if (ship.length > 1) {
      let counter = 1;

      if (direction === "right") {
        for (let i = 1; i < ship.length; i++) {
          this.grid[row][column + counter] = ship;
          counter++;
        }
      }
      if (direction === "left") {
        counter = 1;
        for (let i = 1; i < ship.length; i++) {
          this.grid[row][column - counter] = ship;
          counter++;
        }
      }
      if (direction === "up") {
        counter = 1;
        for (let i = 1; i < ship.length; i++) {
          this.grid[row - counter][column] = ship;
          counter++;
        }
      }
      if (direction === "down") {
        counter = 1;
        for (let i = 1; i < ship.length; i++) {
          this.grid[row + counter][column] = ship;
          counter++;
        }
      }
    }
    return ship;
  }
}

export { Ship, Gameboard };

// CREATION ALGORITHM
// Create 8 ships
// 1 ship length 1
// 3 ships length 2
// 2 ships length 3
// 1 ship length 4
