import ship1 from "./images/ship-1.png";
import ship2 from "./images/ship-2.png";
import ship3 from "./images/ship-3.png";
import ship4 from "./images/ship-4.png";
import wreck1 from "./images/wreck-1.png";
import wreck2 from "./images/wreck-2.png";
import wreck3 from "./images/wreck-3.png";
import wreck4 from "./images/wreck-4.png";

const SHIPS = { 1: ship1, 2: ship2, 3: ship3, 4: ship4 };
const WRECKS = { 1: wreck1, 2: wreck2, 3: wreck3, 4: wreck4 };

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const SQUARE = 48; // Sprite pixels per board square

// The sprites point down, so the other directions turn the image
function createShipArt(length, direction = "right", isSunk = false) {
  const size = length * SQUARE;
  const isVertical = direction === "up" || direction === "down";
  const turn = {
    down: "",
    up: `rotate(180 ${SQUARE / 2} ${size / 2})`,
    right: `translate(0 ${SQUARE}) rotate(-90)`,
    left: `translate(${size} 0) rotate(90)`,
  }[direction];

  const image = document.createElementNS(SVG_NAMESPACE, "image");
  image.setAttribute("href", isSunk ? WRECKS[length] : SHIPS[length]);
  image.setAttribute("width", SQUARE);
  image.setAttribute("height", size);
  image.setAttribute("transform", turn);

  const svg = document.createElementNS(SVG_NAMESPACE, "svg");
  svg.classList.add("ship-art");
  svg.setAttribute(
    "viewBox",
    isVertical ? `0 0 ${SQUARE} ${size}` : `0 0 ${size} ${SQUARE}`,
  );
  svg.setAttribute("aria-hidden", "true");
  svg.appendChild(image);
  return svg;
}

// The part of the wreck that lies on one square, counted from the stern
function createWreckPiece(length, direction, index) {
  const pointsBack = direction === "up" || direction === "left";
  const offset = (pointsBack ? length - 1 - index : index) * SQUARE;
  const isVertical = direction === "up" || direction === "down";

  const svg = createShipArt(length, direction, true);
  svg.setAttribute(
    "viewBox",
    `${isVertical ? 0 : offset} ${isVertical ? offset : 0} ${SQUARE} ${SQUARE}`,
  );
  return svg;
}

export { createShipArt, createWreckPiece };
