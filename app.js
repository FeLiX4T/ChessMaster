import { Chess } from "https://cdn.jsdelivr.net/npm/chess.js@1.4.0/dist/esm/chess.js";

const game = new Chess();
const board = document.querySelector("#board");
const status = document.querySelector("#status");
const moveList = document.querySelector("#move-list");
const moveCount = document.querySelector("#move-count");
const turnLabel = document.querySelector("#turn-label");
const undoButton = document.querySelector("#undo");
let selectedSquare = null;
let legalTargets = [];

const files = "abcdefgh";
const openingPieceSymbols = {
  wk:"♔", wq:"♕", wr:"♖", wb:"♗", wn:"♘", wp:"♙",
  bk:"♚", bq:"♛", br:"♜", bb:"♝", bn:"♞", bp:"♟"
};

function render() {
  board.innerHTML = "";
  const position = game.board();
  position.forEach((row, rowIndex) => {
    row.forEach((piece, colIndex) => {
      const squareName = files[colIndex] + (8 - rowIndex);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "square " + ((rowIndex + colIndex) % 2 ? "dark" : "light");
      button.setAttribute("aria-label", squareName);
      if (selectedSquare === squareName) button.classList.add("selected");
      if (legalTargets.includes(squareName)) {
        button.classList.add(piece ? "capture" : "legal");
      }
      if (piece) button.textContent = openingPieceSymbols[piece.color + piece.type];
      button.addEventListener("click", () => handleSquareClick(squareName));
      board.appendChild(button);
    });
  });
  renderInfo();
}

function handleSquareClick(square) {
  if (selectedSquare && legalTargets.includes(square)) {
    try {
      game.move({ from: selectedSquare, to: square, promotion: "q" });
    } catch (error) {
      // An invalid move is ignored; the player can select another square.
    }
    selectedSquare = null;
    legalTargets = [];
    render();
    return;
  }

  const piece = game.get(square);
  if (piece && piece.color === game.turn()) {
    selectedSquare = square;
    legalTargets = game.moves({ square, verbose: true }).map(move => move.to);
  } else {
    selectedSquare = null;
    legalTargets = [];
  }
  render();
}

function renderInfo() {
  const history = game.history();
  moveCount.textContent = history.length;
  turnLabel.textContent = game.turn() === "w" ? "White" : "Black";
  undoButton.disabled = history.length === 0;

  if (game.isCheckmate()) status.textContent = "Checkmate!";
  else if (game.isDraw()) status.textContent = "Draw game";
  else if (game.isCheck()) status.textContent = (game.turn() === "w" ? "White" : "Black") + " is in check";
  else status.textContent = (game.turn() === "w" ? "White" : "Black") + " to move";

  moveList.innerHTML = "";
  if (history.length === 0) {
    const item = document.createElement("li");
    item.className = "empty";
    item.textContent = "Your moves will appear here.";
    moveList.appendChild(item);
  } else {
    for (let i = 0; i < history.length; i += 2) {
      const item = document.createElement("li");
      item.textContent = `${Math.floor(i / 2) + 1}. ${history[i]}${history[i + 1] ? "  " + history[i + 1] : ""}`;
      moveList.appendChild(item);
    }
  }
}

document.querySelector("#undo").addEventListener("click", () => {
  game.undo();
  selectedSquare = null;
  legalTargets = [];
  render();
});

document.querySelector("#restart").addEventListener("click", () => {
  game.reset();
  selectedSquare = null;
  legalTargets = [];
  render();
});

render();
//  // CHESSMASTER OPENING TRAINER

const openingBoard =
  document.querySelector("#opening-board");

const openingStatus =
  document.querySelector("#opening-status");

const openingMoveDisplay =
  document.querySelector("#opening-move");

const openingExplanation =
  document.querySelector("#opening-explanation");

const openingSymbols = {
  r: "♜", n: "♞", b: "♝", q: "♛",
  k: "♚", p: "♟",
  R: "♖", N: "♘", B: "♗",
  Q: "♕", K: "♔", P: "♙"
};

const startingPosition = [
  ["r","n","b","q","k","b","n","r"],
  ["p","p","p","p","p","p","p","p"],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["P","P","P","P","P","P","P","P"],
  ["R","N","B","Q","K","B","N","R"]
];

const openingMoves = [
  {
    from: [6,3],
    to: [4,3],
    text: "White plays d4 to control the center."
  },
  {
    from: [1,3],
    to: [3,3],
    text: "Black responds with d5."
  },
  {
    from: [7,2],
    to: [4,5],
    text: "White develops the bishop to f4."
  },
  {
    from: [0,6],
    to: [2,5],
    text: "Black develops the knight to f6."
  },
  {
    from: [6,4],
    to: [5,4],
    text: "White plays e3."
  },
  {
    from: [1,4],
    to: [2,4],
    text: "Black plays e6."
  }
];

let openingStep = 0;

