import {Ship} from "./factory.js"

describe("Ship", () => {
  const ship = new Ship();

  test("length", () => {
    expect(ship).toHaveProperty("length");
  })
  test("hit", () => {
    expect(ship).toHaveProperty("hit");
  })
  test("sunk", () => {
    expect(ship).toHaveProperty("sunk")
  })
  test("hit increase", () => {
    ship.hit();
    expect(ship).toHaveProperty("hitCount", 1)
  })
  test("sunk checker", () => {
    expect(ship.isSunk()).toBe(true);
  })
})