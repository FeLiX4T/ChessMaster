# ChessMaster

A beginner-friendly chess training website.

## Current features
- Responsive dashboard
- Interactive chessboard
- Legal chess moves powered by chess.js
- Move history
- Undo and restart controls
- Check and checkmate status

## Run locally
1. Open this folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

The chess rules library is loaded from esm.sh, so an internet connection is required.

## Planned features
- Chess puzzles
- Beginner lessons and opening guides
- Progress tracking
- Computer opponent
- Deployment and GitHub history
### Architecture Decision

ChessMaster uses a simple front-end web architecture built with HTML, CSS, and JavaScript.

- HTML provides the website structure.
- CSS handles the design and layout.
- JavaScript controls chessboard interactions, puzzles, lessons, and the opening trainer.
- LocalStorage saves lesson progress in the browser.
- GitHub stores the source code and commit history.
- GitHub Pages hosts the deployed website.

This architecture was selected because it is simple, free to host, and suitable for a school assignment. A backend server or database is not required for this project.
