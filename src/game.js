function attackCell(cell) {
  // identify cell coordinates
  const row = cell.dataset.row;
  const col = cell.dataset.col;
  // call receiveAttack
  const result = cell.dataset.player.gameboard.receiveAttack(row, col);
  // return result
  return result;
}

export { attackCell };
