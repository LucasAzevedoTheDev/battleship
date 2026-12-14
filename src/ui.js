import "./styles.css";
import {
  DIRECTIONS,
  formatSquare,
  getDirectionTowards,
  getShipCells,
  isValidPlacement,
  playRound,
} from "./game.js";
import { createShipArt, createWreckPiece } from "./shipArt.js";

const BOARD_SIZE = 10;

let selectedShip = null;
let selectedShipEl = null;
const shipByButton = new WeakMap();
let previewOrigin = null;
let isAnchored = false; // The first click fixed the ship to previewOrigin
let direction = "right";
let lastPointerType = "mouse";
let gamePhase = "placing"; // "placing" | "playing" | "over"

let shipsContainer = null;
let rotateButton = null;
let confirmButton = null;
let startButton = null;

// The phase is mirrored to data-phase so the CSS can lay out each screen
const container = document.createElement("main");
container.classList.add("container");
container.dataset.phase = gamePhase;
document.body.appendChild(container);

const title = document.createElement("h1");
title.textContent = "Battleship";

const status = document.createElement("p");
status.classList.add("status");
status.setAttribute("role", "status");

const playerContainer = createBoard();
const computerContainer = createBoard();

const computerSection = createBoardSection(
  "Enemy waters",
  "computer-section",
  computerContainer,
);

const enemyCount = document.createElement("p");
enemyCount.classList.add("enemy-count");

const enemyFleet = document.createElement("ul");
enemyFleet.classList.add("enemy-fleet");
enemyFleet.setAttribute("aria-label", "Enemy fleet");

const enemyPanel = document.createElement("section");
enemyPanel.classList.add("enemy-panel");
enemyPanel.append(enemyCount, enemyFleet);

const fleetTray = document.createElement("section");
fleetTray.classList.add("fleet-tray");

container.append(
  title,
  status,
  createBoardSection("Your waters", "player-section", playerContainer),
  computerSection,
  enemyPanel,
  fleetTray,
);

// Touch has no hover, so taps preview the ship and wait for Confirm
document.addEventListener("pointerdown", (event) => {
  lastPointerType = event.pointerType;
});

document.addEventListener("keydown", (event) => {
  lastPointerType = "keyboard";

  const hasModifier = event.ctrlKey || event.metaKey || event.altKey;
  const isDialogOpen = document.querySelector("dialog[open]") !== null;

  if (event.key === "Escape" && isAnchored) {
    clearPreview();
    setStatus("Choose another square for the ship.");
  }

  if (event.key.toLowerCase() === "r" && !hasModifier && !isDialogOpen) {
    // Same as pressing the button, which is hidden when there is nothing to rotate
    if (gamePhase === "placing" && !rotateButton.hidden) rotateButton.click();
  }
});

function createBoard() {
  const board = document.createElement("div");
  board.classList.add("board");
  return board;
}

function createBoardSection(name, className, board) {
  const section = document.createElement("section");
  section.classList.add("board-section", className);

  const heading = document.createElement("h2");
  heading.textContent = name;

  const columns = document.createElement("div");
  columns.classList.add("column-labels");
  columns.setAttribute("aria-hidden", "true");

  const rows = document.createElement("div");
  rows.classList.add("row-labels");
  rows.setAttribute("aria-hidden", "true");

  for (let i = 0; i < BOARD_SIZE; i++) {
    const column = document.createElement("span");
    column.textContent = String.fromCharCode(65 + i);
    columns.appendChild(column);

    const row = document.createElement("span");
    row.textContent = i + 1;
    rows.appendChild(row);
  }

  section.append(heading, columns, rows, board);
  return section;
}

function setPhase(phase) {
  gamePhase = phase;
  container.dataset.phase = phase;
}

// A result ("miss", "hit" or "sunk") makes the message flash in its color
function setStatus(message, result) {
  const text = document.createElement("span");
  text.textContent = message;
  if (result) text.classList.add("flash", result);

  // A new element each time, so the animation starts over
  status.replaceChildren(text);
}

