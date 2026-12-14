import {
  formatSquare,
  getDirectionTowards,
  getShipCells,
  isValidPlacement,
  placeShipsRandomly,
  playRound,
} from "./game.js";
import { Gameboard } from "./factory/gameboard.js";
import { Ship } from "./factory/ship.js";
import { Player } from "./factory/player.js";

describe("formatSquare", () => {
  test("turns row and column into a chart square", () => {
    expect(formatSquare(0, 0)).toBe("A1");
    expect(formatSquare(6, 4)).toBe("E7");
    expect(formatSquare(9, 9)).toBe("J10");
  });
});

describe("getDirectionTowards", () => {
  test("follows straight lines", () => {
    expect(getDirectionTowards(5, 5, 5, 8)).toBe("right");
    expect(getDirectionTowards(5, 5, 5, 2)).toBe("left");
    expect(getDirectionTowards(5, 5, 2, 5)).toBe("up");
    expect(getDirectionTowards(5, 5, 8, 5)).toBe("down");
  });
  test("uses the axis with the larger distance", () => {
    expect(getDirectionTowards(5, 5, 6, 8)).toBe("right");
    expect(getDirectionTowards(5, 5, 1, 4)).toBe("up");
  });
  test("has no direction on the same square", () => {
    expect(getDirectionTowards(5, 5, 5, 5)).toBe(null);
  });
});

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

describe("playRound", () => {
  function setup() {
    const human = new Player("real");
    const computer = new Player("computer");
    human.gameboard.placeShip(new Ship(1), 0, 0);
    computer.gameboard.placeShip(new Ship(1), 5, 5);
    return { human, computer };
  }

  test("a normal attack gets exactly one counterattack", () => {
    const { human, computer } = setup();
    const result = playRound(human, computer, 0, 0);
    expect(result).toEqual({ repeated: false, winner: null });
    expect(human.gameboard.attacks).toHaveLength(1);
  });

  test("a repeated attack gets no counterattack", () => {
    const { human, computer } = setup();
    playRound(human, computer, 0, 0);
    const result = playRound(human, computer, 0, 0);
    expect(result.repeated).toBe(true);
    expect(human.gameboard.attacks).toHaveLength(1);
  });

  test("the winning attack gets no counterattack", () => {
    const { human, computer } = setup();
    const result = playRound(human, computer, 5, 5);
    expect(result.winner).toBe("human");
    expect(human.gameboard.attacks).toHaveLength(0);
  });

  test("the computer wins when it sinks the last player ship", () => {
    const human = new Player("real");
    const computer = new Player("computer");
    human.gameboard.placeShip(new Ship(1), 0, 0);
    computer.gameboard.placeShip(new Ship(1), 5, 5);
    // fill every other cell as already attacked so the computer must hit 0,0
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 10; c++) {
        if (r !== 0 || c !== 0) human.gameboard.attacks.push([r, c]);
      }
    }
    const result = playRound(human, computer, 9, 9);
    expect(result.winner).toBe("computer");
  });
});
