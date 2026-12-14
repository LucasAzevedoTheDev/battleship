import { getShipCells, isValidPlacement, placeShipsRandomly } from "./game.js";
import { Gameboard } from "./factory/gameboard.js";
import { Ship } from "./factory/ship.js";

describe("getShipCells", () => {
  test("(RIGHT) returns cells to the right", () => {
    expect(getShipCells(2, 4, 3, "right")).toEqual([
      [2, 4],
      [2, 5],
      [2, 6],
    ]);
  });
  test("(LEFT) returns cells to the left", () => {
    expect(getShipCells(2, 4, 3, "left")).toEqual([
      [2, 4],
      [2, 3],
      [2, 2],
    ]);
  });
  test("(UP) returns cells above", () => {
    expect(getShipCells(4, 4, 3, "up")).toEqual([
      [4, 4],
      [3, 4],
      [2, 4],
    ]);
  });
  test("(DOWN) returns cells below", () => {
    expect(getShipCells(4, 4, 3, "down")).toEqual([
      [4, 4],
      [5, 4],
      [6, 4],
    ]);
  });
  test("length 1 returns only the origin", () => {
    expect(getShipCells(0, 0, 1, "right")).toEqual([[0, 0]]);
  });
});

describe("isValidPlacement", () => {
  test("valid on an empty board", () => {
    const game = new Gameboard();
    expect(isValidPlacement(game, getShipCells(2, 4, 3, "right"))).toBe(true);
  });
  test("invalid outside the board", () => {
    const game = new Gameboard();
    expect(isValidPlacement(game, getShipCells(9, 9, 3, "right"))).toBe(false);
    expect(isValidPlacement(game, getShipCells(0, 0, 3, "up"))).toBe(false);
  });
  test("invalid when overlapping a ship", () => {
    const game = new Gameboard();
    game.placeShip(new Ship(1), 2, 5);
    expect(isValidPlacement(game, getShipCells(2, 4, 3, "right"))).toBe(false);
  });
  test("doesn't change the grid", () => {
    const game = new Gameboard();
    isValidPlacement(game, getShipCells(2, 4, 3, "right"));
    expect(game.grid[2][4]).toBe(null);
  });
});

describe("placeShipsRandomly", () => {
  const lengths = [1, 1, 2, 2, 2, 3, 3, 3, 3, 4];
  const totalCells = lengths.reduce((sum, length) => sum + length, 0);

  test("places every ship without overlapping", () => {
    for (let run = 0; run < 50; run++) {
      const game = new Gameboard();
      const ships = lengths.map((length) => new Ship(length));
      placeShipsRandomly(game, ships);

      expect(game.ships).toHaveLength(ships.length);
      const occupied = game.grid.flat().filter((cell) => cell !== null);
      expect(occupied).toHaveLength(totalCells);
    }
  });
});
