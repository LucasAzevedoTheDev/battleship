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

export { Ship };
