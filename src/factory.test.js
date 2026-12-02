import { Ship, Gameboard } from "./factory.js";

describe("ship creation", () => {
  const ship = new Ship(1);

  test("length", () => {
    expect(ship).toHaveProperty("length");
  });
  test("hit", () => {
    expect(ship).toHaveProperty("hit");
  });
  test("sunk", () => {
    expect(ship).toHaveProperty("sunk");
  });
  test("sunk checker (not hit)", () => {
    expect(ship.isSunk()).toBe(false);
  });
  test("hit increase", () => {
    ship.hit();
    expect(ship).toHaveProperty("hitCount", 1);
  });
  test("sunk checker (hit)", () => {
    expect(ship.isSunk()).toBe(true);
  });
  test("is sunk after a few hits", () => {
    const ship = new Ship(3);
    ship.hit();
    ship.hit();
    ship.hit();

    expect(ship.sunk).toBe(true);
  });
});

describe("Gameboard", () => {
  const game = new Gameboard();

  describe("constructor", () => {
    test("rows", () => {
      expect(game.rows).toBe(10);
    });
    test("cols", () => {
      expect(game.cols).toBe(10);
    });
    test("grid has 10 rows", () => {
      expect(game.grid).toHaveLength(10);
    });
    test("row has 10 cells", () => {
      expect(game.grid[1]).toHaveLength(10);
    });
  });

  describe("placeShip", () => {
    test("works on specific coordinates", () => {
      const ship = new Ship(3);
      game.placeShip(ship, 2, 4, "right");
      expect(game.grid[2][4]).toBe(ship);
    });
    test("(RIGHT) fills next cells", () => {
      const ship = new Ship(3);
      game.placeShip(ship, 2, 4, "right");
      expect(game.grid[2][5]).toBe(ship);
      expect(game.grid[2][6]).toBe(ship);
    });
    test("(LEFT) fills next cells", () => {
      const ship = new Ship(3);
      game.placeShip(ship, 2, 4, "left");
      expect(game.grid[2][3]).toBe(ship);
      expect(game.grid[2][2]).toBe(ship);
    });
    test("(UP) fills next cells", () => {
      const ship = new Ship(3);
      game.placeShip(ship, 4, 4, "up");
      expect(game.grid[3][4]).toBe(ship);
      expect(game.grid[2][4]).toBe(ship);
    });
    test("(DOWN) fills next cells", () => {
      const ship = new Ship(3);
      game.placeShip(ship, 4, 4, "down");
      expect(game.grid[5][4]).toBe(ship);
      expect(game.grid[6][4]).toBe(ship);
    });
  });
});
