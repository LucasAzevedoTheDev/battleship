import "./styles.css";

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