function renderBoard(player, human, onReset) {
  const isComputer = player.type === "computer";
  const board = isComputer ? computerContainer : playerContainer;
  const { rows, cols, grid, placements, attacks, hits, misses } =
    player.gameboard;
  const lastAttack = attacks.slice(-1);
  const isClickable = isComputer || gamePhase === "placing";

  // Cells are rebuilt on every render, so keyboard focus has to be restored
  const focused = board.contains(document.activeElement)
    ? { ...document.activeElement.dataset }
    : null;

  board.innerHTML = "";

  const shipLayer = document.createElement("div");
  shipLayer.classList.add("ship-layer");
  board.appendChild(shipLayer);

  for (const { ship, row, column, direction } of placements) {
    if (!isComputer || ship.sunk) {
      const type = ship.sunk ? "sunk" : "ship";
      drawShip(board, ship.length, row, column, direction, type);
    } else {
      drawWreckPieces(board, ship.length, row, column, direction, hits);
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = document.createElement(isClickable ? "button" : "div");
      cell.className = "grid-cell";
      cell.dataset.row = r;
      cell.dataset.col = c;

      const ship = grid[r][c];
      const isHit = hasSquare(hits, r, c);
      const isMiss = hasSquare(misses, r, c);

      if (isHit) cell.classList.add("hit");
      if (isMiss) cell.classList.add("miss");
      if (hasSquare(lastAttack, r, c)) cell.classList.add("last-attack");

      if (isClickable) {
        const result = isHit ? ", hit" : isMiss ? ", miss" : "";
        const occupied = !isComputer && ship !== null ? ", your ship" : "";
        cell.type = "button";
        cell.setAttribute(
          "aria-label",
          `${formatSquare(r, c)}${result}${occupied}`,
        );
        cell.addEventListener("click", () => {
          if (isComputer) handleAttack(player, human, r, c, onReset);
          else handlePlacementClick(player, r, c);
        });

        if (!isComputer) {
          cell.addEventListener("pointerenter", (event) => {
            if (event.pointerType === "touch") return;
            if (isAnchored) turnShipTowards(player, r, c);
            else showPreview(player, r, c);
          });
          cell.addEventListener("focus", () => {
            if (lastPointerType !== "keyboard") return;
            isAnchored = false;
            showPreview(player, r, c);
          });
        }
      }

      board.appendChild(cell);
    }
  }

  if (focused) findCell(board, focused.row, focused.col)?.focus();
  if (isComputer) renderEnemyFleet(player.gameboard.ships);
}

// Shows which ships are sunk without giving away where the others are
function renderEnemyFleet(ships) {
  const remaining = ships.filter((ship) => !ship.sunk).length;
  enemyCount.textContent =
    remaining === 0
      ? "No enemy ships left"
      : `${remaining} enemy ${remaining === 1 ? "ship" : "ships"} left`;

  const items = sortLargestFirst(ships).map((ship) => {
    const item = document.createElement("li");
    item.setAttribute(
      "aria-label",
      `${describeLength(ship.length)}, ${ship.sunk ? "sunk" : "afloat"}`,
    );
    item.appendChild(createShipShape(ship.length, ship.sunk));
    return item;
  });

  enemyFleet.replaceChildren(...items);
}

function sortLargestFirst(ships) {
  return [...ships].sort((a, b) => b.length - a.length);
}

function describeLength(length) {
  return `${length} ${length === 1 ? "square" : "squares"}`;
}

function hasSquare(squares, row, col) {
  return squares.some(([r, c]) => r === row && c === col);
}

function findCell(board, row, col) {
  return board.querySelector(`[data-row="${row}"][data-col="${col}"]`);
}

// Ships lie on a layer over the squares, positioned in tenths of the board
function drawShip(board, length, row, col, direction, type) {
  const cells = getShipCells(row, col, length, direction ?? "right");
  addToShipLayer(
    board,
    createShipArt(length, direction, type === "sunk"),
    type,
    cells.map(([r]) => r),
    cells.map(([, c]) => c),
  );
}

