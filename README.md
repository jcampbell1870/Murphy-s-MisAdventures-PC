# Murphy's MisAdventures

A cheerful, 2D kindness mystery for Windows PCs. Follow clues, explore colorful places, and help Murphy and friends practice sharing and caring.

## Play

Open `index.html` in a modern browser, or serve this folder locally:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. The game is keyboard- and touch-friendly and works offline after its first visit when served over HTTPS or localhost.

## Windows Store packaging

This is a static Progressive Web App. To prepare a Store package, publish the folder to an HTTPS host, then use [PWABuilder](https://www.pwabuilder.com/) to generate a Windows MSIX package. Review the generated package's identity, publisher, and visual assets in Partner Center before submission. Store certification and submission are completed through the publisher's Partner Center account.

## Project files

- `index.html` — accessible game interface
- `styles.css` — responsive, colorful game presentation
- `game.js` — case progression and interactions
- `manifest.webmanifest` — installable app metadata
- `service-worker.js` — offline asset cache
- `icon.svg` — app icon
