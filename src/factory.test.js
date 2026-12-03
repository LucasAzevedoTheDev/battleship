import { Ship, Gameboard, Player } from "./factory.js";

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
  describe("constructor", () => {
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
  });

  describe("placeShip", () => {
    test("works on specific coordinates", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      game.placeShip(ship, 2, 4, "right");
      expect(game.grid[2][4]).toBe(ship);
    });
    test("(RIGHT) fills next cells", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      game.placeShip(ship, 2, 4, "right");
      expect(game.grid[2][5]).toBe(ship);
      expect(game.grid[2][6]).toBe(ship);
    });
    test("(LEFT) fills next cells", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      game.placeShip(ship, 2, 4, "left");
      expect(game.grid[2][3]).toBe(ship);
      expect(game.grid[2][2]).toBe(ship);
    });
    test("(UP) fills next cells", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      game.placeShip(ship, 4, 4, "up");
      expect(game.grid[3][4]).toBe(ship);
      expect(game.grid[2][4]).toBe(ship);
    });
    test("(DOWN) fills next cells", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      game.placeShip(ship, 4, 4, "down");
      expect(game.grid[5][4]).toBe(ship);
      expect(game.grid[6][4]).toBe(ship);
    });
    test("doesn't overlap taken cells", () => {
      const ship = new Ship(1);
      const game = new Gameboard();
      game.placeShip(ship, 4, 4);
      const newShip = new Ship(1);
      const move = game.placeShip(newShip, 4, 4);
      expect(move).toBe(null);
    });
    test("(RIGHT) ships can't be positioned outside the gameboard", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      const move = game.placeShip(ship, 9, 9, "right");
      expect(move).toBe(null);
    });
    test("(LEFT) ships can't be positioned outside the gameboard", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      const move = game.placeShip(ship, 0, 0, "left");
      expect(move).toBe(null);
    });
    test("(UP) ships can't be positioned outside the gameboard", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      const move = game.placeShip(ship, 0, 0, "up");
      expect(move).toBe(null);
    });
    test("(DOWN) ships can't be positioned outside the gameboard", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      const move = game.placeShip(ship, 9, 9, "down");
      expect(move).toBe(null);
    });
  });

  describe("receiveAttack", () => {
    test("takes a pair of coordinates and hit", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      game.placeShip(ship, 4, 4, "right");
      const hit = game.receiveAttack(4, 4);
      expect(hit).toBe(true);
    });
    test("send the hit function to the correct ship", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      game.placeShip(ship, 4, 4, "right");
      game.receiveAttack(4, 4);
      expect(ship.hitCount).toBe(1);
    });
    test("record coordinates of missed shot", () => {
      const ship = new Ship(3);
      const game = new Gameboard();
      game.placeShip(ship, 4, 4, "right");
      game.receiveAttack(9, 9);
      expect(game.attacks.some(([r, c]) => r === 9 && c === 9)).toBe(true);
    });
    test("returns null for repeated attacks", () => {
      const ship = new Ship(2);
      const game = new Gameboard();
      game.placeShip(ship, 4, 4, "right");
      game.receiveAttack(4, 4);
      const secondHit = game.receiveAttack(4, 4);
      expect(secondHit).toBe(null);
    });
  });

  describe("isAllSunk", () => {
    test("returns false if it's not all sunk", () => {
      const ship = new Ship(3);
      const secondShip = new Ship(1);
      const game = new Gameboard();
      game.placeShip(ship, 4, 4, "right");
      game.placeShip(secondShip, 1, 1);
      game.receiveAttack(1, 1);
      expect(game.isAllSunk()).toBe(false);
    });
    test("returns true if it's all sunk", () => {
      const ship = new Ship(1);
      const secondShip = new Ship(1);
      const game = new Gameboard();
      game.placeShip(ship, 4, 4, "right");
      game.placeShip(secondShip, 1, 1);
      game.receiveAttack(1, 1);
      game.receiveAttack(4, 4);
      expect(game.isAllSunk()).toBe(true);
    });
  });
});

describe("Player", () => {
  test("new player has gameboard", () => {
    const player1 = new Player("real");
    expect(player1.gameboard).toBeInstanceOf(Gameboard);
  });
  test("two players don't share the same board", () => {
    const player1 = new Player("real");
    const player2 = new Player("computer");
    expect(player1.gameboard).not.toBe(player2.gameboard);
  });
  test("player keep the type given", () => {
    const player1 = new Player("real");
    expect(player1.type).toBe("real");
  });
});
