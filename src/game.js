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

export { attackCell, computerAttack };
