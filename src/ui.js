import "./styles.css";
import { attackCell, computerAttack } from "./game.js";

const body = document.querySelector("body");
const container = document.createElement("div");
container.classList.add("container");
body.appendChild(container);

const playerContainer = document.createElement("div");
playerContainer.classList.add("player-container");
container.appendChild(playerContainer);

const computerContainer = document.createElement("div");
computerContainer.classList.add("computer-container");
container.appendChild(computerContainer);

function renderBoard(player, human, onReset) {
  let board;

  if (player.type === "real") {
    board = playerContainer;
  } else if (player.type === "computer") {
    board = computerContainer;
  }

  board.innerHTML = "";

  board.style.display = "grid";
  board.style.gridTemplateRows = `repeat(${player.gameboard.rows}, 1fr)`;
  board.style.gridTemplateColumns = `repeat(${player.gameboard.cols}, 1fr)`;
  board.style.gap = "2px";

  for (let r = 0; r < player.gameboard.rows; r++) {
    for (let c = 0; c < player.gameboard.cols; c++) {
      const cell = document.createElement("div");
      cell.className = "grid-cell";
      cell.dataset.row = r;
      cell.dataset.col = c;
      cell.style.border = "1px solid #ccc";

      if (player.type === "real" && player.gameboard.grid[r][c] !== null) {
        cell.style.backgroundColor = "red";
      }

      renderHits(player, cell);

      if (player.type === "computer") {
        cell.addEventListener("click", (event) => {
          const playerAttack = attackCell(event.target, player);

          if (playerAttack === null) {
            return alert(
              "Position already attacked, please choose another one!",
            );
          }

          renderBoard(player, human, onReset);

          if (player.gameboard.isAllSunk()) {
            displayReset("computer", onReset);
          }

          const counterAttack = computerAttack(human);
          human.gameboard.receiveAttack(counterAttack[0], counterAttack[1]);
          renderBoard(human);

          if (human.gameboard.isAllSunk()) {
            displayReset("human", onReset);
          }
        });
      }

      board.appendChild(cell);
    }
  }
}

function renderHits(player, cell) {
  const hits = player.gameboard.hits;
  const misses = player.gameboard.misses;

  for (const [row, col] of hits) {
    if (row === Number(cell.dataset.row) && col === Number(cell.dataset.col)) {
      cell.style.backgroundColor = player.type === "real" ? "orange" : "green";
    }
  }
  for (const [row, col] of misses) {
    if (row === Number(cell.dataset.row) && col === Number(cell.dataset.col)) {
      cell.style.backgroundColor = "black";
    }
  }
}

function displayReset(winner, onReset) {
  const dialog = document.createElement("dialog");
  dialog.classList.add("dialog");
  container.appendChild(dialog);

  const resultPhrase = document.createElement("h3");
  resultPhrase.classList.add("result-phrase");
  if (winner === "human") {
    resultPhrase.textContent = "All your ships were sunk! You lose!";
  } else if (winner === "computer") {
    resultPhrase.textContent = "Congratulations! All enemy ships are sunk!";
  }

  const resetButton = document.createElement("button");
  resetButton.classList.add("reset-button");
  resetButton.textContent = "Reset Game";

  resetButton.addEventListener("click", () => {
    dialog.close();
    onReset();
  });

  dialog.appendChild(resultPhrase);
  dialog.appendChild(resetButton);
  dialog.showModal();
}

function displayWelcome(ships) {
  const welcomeDialog = document.createElement("dialog");
  welcomeDialog.classList.add("welcome-dialog");
  container.appendChild(welcomeDialog);

  const shipsContainer = document.createElement("div");
  shipsContainer.classList.add("ships-container");
  welcomeDialog.appendChild(shipsContainer);

  ships.forEach((ship, index) => {
    console.log(ship);
    let length = ship.length;
    let currentShip = index;

    const shipDisplay = document.createElement("p");
    shipDisplay.classList.add(`${currentShip}-ship-display`);
    shipDisplay.textContent = length;
    shipsContainer.appendChild(shipDisplay);
  });

  welcomeDialog.showModal();
}

export { renderBoard, displayWelcome };
