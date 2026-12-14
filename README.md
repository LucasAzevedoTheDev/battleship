# 🏴‍☠️ Battleship

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Webpack](https://img.shields.io/badge/Webpack-8DD6F9?style=flat&logo=webpack&logoColor=black)
![Jest](https://img.shields.io/badge/Jest-C21325?style=flat&logo=jest&logoColor=white)

A pirate-themed Battleship game against the computer, built with Vanilla JavaScript, HTML, and CSS. This project is part of [The Odin Project's](https://www.theodinproject.com/) JavaScript curriculum, focused on test-driven development and keeping the game logic separate from the DOM.

🔗 [Live Demo](https://lucasazevedothedev.github.io/battleship/)

![App screenshot](screenshot.jpg)

## Features

- **Interactive Ship Placement:** The first click sets a ship down, moving the mouse turns it, and the second click places it. A live preview shows whether it fits.
- **Mouse, Touch, and Keyboard:** Touch screens get a tap preview with Rotate and Confirm buttons. On the keyboard, `R` rotates a ship and `Enter` places it.
- **Computer Opponent:** The computer places its 10 ships at random and answers every attack with one of its own, never attacking the same square twice.
- **Broken Ships:** Each hit on an enemy ship reveals the wrecked piece on that square.
- **Enemy Fleet List:** Shows which enemy ships are already sunk and how many are left.
- **Turn Messages:** A line above the board reports both attacks and flashes blue for a miss, red for a hit, and gold for a sunk ship.
- **Win, Lose, and Play Again:** A dialog announces the result and starts a new match without reloading the page.
- **Responsive Pixel Art UI:** The large board stays in the center of the screen, and everything stacks in one column on phones.

## Key Learnings

- **Test-Driven Development:** Building `Ship`, `Gameboard`, and `Player` together with their Jest tests, including edge cases like overlapping ships, placements outside the board, and repeated attacks.
- **Separating Logic from the DOM:** Keeping the rules in `game.js` and the classes in `factory/`, so they can be tested without a browser, while `ui.js` only renders and listens for events.
- **Classes & Object References:** Storing the same `Ship` object in every grid cell it covers, so a hit on any square reaches the right ship.
- **Pure Helper Functions:** Extracting small functions such as `getShipCells` and `isValidPlacement`, shared by the player's preview and the computer's random placement.
- **Managing Game Phases:** Tracking whether the player is placing ships, playing, or done, and mirroring it in a `data-phase` attribute that CSS Grid uses to lay out each screen.
- **Pointer Events:** Using `pointerType` to tell mouse and touch apart and give each one its own placement flow.
- **Accessibility:** Using real buttons for the squares, native `<dialog>` elements, a `role="status"` line, and `prefers-reduced-motion`.

## How to Run Locally

```bash
git clone https://github.com/LucasAzevedoTheDev/battleship.git
cd battleship
npm install
npm run dev
```

The game opens in your browser at `http://localhost:8080`. To run the tests, use `npm test`.

## Credits

Ships and shot effects from [Scallywag - Ships](https://foozlecc.itch.io/scallywag-ships), drawn by Pixel Carvel and distributed by Foozle (CC0).

---

Developed by [Lucas Azevedo](https://github.com/LucasAzevedoTheDev)
