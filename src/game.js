function attackCell(cell, player) {
  const row = Number(cell.dataset.row);
  const col = Number(cell.dataset.col);
  
  return player.gameboard.receiveAttack(row, col);
}

export { attackCell };
