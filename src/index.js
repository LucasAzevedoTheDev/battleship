import "./styles.css";
import { renderBoard, displayPlacement, displayWelcome } from "./ui.js";
import { Player } from "./factory/player.js";
import { Ship } from "./factory/ship.js";
import { placeShipsRandomly } from "./game.js";

// 1 ship of length 4, 4 of length 3, 3 of length 2 and 2 of length 1
const FLEET_LENGTHS = [1, 1, 2, 2, 2, 3, 3, 3, 3, 4];

function createFleet() {
  return FLEET_LENGTHS.map((length) => new Ship(length));
}

function startGame() {
  const player = new Player("real");
  const playerShips = createFleet();

  const computer = new Player("computer");
  const computerShips = createFleet();

  placeShipsRandomly(computer.gameboard, computerShips);

  renderBoard(player);
  renderBoard(computer, player, newGame);
  return { player, playerShips };
}

function newGame() {
  const { player, playerShips } = startGame();
  displayPlacement(player, playerShips);
  return playerShips;
}

// Only greets on page load: "Play again" goes straight to placing ships
displayWelcome(newGame());
