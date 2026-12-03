import { Ship } from "./ship.js";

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
