# Baseline Mindset tools

Web tools for baselinemindset.ca, hosted on GitHub Pages and maintained with Claude.

- `ppb/` · Process Point Board. The Systeme lesson loads `ppb/loader.js`, which pulls in `ppb/board.html`.
- `home/` · Home page. The Systeme Home step loads `home/loader.js`, which pulls in `home/home.html`.
- `attendance/` · Royals HPP Wednesday attendance. Data and emails run from a script inside the roster Google Sheet.
- `168/` · The 168 weekly time tracker for players: holiday break, January to March, and an example week (Marcus). Saves on each phone; players email their results.
- `games/` · Session games. `games/can-or-cant.html` is the Can or Can't sort from Core 4 Week 5.
  `games/eyes-on-it/` · Eyes on It focus game, full screen at baselinemindset.ca/eyes-on-it (Systeme footer loads `games/eyes-on-it/loader.js`).
- `cards/` · Free downloads. `parent-reset-card.pdf` (one card, front and back) and `parent-reset-card-phone.png` are linked from the Systeme parent card download page, so replacing a file here updates the download.
- `core4/` · Core 4 sales page (coachkrismpm7.systeme.io/core4). Systeme holds only a one-line script that loads `core4/loader.js`, which pulls in `core4.html`.

## show/
Baseline HQ: the interactive screen for online sessions (OBS). `show/` = practice page, `screen.html` = OBS browser source, `control.html` = OBS dock.
