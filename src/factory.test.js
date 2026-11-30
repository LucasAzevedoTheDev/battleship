import { Ship } from "./factory.js";

describe("Ship", () => {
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