function renderOpeningBoard() {

  openingBoard.innerHTML = "";

  const board = startingPosition.map(row => [...row]);

  for (let i = 0; i < openingStep; i++) {

    const move = openingMoves[i];

    const piece = board[move.from[0]][move.from[1]];

    board[move.from[0]][move.from[1]] = "";

    board[move.to[0]][move.to[1]] = piece;

  }

  board.forEach((row, r) => {

    row.forEach((piece, c) => {

      const square = document.createElement("div");

      square.className =
        "square " +
        ((r + c) % 2 === 0 ? "light" : "dark");

      if (piece) {
        square.textContent = openingSymbols[piece];
      }

      openingBoard.appendChild(square);

    });

  });

}

function updateOpening() {

  renderOpeningBoard();

  openingMoveDisplay.textContent =
    `${openingStep} / ${openingMoves.length}`;

  if (openingStep === 0) {

    openingStatus.textContent = "Ready to begin!";

    openingExplanation.textContent =
      "Press Next Move to start the London System.";

  } else {

    openingStatus.textContent =
      `Move ${openingStep} completed`;

    openingExplanation.textContent =
      openingMoves[openingStep - 1].text;

  }

}

document.querySelector("#opening-next")
  .addEventListener("click", () => {

    if (openingStep < openingMoves.length) {
      openingStep++;
      updateOpening();
    }

  });

document.querySelector("#opening-prev")
  .addEventListener("click", () => {

    if (openingStep > 0) {
      openingStep--;
      updateOpening();
    }

  });

document.querySelector("#opening-reset")
  .addEventListener("click", () => {

    openingStep = 0;
    updateOpening();

  });

updateOpening();

// CHESSMASTER PUZZLE SYSTEM

const puzzleGame = new Chess();

const puzzles = [
  {
    fen: "4k3/8/8/3q4/8/8/8/3RK2R w - - 0 1",
    from: "d1",
    to: "d5",
    message: "Correct! Excellent move. You won the queen!"
  },
  {
    fen: "4k3/8/8/8/8/8/4q3/3RK2R w - - 0 1",
    from: "e1",
    to: "e2",
    message: "Correct! You found the winning move!"
  },
  {
    fen: "4k3/8/8/8/8/8/4q3/4K2R w - - 0 1",
    from: "e1",
    to: "e2",
    message: "Correct! Great move!"
  }
];

let currentPuzzle = 0;
let puzzleSelected = null;
let puzzleTargets = [];
let puzzlePoints = 0;
let puzzleSolved = false;

const puzzleBoard = document.querySelector("#puzzle-board");
const puzzleStatus = document.querySelector("#puzzle-status");
const puzzleScore = document.querySelector("#puzzle-score");
const puzzleNext = document.querySelector("#puzzle-next");

function loadPuzzle() {
  const puzzle = puzzles[currentPuzzle];

  puzzleGame.load(puzzle.fen);

  puzzleSelected = null;
  puzzleTargets = [];
  puzzleSolved = false;

  puzzleStatus.textContent =
    `Puzzle ${currentPuzzle + 1}: Find the winning move!`;

  puzzleNext.disabled = true;

  renderPuzzle();
}

function renderPuzzle() {
  puzzleBoard.innerHTML = "";

  const position = puzzleGame.board();

  position.forEach((row, r) => {
    row.forEach((piece, c) => {
      const square = "abcdefgh"[c] + (8 - r);
      const button = document.createElement("button");

      button.className =
        "square " + ((r + c) % 2 ? "dark" : "light");

      if (puzzleSelected === square) {
        button.classList.add("selected");
      }

      if (puzzleTargets.includes(square)) {
        button.classList.add(piece ? "capture" : "legal");
      }

      if (piece) {
        button.textContent =
          openingPieceSymbols[piece.color + piece.type];
      }

      button.addEventListener("click", () => {
        puzzleClick(square);
      });

      puzzleBoard.appendChild(button);
    });
  });
}

function puzzleClick(square) {
  if (puzzleSolved) return;

  if (puzzleSelected && puzzleTargets.includes(square)) {
    const move = puzzleGame.move({
      from: puzzleSelected,
      to: square,
      promotion: "q"
    });

    if (!move) return;

    const puzzle = puzzles[currentPuzzle];

    if (move.from === puzzle.from && move.to === puzzle.to) {
      puzzleSolved = true;
      puzzlePoints++;

      puzzleScore.textContent = puzzlePoints;
      puzzleStatus.textContent = puzzle.message;

      puzzleNext.disabled = false;
    } else {
      puzzleGame.undo();

      puzzleStatus.textContent = "Not quite! Try again.";
    }

    puzzleSelected = null;
    puzzleTargets = [];

    renderPuzzle();
    return;
  }

  const piece = puzzleGame.get(square);

  if (piece && piece.color === puzzleGame.turn()) {
    puzzleSelected = square;

    puzzleTargets = puzzleGame
      .moves({ square, verbose: true })
      .map(move => move.to);
  } else {
    puzzleSelected = null;
    puzzleTargets = [];
  }

  renderPuzzle();
}

