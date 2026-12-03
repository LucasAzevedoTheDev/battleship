import "./styles.css";
import { renderBoard } from "./ui.js";
import { Player } from "./factory/player.js";
// import { Gameboard } from "./factory/gameboard.js";
import { Ship } from "./factory/ship.js";

const player = new Player("real");
const computer = new Player("computer");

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

renderBoard(player);
renderBoard(computer);

// CREATION ALGORITHM
// Create 8 ships
// 1 ship length 1
// 3 ships length 2
// 3 ships length 3
// 1 ship length 4
