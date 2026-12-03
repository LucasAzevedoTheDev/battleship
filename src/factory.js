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
    this.attacks = [];
    this.misses = [];
    this.ships = [];

    for (let i = 0; i < this.rows; i++) {
      this.grid[i] = [];
      for (let j = 0; j < this.cols; j++) {
        this.grid[i][j] = null;
      }
    }
  }

  placeShip(ship, row, column, direction) {
    if (
      row < 0 ||
      row >= this.rows ||
      column < 0 ||
      column >= this.cols ||
      this.grid[row][column] !== null
    )
      return null;

    this.grid[row][column] = ship;

    if (ship.length > 1) {
      let counter = 1;

      if (direction === "right") {
        if (column + ship.length - 1 > 9) {
          this.grid[row][column] = null;
          return null;
        }

        for (let i = 1; i < ship.length; i++) {
          if (this.grid[row][column + i] !== null) {
            this.grid[row][column] = null;
            return null;
          }
        }

        for (let i = 1; i < ship.length; i++) {
          this.grid[row][column + counter] = ship;
          counter++;
        }
      }

      if (direction === "left") {
        if (column - ship.length + 1 < 0) {
          this.grid[row][column] = null;
          return null;
        }

        for (let i = 1; i < ship.length; i++) {
          if (this.grid[row][column - i] !== null) {
            this.grid[row][column] = null;
            return null;
          }
        }

        counter = 1;
        for (let i = 1; i < ship.length; i++) {
          this.grid[row][column - counter] = ship;
          counter++;
        }
      }

      if (direction === "up") {
        if (row - ship.length + 1 < 0) {
          this.grid[row][column] = null;
          return null;
        }

        for (let i = 1; i < ship.length; i++) {
          if (this.grid[row - i][column] !== null) {
            this.grid[row][column] = null;
            return null;
          }
        }

        counter = 1;
        for (let i = 1; i < ship.length; i++) {
          this.grid[row - counter][column] = ship;
          counter++;
        }
      }

      if (direction === "down") {
        if (row + ship.length - 1 > 9) {
          this.grid[row][column] = null;
          return null;
        }

        for (let i = 1; i < ship.length; i++) {
          if (this.grid[row + i][column] !== null) {
            this.grid[row][column] = null;
            return null;
          }
        }

        counter = 1;
        for (let i = 1; i < ship.length; i++) {
          this.grid[row + counter][column] = ship;
          counter++;
        }
      }
    }
    this.ships.push(ship);
    return ship;
  }

  findShip(row, column) {
    if (this.grid[row][column] === null) return undefined;

    const ship = this.grid[row][column];
    return ship;
  }

  receiveAttack(row, column) {
    if (!this.attacks.some(([r, c]) => r === row && c === column)) {
      this.attacks.push([row, column]);

      const ship = this.findShip(row, column);
      if (ship === undefined) {
        this.misses.push([row, column]);
        return false;
      } else {
        ship.hit();
        return true;
      }
    }
    return null;
  }

  isAllSunk() {
    if (this.ships.every((ship) => ship.sunk === true)) return true;
    else return false;
  }
}

class Player {
  constructor(type) {
    this.type = type;
    this.gameboard = new Gameboard();
  }
}

export { Ship, Gameboard, Player };

// CREATION ALGORITHM
// Create 8 ships
// 1 ship length 1
// 3 ships length 2
// 2 ships length 3
// 1 ship length 4
