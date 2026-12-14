import "./styles.css";
import { renderBoard, displayWelcome } from "./ui.js";
import { Player } from "./factory/player.js";
// import { Gameboard } from "./factory/gameboard.js";
import { Ship } from "./factory/ship.js";

function startGame() {
  const player = new Player("real");
  const playerShips = [];

  const ship1 = new Ship(1);
  const ship2 = new Ship(1);
  const ship3 = new Ship(2);
  const ship4 = new Ship(2);
  const ship5 = new Ship(2);
  const ship6 = new Ship(3);
  const ship7 = new Ship(3);
  const ship8 = new Ship(3);
  const ship9 = new Ship(3);
  const ship10 = new Ship(4);

  playerShips.push(ship1);
  playerShips.push(ship2);
  playerShips.push(ship3);
  playerShips.push(ship4);
  playerShips.push(ship5);
  playerShips.push(ship6);
  playerShips.push(ship7);
  playerShips.push(ship8);
  playerShips.push(ship9);
  playerShips.push(ship10);

  player.gameboard.placeShip(ship1, 0, 0);
  player.gameboard.placeShip(ship2, 1, 8);
  player.gameboard.placeShip(ship3, 0, 4, "right");
  player.gameboard.placeShip(ship4, 2, 4, "right");
  player.gameboard.placeShip(ship5, 9, 0, "up");
  player.gameboard.placeShip(ship6, 4, 5, "down");
  player.gameboard.placeShip(ship7, 4, 2, "left");
  player.gameboard.placeShip(ship8, 9, 9, "left");
  player.gameboard.placeShip(ship9, 9, 3, "up");
  player.gameboard.placeShip(ship10, 3, 8, "down");

  const computer = new Player("computer");

  const ship1Enemy = new Ship(1);
  const ship2Enemy = new Ship(1);
  const ship3Enemy = new Ship(2);
  const ship4Enemy = new Ship(2);
  const ship5Enemy = new Ship(2);
  const ship6Enemy = new Ship(3);
  const ship7Enemy = new Ship(3);
  const ship8Enemy = new Ship(3);
  const ship9Enemy = new Ship(3);
  const ship10Enemy = new Ship(4);

  computer.gameboard.placeShip(ship1Enemy, 0, 0);
  computer.gameboard.placeShip(ship2Enemy, 1, 8);
  computer.gameboard.placeShip(ship3Enemy, 0, 4, "right");
  computer.gameboard.placeShip(ship4Enemy, 2, 4, "right");
  computer.gameboard.placeShip(ship5Enemy, 9, 0, "up");
  computer.gameboard.placeShip(ship6Enemy, 4, 5, "down");
  computer.gameboard.placeShip(ship7Enemy, 4, 2, "left");
  computer.gameboard.placeShip(ship8Enemy, 9, 9, "left");
  computer.gameboard.placeShip(ship9Enemy, 9, 3, "up");
  computer.gameboard.placeShip(ship10Enemy, 3, 8, "down");

  renderBoard(player);
  renderBoard(computer, player, startGame);
  return playerShips;
}

const ships = startGame();
console.log(ships);
displayWelcome(ships);
// startGame();
// CREATION ALGORITHM
// Create 10 ships
// 2 ship length 1
// 3 ships length 2
// 4 ships length 3
// 1 ship length 4
