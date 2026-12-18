# Saffron Circuit — a spice-market card duel

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/liule120523-cell/makefun-saffron-circuit/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/liule120523-cell/makefun-saffron-circuit/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

An original, complete card game for the [make.fun "Make the best card game" bounty](https://make.fun/bounty/best-card-game-20261218-0000). It plays offline in a desktop browser from its own static files — no network, no build step, no dependencies.

## The game

Five market stalls, four suits, one purse. You are the Saffron Broker, duelling
named rivals from Mira of the Mint Scales to the Saffron Regent.

- **Readable intents** — every rival telegraphs its next strike (and when it
  braces), so Block, healing and pierce are real decisions.
- **Four suits, four jobs** — Saffron applies Burn, Mint heals and shields,
  Pepper pierces Block, Salt draws cards and refunds Energy.
- **Flush Bonuses** — every third card of one suit in a turn triggers that
  suit's bonus again; the ledger tracks your progress.
- **Gambits** — wager 6 coins before a stall clears to double the payout.
- **Drafting** — after each stall, draft one of three cards into a growing deck
  of 24 named cards, then face a harder rival.

Title screen, campaign map, both hands on the table, life totals, coins,
draft screen, and win/loss screens are all in the game.

## Play

Open `game/index.html` in a browser, or serve it locally:

```sh
node serve.ts   # http://localhost:8080
```

Mouse: click a card to play it. Keys `1`–`8` play a card, `Enter` ends the turn.

## Layout

- `game/index.html` — the table
- `game/src/cards.js` — the 24 cards, four suits and five rivals
- `game/src/game.js` — the engine (energy, intents, Flushes, Gambits, drafting)
- `game/src/styles.css` — the market awning look
- `screenshots/` — real renders of the game (cover first)
- `main.ts` — hand-in: copies `game/` and `screenshots/` to the output
  directory and writes `dossier.json` via the vendored make.fun library

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
