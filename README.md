# curling-game

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/himrmvp/curling-game/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/himrmvp/curling-game/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

# FROSTLINE — Curling Championship

A complete, original curling game in a **single self-contained HTML file**.
No build step, no dependencies, no network requests — open `game/index.html`
in any modern browser and play, even offline from `file://`.

Built for the make.fun bounty "Make the best curling game".

## How to play
You are **RED**. You and the CPU (**BLUE**) alternate throwing 6 stones per
end toward the house, over **4 ends**. Only the team with the stone closest
to the button scores — one point per stone inside the opponent's best.
The scoring team throws first next end, so the other side holds the hammer.

Real rules honoured: stones stopping short of the hog line are removed,
stones leaving the sheet or passing the back line are out, collisions can
take out or guard, and sweeping carries a stone farther and straighter.

## Controls
| Action | Input |
|---|---|
| Aim | Mouse (dotted line previews the curl) |
| Curl / spin | **Q** counter-clockwise · **E** clockwise |
| Charge power | Hold **SPACE** or mouse — meter ping-pongs |
| Throw | Release |
| Sweep | Hold **SPACE** / mouse while your stone slides |
| Difficulty | Easy / Medium / Hard buttons |
| Next end | Click or **SPACE** |

## Run it
```
node serve.ts
# then open http://localhost:8080 — or simply open game/index.html
```

Self-test: open `game/index.html?autotest=1` (scoring check, sets
`window.__autotestResult`).

MIT licensed — see `LICENSE`.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
