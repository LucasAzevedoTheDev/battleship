class Ship {
  constructor() {
    this.length = 0;
    this.hitCount = 0;
    this.sunk = 0;
  }

  hit() {
    this.hitCount += 1;
  }

  isSunk() {
    if (this.hitCount >= this.length) return true;
    else return false;
  }
}

export { Ship };
