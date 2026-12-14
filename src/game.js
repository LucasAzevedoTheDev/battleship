const DIRECTIONS = ["right", "down", "left", "up"];

function computerAttack(player) {
  let row;
  let col;

  do {
    row = Math.floor(Math.random() * 10);
    col = Math.floor(Math.random() * 10);
  } while (player.gameboard.attacks.some(([r, c]) => r === row && c === col));

  return [row, col];
}

function formatSquare(row, col) {
  return `${String.fromCharCode(65 + col)}${row + 1}`;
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

// Direction from one square to another, along the axis with the larger distance
function getDirectionTowards(fromRow, fromCol, toRow, toCol) {
  const rowDistance = toRow - fromRow;
  const colDistance = toCol - fromCol;

  if (rowDistance === 0 && colDistance === 0) return null;

  if (Math.abs(colDistance) >= Math.abs(rowDistance)) {
    return colDistance > 0 ? "right" : "left";
  }

  return rowDistance > 0 ? "down" : "up";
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
  computerAttack,
  formatSquare,
  getDirectionTowards,
  getShipCells,
  isValidPlacement,
  placeShipsRandomly,
  playRound,
};
