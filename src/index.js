import "./styles.css";
import { renderBoard, displayWelcome } from "./ui.js";
import { Player } from "./factory/player.js";
import { Ship } from "./factory/ship.js";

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

  computer.gameboard.placeShip(computerShips[0], 0, 0);
  computer.gameboard.placeShip(computerShips[1], 1, 8);
  computer.gameboard.placeShip(computerShips[2], 0, 4, "right");
  computer.gameboard.placeShip(computerShips[3], 2, 4, "right");
  computer.gameboard.placeShip(computerShips[4], 9, 0, "up");
  computer.gameboard.placeShip(computerShips[5], 4, 5, "down");
  computer.gameboard.placeShip(computerShips[6], 4, 2, "left");
  computer.gameboard.placeShip(computerShips[7], 9, 9, "left");
  computer.gameboard.placeShip(computerShips[8], 9, 3, "up");
  computer.gameboard.placeShip(computerShips[9], 3, 8, "down");

  renderBoard(player);
  renderBoard(computer, player, newGame);
  return { player, playerShips };
}

function newGame() {
  const { player, playerShips } = startGame();
  displayWelcome(player, playerShips);
}

newGame();
