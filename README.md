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
### Implementation Plan

The ChessMaster website was developed in the following steps:

1. Created the basic website structure using HTML.
2. Designed the website layout and appearance using CSS.
3. Added chessboard interactions and game controls using JavaScript.
4. Created three chess puzzles with scoring.
5. Added six chess lessons and saved lesson progress using LocalStorage.
6. Built the London System Opening Trainer.
7. Uploaded the source code to GitHub.
8. Deployed the website using GitHub Pages.
9. Tested the website features to make sure they worked correctly.
### Reviewed Diff

The following changes were reviewed during development:

- Added the ChessMaster dashboard and website layout.
- Added the interactive chessboard and game controls.
- Added chess puzzles with scoring and reset functionality.
- Added six chess lessons with LocalStorage progress tracking.
- Added the London System Opening Trainer.
- Fixed the CSS file path to make the website design display correctly on GitHub Pages.
- Fixed the JavaScript file path so chess pieces and website functions load correctly.

All main website features were checked after deployment.
### Actual Test Results

The deployed ChessMaster website was manually tested.

| Test | Result |
|---|---|
| Website loads successfully | PASS |
| CSS design displays correctly | PASS |
| Chess pieces appear on the board | PASS |
| New Game button works | PASS |
| Undo button works | PASS |
| Chess puzzles work | PASS |
| Puzzle scoring works | PASS |
| Six chess lessons work | PASS |
| Lesson progress saves after refresh | PASS |
| London System Opening Trainer works | PASS |

**Overall Result:** PASS

All listed features were confirmed working after deployment on GitHub Pages.
### Operations Handoff

**Project:** ChessMaster

**Deployed Website:** https://felix4t.github.io/ChessMaster/

**Owner:** Project Developer (Student)

**How to Operate:**
1. Open the deployed website using the URL above.
2. Use the chessboard to play chess.
3. Use the Puzzles section to practice chess puzzles.
4. Use the Lessons section to learn chess.
5. Use the Opening Trainer to practice the London System.

**Recovery Step:**
If the website does not load or its design or features stop working:
1. Check the GitHub repository for incorrect or missing files.
2. Check the HTML file paths for CSS and JavaScript.
3. Fix the issue in the local project.
4. Upload the corrected files to GitHub and commit the changes.
5. Wait for GitHub Pages to deploy the updated website.
6. Refresh the website and test the features again.

**Responsible Owner:** Project Developer (Student) is responsible for maintaining the source code, checking errors, and restoring the website if problems occur.
