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

function placeShipsRandomly(gameboard, ships) {
  for (const ship of ships) {
    let placed = false;

    while (!placed) {
      const row = Math.floor(Math.random() * gameboard.rows);
      const col = Math.floor(Math.random() * gameboard.cols);
      const direction =
        DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];
      const cells = getShipCells(row, col, ship.length, direction);

      if (isValidPlacement(gameboard, cells)) {
        gameboard.placeShip(ship, row, col, direction);
        placed = true;
      }
    }
  }
}

function playRound(human, computer, row, col) {
  const playerAttack = computer.gameboard.receiveAttack(row, col);

  if (playerAttack === null) return { repeated: true, winner: null };

  if (computer.gameboard.isAllSunk())
    return { repeated: false, winner: "human" };

  const [counterRow, counterCol] = computerAttack(human);
  human.gameboard.receiveAttack(counterRow, counterCol);

  if (human.gameboard.isAllSunk()) {
    return { repeated: false, winner: "computer" };
  }

  return { repeated: false, winner: null };
}

export {
  DIRECTIONS,
  attackCell,
  computerAttack,
  getShipCells,
  isValidPlacement,
  placeShipsRandomly,
  playRound,
};