document.querySelector("#puzzle-reset")
  .addEventListener("click", () => {
    loadPuzzle();
  });

puzzleNext.addEventListener("click", () => {
  if (currentPuzzle < puzzles.length - 1) {
    currentPuzzle++;
    loadPuzzle();
  } else {
    puzzleStatus.textContent =
      "Congratulations! You completed all puzzles!";

    puzzleNext.disabled = true;
  }
});

loadPuzzle();
// CHESSMASTER LESSON SYSTEM

const lessons = [
  {
    title: "Chess Pieces",
    icon: "♟",
    description: "Learn all six chess pieces.",
    content: `
      <h2>Chess Pieces</h2>
      <p>There are six types of chess pieces.</p>
      <p>♔ King - Moves one square in any direction.</p>
      <p>♕ Queen - Moves horizontally, vertically and diagonally.</p>
      <p>♖ Rook - Moves horizontally and vertically.</p>
      <p>♗ Bishop - Moves diagonally.</p>
      <p>♘ Knight - Moves in an L shape.</p>
      <p>♙ Pawn - Moves forward and captures diagonally.</p>
    `
  },
  {
    title: "Basic Rules",
    icon: "📖",
    description: "Understand how chess works.",
    content: `
      <h2>Basic Chess Rules</h2>
      <p>Chess is played between two players.</p>
      <p>White moves first.</p>
      <p>Players take turns moving one piece.</p>
      <p>The goal is to checkmate the opponent's king.</p>
      <p>You cannot make a move that leaves your king in check.</p>
    `
  },
  {
    title: "Check & Checkmate",
    icon: "♚",
    description: "Learn how to attack and defend.",
    content: `
      <h2>Check & Checkmate</h2>
      <p>Check means your king is under attack.</p>
      <p>You must get your king out of danger.</p>
      <p>Checkmate means your king is in check and cannot escape.</p>
      <p>Checkmate ends the game.</p>
    `
  },
  {
    title: "Opening Principles",
    icon: "🏰",
    description: "Learn how to start a game.",
    content: `
      <h2>Opening Principles</h2>
      <p>1. Control the center.</p>
      <p>2. Develop your knights and bishops.</p>
      <p>3. Castle to protect your king.</p>
      <p>4. Avoid moving the same piece repeatedly without a reason.</p>
      <p>5. Don't bring your queen out too early.</p>
    `
  },
  {
    title: "London System",
    icon: "♕",
    description: "Learn a popular chess opening.",
    content: `
      <h2>London System</h2>
      <p>The London System is a chess opening for White.</p>
      <p>A common setup is:</p>
      <p>1. d4</p>
      <p>2. Bf4</p>
      <p>3. e3</p>
      <p>4. Nf3</p>
      <p>5. Bd3</p>
      <p>6. O-O</p>
      <p>Focus on developing pieces and controlling the center.</p>
    `
  },
  {
    title: "Chess Tactics",
    icon: "⚔️",
    description: "Discover important tactical ideas.",
    content: `
      <h2>Chess Tactics</h2>
      <p>Learn these important tactical ideas:</p>
      <p>Fork - One piece attacks two or more targets.</p>
      <p>Pin - A piece cannot move without exposing a more valuable piece.</p>
      <p>Skewer - An attack on a valuable piece that exposes another piece behind it.</p>
      <p>Discovered Attack - Moving one piece reveals an attack from another.</p>
    `
  }
];

let completedLessons = new Set(
  JSON.parse(
    localStorage.getItem("chessmasterCompletedLessons") || "[]"
  )
);

const lessonsGrid = document.querySelector("#lessons-grid");
const lessonView = document.querySelector("#lesson-view");
const lessonProgress = document.querySelector("#lesson-progress");

function renderLessons() {

  lessonsGrid.innerHTML = "";

  lessons.forEach((lesson, index) => {

    const card = document.createElement("div");

    card.className = "lesson-card";

    if (completedLessons.has(index)) {
      card.classList.add("completed");
    }

    card.innerHTML = `
      <div style="font-size:35px">${lesson.icon}</div>
      <h3>${lesson.title}</h3>
      <p>${lesson.description}</p>
      <button type="button">
        ${completedLessons.has(index) ? "Completed ✓" : "Start Lesson"}
      </button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      openLesson(index);
    });

    lessonsGrid.appendChild(card);

  });

  lessonProgress.textContent =
    `${completedLessons.size} / ${lessons.length}`;
}

function openLesson(index) {

  const lesson = lessons[index];

  lessonView.innerHTML = `
    ${lesson.content}

    <button id="complete-lesson">
      ${completedLessons.has(index)
        ? "Completed ✓"
        : "Mark as Completed"}
    </button>
  `;

  document.querySelector("#complete-lesson")
    .addEventListener("click", () => {

      completedLessons.add(index);

localStorage.setItem(
  "chessmasterCompletedLessons",
  JSON.stringify([...completedLessons])
);

renderLessons();
openLesson(index);

    });

  lessonView.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

renderLessons();