// A hit on an enemy ship only gives away the square that was hit
function drawWreckPieces(board, length, row, col, direction = "right", hits) {
  getShipCells(row, col, length, direction).forEach(([r, c], index) => {
    if (!hasSquare(hits, r, c)) return;
    const piece = createWreckPiece(length, direction, index);
    addToShipLayer(board, piece, "wreck-piece", [r], [c]);
  });
}

function addToShipLayer(board, art, type, rows, cols) {
  const percent = (squares) => `${(squares / BOARD_SIZE) * 100}%`;

  const ship = document.createElement("span");
  ship.classList.add("board-ship", type);
  ship.style.top = percent(Math.min(...rows));
  ship.style.left = percent(Math.min(...cols));
  ship.style.height = percent(new Set(rows).size);
  ship.style.width = percent(new Set(cols).size);
  ship.appendChild(art);

  board.querySelector(".ship-layer").appendChild(ship);
}

function handleAttack(computer, human, row, col, onReset) {
  if (gamePhase !== "playing") return;

  const { repeated, winner } = playRound(human, computer, row, col);
  const square = formatSquare(row, col);

  if (repeated) {
    return setStatus(`You already attacked ${square}. Choose another square.`);
  }

  if (winner) setPhase("over");

  renderBoard(computer, human, onReset);
  if (winner !== "human") renderBoard(human);

  if (winner) {
    setStatus(winner === "human" ? "You won." : "You lost.");
    return displayReset(winner, onReset);
  }

  const ship = computer.gameboard.findShip(row, col);
  const result = !ship ? "miss" : ship.sunk ? "sunk" : "hit";
  setStatus(
    `You ${describeLastAttack(computer)}. The enemy ${describeLastAttack(human)}.`,
    result,
  );
}

function describeLastAttack(target) {
  const { attacks } = target.gameboard;
  const [row, col] = attacks[attacks.length - 1];
  const ship = target.gameboard.findShip(row, col);
  const square = formatSquare(row, col);

  if (!ship) return `missed at ${square}`;
  return ship.sunk ? `sank a ship at ${square}` : `hit ${square}`;
}

function displayReset(winner, onReset) {
  const hasWon = winner === "human";

  const dialog = document.createElement("dialog");
  dialog.classList.add("dialog");
  dialog.setAttribute("aria-labelledby", "result-title");

  const resultTitle = document.createElement("h2");
  resultTitle.id = "result-title";
  resultTitle.textContent = hasWon ? "You won" : "You lost";

  const resultPhrase = document.createElement("p");
  resultPhrase.textContent = hasWon
    ? "You sank every enemy ship."
    : "The enemy sank your whole fleet.";

  const restart = () => {
    dialog.remove();
    playAgainButton.remove();
    onReset();
  };

  // Esc closes the dialog, so the side panel also needs a way to restart
  const playAgainButton = createButton("Play again", "primary-button", restart);
  playAgainButton.classList.add("play-again");

  dialog.append(
    resultTitle,
    resultPhrase,
    createButton("Play again", "primary-button", restart),
  );
  container.append(playAgainButton, dialog);
  dialog.showModal();
}

function displayWelcome(ships) {
  const dialog = document.createElement("dialog");
  dialog.classList.add("dialog", "welcome-dialog");
  dialog.setAttribute("aria-labelledby", "welcome-title");

  const heading = document.createElement("h2");
  heading.id = "welcome-title";
  heading.textContent = "Welcome";

  const instructions = document.createElement("p");
  instructions.textContent = `Place all ${ships.length} ships on your board. The battle starts when the whole fleet is in position.`;

  const fleetList = document.createElement("ul");
  fleetList.classList.add("fleet-list");

  // One row per ship size, largest first
  const lengths = [...new Set(ships.map((ship) => ship.length))];
  lengths.sort((a, b) => b - a);
  let order = 0;

  for (const length of lengths) {
    const count = ships.filter((ship) => ship.length === length).length;

    const label = document.createElement("span");
    label.textContent = `${count} ${count === 1 ? "ship" : "ships"} of ${describeLength(length)}`;

    const shapes = document.createElement("div");
    shapes.classList.add("fleet-shapes");

    for (let i = 0; i < count; i++) {
      const shape = createShipShape(length);
      // Each ship sails in a little after the previous one
      shape.style.setProperty("--order", order++);
      shapes.appendChild(shape);
    }

    const row = document.createElement("li");
    row.append(label, shapes);
    fleetList.appendChild(row);
  }

  dialog.append(
    heading,
    instructions,
    fleetList,
    createButton("Place ships", "primary-button", () => dialog.close()),
  );
  // Also runs when the dialog is closed with Esc
  dialog.addEventListener("close", () => dialog.remove());

  container.appendChild(dialog);
  dialog.showModal();
}

