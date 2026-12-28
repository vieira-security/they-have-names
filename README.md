<p align="center"><img src="docs/banner.png" alt="They Have Names: click until it asks for labor rights" width="840"></p>

# They Have Names

A pixel art idle clicker. You tap a potato, hire more potatoes, and at some point the workforce has demands.

**[Play it in your browser](https://vieira-security.github.io/they-have-names/en/)**, on a phone or computer. It is free, needs no account and also works offline.

| Hire some help | They go on strike | Be born again |
|:---:|:---:|:---:|
| <img src="docs/shop.png" width="250" alt="Shop with generators"> | <img src="docs/strike.png" width="250" alt="General potato strike"> | <img src="docs/tree.png" width="250" alt="Seed tree with 60 powers"> |

## What is inside

- 14 generators, 169 upgrades, 8 eras and an ending
- A seed tree with 60 permanent powers, picked every time you start over
- Strikes, unions, a president, pests and a French chef
- 68 achievements, some of them unreasonable
- English and Portuguese, installable as an app, progress kept in the browser with a backup code

## How it is built

JavaScript and TypeScript, Canvas 2D and Web Audio. No engine, no framework and no runtime dependency: the whole game is one HTML file plus a few images. That keeps it light on cheap phones and easy to upload to any game portal.

```
src/page.html        page skeleton
src/styles/          CSS, loaded in order
src/core/            prices, seeds and mood as pure TypeScript functions
src/js/order.json    order in which the scripts are joined
src/js/content/      generators, upgrades, tree, achievements: balance lives here
src/js/state/        save data, production and cost formulas
src/js/systems/      actions, backup, strikes, expeditions, main loop
src/js/ui/           screens, stage, field animations
src/js/art/          palette and sprites
src/i18n/en.json     English text; the build fails if a line is missing
public/              images, music, manifests, service worker
tests/unit/          Vitest tests for src/core
tests/               Playwright tests that play the game
scripts/             build, test server, pacing simulator
tools/               icon sheet cutter and sprite encoder (Python)
```

The scripts share one scope on purpose, so a file can use what an earlier one declared. Code comments and identifiers there are in Portuguese, the language the game was first written in.

The game is moving to TypeScript one piece at a time: logic leaves `src/js`, becomes a pure function in `src/core` and gets unit tests. The economy went first.

## Run it

Needs Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173 (Portuguese) and /en/, reloads as you edit
npm test           # unit and browser tests; first time: npx playwright install chromium
npm run pacing     # how many hours a playthrough takes
npm run build      # release build in dist/
```

## How quality is kept

Every push runs the same checks, and nothing is published if one of them fails:

- **Old saves must open.** Tests load saves from earlier versions, including one from when the game had 10 generators instead of 14.
- **Real play on phone and desktop sizes.** Buying, strikes, replanting, backup and offline mode are tested by clicking through them.
- **Tampered backups are refused.** A backup code is checked field by field before it reaches the game.
- **Pacing has limits.** A simulated player goes through a whole life. The build fails if the first one takes less than 20 hours or more than 36. This exists because one version of the seed tree let players finish in 12 minutes.

## Branches and releases

| Branch | Goes to | Save slot |
|---|---|---|
| `dev` | [`/beta/`](https://vieira-security.github.io/they-have-names/beta/en/) | separate, for testing |
| `main` | [the site](https://vieira-security.github.io/they-have-names/en/) | the real one |

Publishing a GitHub release attaches a `.zip` ready for game portals and, when configured, sends it to itch.io.

## Credits

- Music: *Apple Cider* by Zane Little Music (CC0)
- Font: Jersey 20 ([license](public/fonte-LICENCA.txt))
- Icons and key art: made with Gabriel Vieira, then cut, cleaned and animated for the game
- Code: written with AI assistance (Claude)

Made by [Gabriel Vieira](https://github.com/vieira-security). All rights reserved for the game's name, text and art.
