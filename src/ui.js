import "./styles.css";
import {
  DIRECTIONS,
  attackCell,
  computerAttack,
  getShipCells,
  isValidPlacement,
} from "./game.js";

const body = document.querySelector("body");
const container = document.createElement("div");
container.classList.add("container");
body.appendChild(container);

let selectedShip = null;
let selectedShipEl = null;
let previewOrigin = null;
let direction = "right";
let gamePhase = "placing"; // "placing" | "playing" | "over"

let welcomeDialog = null;
let shipsContainer = null;
let rotateButton = null;
let confirmButton = null;
let startButton = null;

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

      if (player.type === "real" && gamePhase === "placing") {
        cell.addEventListener("click", () => {
          handlePlacementClick(player, r, c);
        });
      }

      if (player.type === "computer") {
        cell.addEventListener("click", (event) => {
          if (gamePhase !== "playing") return;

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

function displayWelcome(player, ships) {
  gamePhase = "placing";
  resetSelection();

  if (welcomeDialog) welcomeDialog.remove();

  welcomeDialog = document.createElement("dialog");
  welcomeDialog.classList.add("welcome-dialog");
  container.appendChild(welcomeDialog);

  shipsContainer = document.createElement("div");
  shipsContainer.classList.add("ships-container");
  welcomeDialog.appendChild(shipsContainer);

  ships.forEach((ship, index) => {
    const shipDisplay = document.createElement("p");
    shipDisplay.classList.add("ship-display", `${index}-ship-display`);
    shipDisplay.textContent = ship.length;
    shipsContainer.appendChild(shipDisplay);

    shipDisplay.addEventListener("click", () => {
      if (selectedShipEl) selectedShipEl.classList.remove("selected");
      selectedShip = ship;
      selectedShipEl = shipDisplay;
      selectedShipEl.classList.add("selected");
      previewOrigin = null;
      direction = "right";
      hidePreviewButtons();
      renderBoard(player);
    });
  });

  const buttons = document.createElement("div");
  buttons.classList.add("welcome-buttons");
  welcomeDialog.appendChild(buttons);

  rotateButton = document.createElement("button");
  rotateButton.textContent = "Rotate";
  rotateButton.addEventListener("click", () => {
    const next = (DIRECTIONS.indexOf(direction) + 1) % DIRECTIONS.length;
    direction = DIRECTIONS[next];
    renderPreview(player);
  });

  confirmButton = document.createElement("button");
  confirmButton.textContent = "Confirm";
  confirmButton.addEventListener("click", () => {
    const { row, col } = previewOrigin;
    const placed = player.gameboard.placeShip(
      selectedShip,
      row,
      col,
      direction,
    );

    if (placed === null) {
      return alert("Invalid position, please choose another one!");
    }

    finishPlacement(player);
  });

  startButton = document.createElement("button");
  startButton.textContent = "Start Game";
  startButton.addEventListener("click", () => {
    gamePhase = "playing";
    welcomeDialog.close();
    welcomeDialog.remove();
    welcomeDialog = null;
    renderBoard(player);
  });

  buttons.append(rotateButton, confirmButton, startButton);
  hidePreviewButtons();
  startButton.hidden = true;

  welcomeDialog.show();
}

function handlePlacementClick(player, row, col) {
  if (!selectedShip) return;

  if (selectedShip.length === 1) {
    const placed = player.gameboard.placeShip(selectedShip, row, col);

    if (placed === null) {
      return alert("Invalid position, please choose another one!");
    }

    return finishPlacement(player);
  }

  previewOrigin = { row, col };
  renderPreview(player);
  rotateButton.hidden = false;
  confirmButton.hidden = false;
}

function renderPreview(player) {
  renderBoard(player);

  const { row, col } = previewOrigin;
  const cells = getShipCells(row, col, selectedShip.length, direction);
  const previewClass = isValidPlacement(player.gameboard, cells)
    ? "preview"
    : "preview-invalid";

  for (const [r, c] of cells) {
    const cell = playerContainer.querySelector(
      `[data-row="${r}"][data-col="${c}"]`,
    );
    if (cell) cell.classList.add(previewClass);
  }
}

function finishPlacement(player) {
  selectedShipEl.remove();
  resetSelection();
  renderBoard(player);

  if (shipsContainer.children.length === 0) {
    startButton.hidden = false;
  }
}

function resetSelection() {
  selectedShip = null;
  selectedShipEl = null;
  previewOrigin = null;
  direction = "right";
  hidePreviewButtons();
}

function hidePreviewButtons() {
  if (rotateButton) rotateButton.hidden = true;
  if (confirmButton) confirmButton.hidden = true;
}

export { renderBoard, displayWelcome };
