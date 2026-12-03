import { Player } from "./player.js";
import { Gameboard } from "./gameboard.js";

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
