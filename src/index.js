import "./styles.css";
import { renderBoard } from "./ui.js";
import { Player } from "./factory/player.js";
// import { Gameboard } from "./factory/gameboard.js";
// import { Ship } from "./factory/ship.js";

const player = new Player("real");
const computer = new Player("computer");

renderBoard(player);
renderBoard(computer);