function displayStart() {
  const dialog = document.createElement("dialog");
  dialog.classList.add("dialog");
  dialog.setAttribute("aria-labelledby", "start-title");

  const heading = document.createElement("h2");
  heading.id = "start-title";
  heading.textContent = "Fleet ready";

  const phrase = document.createElement("p");
  phrase.textContent = "All your ships are in position.";

  dialog.append(
    heading,
    phrase,
    createButton("Start game", "primary-button", () => {
      dialog.close();
      startButton.click();
    }),
  );
  dialog.addEventListener("close", () => dialog.remove());

  container.appendChild(dialog);
  dialog.showModal();
}

function displayPlacement(player, ships) {
  setPhase("placing");
  renderBoard(player);

  shipsContainer = document.createElement("div");
  shipsContainer.classList.add("ships-container");
  shipsContainer.setAttribute("role", "group");
  shipsContainer.setAttribute("aria-label", "Ships to place");

  for (const ship of sortLargestFirst(ships)) {
    shipsContainer.appendChild(createShipButton(ship));
  }

  rotateButton = createButton("Rotate", "secondary-button", () => {
    const next = (DIRECTIONS.indexOf(direction) + 1) % DIRECTIONS.length;
    direction = DIRECTIONS[next];

    if (previewOrigin) {
      const { row, col } = previewOrigin;
      showPreview(player, row, col);
      confirmButton.disabled = !canPlaceSelectedShip(player, row, col);
    }
  });

  confirmButton = createButton("Confirm", "primary-button", () => {
    const { row, col } = previewOrigin;
    placeSelectedShip(player, row, col);
  });

  // Stays beside the board in case the start dialog is closed with Esc
  startButton = createButton("Start game", "primary-button", () => {
    setPhase("playing");
    renderBoard(player);
    setStatus("Choose a square to attack.");
  });

  rotateButton.classList.add("rotate-button");

  const buttons = document.createElement("div");
  buttons.classList.add("tray-buttons");
  buttons.append(rotateButton, confirmButton, startButton);

  fleetTray.replaceChildren(shipsContainer, buttons);

  direction = "right";
  selectNextShip(ships.length);
}

