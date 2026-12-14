const DIRECTIONS = ["right", "down", "left", "up"];

function attackCell(cell, player) {
  const row = Number(cell.dataset.row);
  const col = Number(cell.dataset.col);

  return player.gameboard.receiveAttack(row, col);
}

function computerAttack(player) {
  let row;
  let col;

  do {
    row = Math.floor(Math.random() * 10);
    col = Math.floor(Math.random() * 10);
  } while (player.gameboard.attacks.some(([r, c]) => r === row && c === col));

  return [row, col];
}

function getShipCells(row, col, length, direction) {
  const cells = [];

  for (let i = 0; i < length; i++) {
    if (direction === "right") cells.push([row, col + i]);
    else if (direction === "left") cells.push([row, col - i]);
    else if (direction === "up") cells.push([row - i, col]);
    else if (direction === "down") cells.push([row + i, col]);
  }

  return cells;
}

function isValidPlacement(gameboard, cells) {
  return cells.every(
    ([r, c]) =>
      r >= 0 &&
      r < gameboard.rows &&
      c >= 0 &&
      c < gameboard.cols &&
      gameboard.grid[r][c] === null,
  );
}

export {
  DIRECTIONS,
  attackCell,
  computerAttack,
  getShipCells,
  isValidPlacement,
};
