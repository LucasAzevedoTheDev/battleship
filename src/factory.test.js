import { Ship, Gameboard } from "./factory.js";

describe("Ship creation", () => {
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
});

test("is sunk after a few hits", () => {
  const ship = new Ship(3);
  ship.hit();
  ship.hit();
  ship.hit();

  expect(ship.sunk).toBe(true);
});

describe("Gameboard", () => {
  const game = new Gameboard();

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
  
  describe("placeShip", () => {
    const ship = new Ship(3);
    game.placeShip(ship, 2, 4, "right");
    test("works on specific coordinates", () => {
      expect(game.grid[2][4]).toBe(ship);
    });
    test("works on next cells", () => {
      expect(game.grid[2][5]).toBe(ship);
      expect(game.grid[2][6]).toBe(ship);
    });
  });
});