function createButton(text, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.classList.add(className);
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

function createShipShape(length, isSunk = false) {
  const shape = document.createElement("span");
  shape.classList.add("ship-shape");
  shape.style.setProperty("--length", length);
  shape.classList.toggle("sunk", isSunk);
  shape.appendChild(createShipArt(length, "right", isSunk));
  return shape;
}

function createShipButton(ship) {
  const button = document.createElement("button");
  button.type = "button";
  button.classList.add("ship-button");
  button.setAttribute("aria-pressed", "false");
  button.setAttribute("aria-label", `Ship, ${describeLength(ship.length)}`);

  button.appendChild(createShipShape(ship.length));

  button.addEventListener("click", () => {
    selectShip(ship, button);
    setStatus("Choose a square for this ship.");
  });
  shipByButton.set(button, ship);

  return button;
}

function selectShip(ship, button) {
  clearPreview();
  if (selectedShipEl) selectedShipEl.setAttribute("aria-pressed", "false");

  selectedShip = ship;
  selectedShipEl = button;
  button.setAttribute("aria-pressed", "true");
  rotateButton.hidden = ship.length === 1;
}

// Keeps the player going from one ship to the next until none is left
function selectNextShip(fleetSize) {
  const remaining = shipsContainer.children.length;
  const isFleetPlaced = remaining === 0;

  startButton.hidden = !isFleetPlaced;
  shipsContainer.hidden = isFleetPlaced;

  if (isFleetPlaced) {
    clearPreview();
    selectedShip = null;
    selectedShipEl = null;
    rotateButton.hidden = true;
    setStatus("All ships are in position.");
    return displayStart();
  }

  const button = shipsContainer.firstElementChild;
  selectShip(shipByButton.get(button), button);
  setStatus(
    `Ship ${fleetSize - remaining + 1} of ${fleetSize}. Choose a square.`,
  );
}

function canPlaceSelectedShip(player, row, col) {
  const cells = getShipCells(row, col, selectedShip.length, direction);
  return isValidPlacement(player.gameboard, cells);
}

function removePreviewShip() {
  playerContainer.querySelector(".preview, .preview-invalid")?.remove();
}

function clearPreview() {
  removePreviewShip();
  previewOrigin = null;
  isAnchored = false;
  confirmButton.hidden = true;
}

function showPreview(player, row, col) {
  if (!selectedShip) return;

  removePreviewShip();
  previewOrigin = { row, col };
  const type = canPlaceSelectedShip(player, row, col)
    ? "preview"
    : "preview-invalid";
  drawSelectedShip(row, col, type);
  playerContainer.classList.toggle("anchored", isAnchored);
}

function anchorShip(player, row, col) {
  // Starts in a direction that fits, so the second click is always possible
  const firstDirection = direction;
  const fittingDirection = [firstDirection, ...DIRECTIONS].find((option) => {
    direction = option;
    return canPlaceSelectedShip(player, row, col);
  });

  if (!fittingDirection) {
    direction = firstDirection;
    return setStatus(
      `The ship doesn't fit at ${formatSquare(row, col)}. Choose another square.`,
    );
  }

  isAnchored = true;
  showPreview(player, row, col);
  setStatus("Move the mouse to turn the ship, then click to place it.");
}

function turnShipTowards(player, row, col) {
  const origin = previewOrigin;
  direction =
    getDirectionTowards(origin.row, origin.col, row, col) ?? direction;
  showPreview(player, origin.row, origin.col);
}

function drawSelectedShip(row, col, type) {
  drawShip(playerContainer, selectedShip.length, row, col, direction, type);
}

function handlePlacementClick(player, row, col) {
  if (!selectedShip) return;

  if (lastPointerType === "touch" && selectedShip.length > 1) {
    showPreview(player, row, col);
    confirmButton.hidden = false;
    confirmButton.disabled = !canPlaceSelectedShip(player, row, col);
    setStatus("Rotate the ship or confirm.");
    return;
  }

  // The second click can land on any square: the ship stays where it was fixed
  if (isAnchored) {
    return placeSelectedShip(player, previewOrigin.row, previewOrigin.col);
  }

  // The keyboard turns the ship with R, so Enter places it right away
  if (lastPointerType !== "keyboard" && selectedShip.length > 1) {
    return anchorShip(player, row, col);
  }

  placeSelectedShip(player, row, col);
}

function placeSelectedShip(player, row, col) {
  const placed = player.gameboard.placeShip(selectedShip, row, col, direction);

  if (placed === null && isAnchored) {
    return setStatus("The ship doesn't fit that way. Turn it and click again.");
  }

  if (placed === null) {
    const advice =
      selectedShip.length === 1
        ? "Choose another square."
        : "Rotate it or choose another square.";
    return setStatus(
      `The ship doesn't fit at ${formatSquare(row, col)}. ${advice}`,
    );
  }

  // Drawn in place instead of re-rendering, so the hover state stays put
  clearPreview();
  drawSelectedShip(row, col, "ship");
  for (const [r, c] of getShipCells(row, col, placed.length, direction)) {
    findCell(playerContainer, r, c).setAttribute(
      "aria-label",
      `${formatSquare(r, c)}, your ship`,
    );
  }

  const fleetSize =
    player.gameboard.ships.length + shipsContainer.children.length - 1;
  selectedShipEl.remove();
  selectNextShip(fleetSize);
}

export { renderBoard, displayPlacement, displayWelcome };
