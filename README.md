# SILAP: The World Behind the Mirror

A hand-drawn spot-the-difference storybook. You are Kaca, a young mirror-mender in the workshop of Cermin Silap, and ten old mirrors in your attic each reflect a world that "almost remembers itself correctly" -- because Jahil, the mischievous spirit living in the silvering, has slipped small changes into the reflections. Find every change, seal the mirror, and collect the shards toward the Great Mirror.

Ten illustrated worlds, 118 differences, five modes (Story, Relaxed, Blitz, Cracked Mirror, Daily Challenge), six tools, and a full collection of shards, stars, world cards, doodles and achievements. Everything is offline: hand-built SVG art, WebAudio-synthesised sound, no external assets.

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400) [![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/unaykuhy/silap-mirror-world/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400) [![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/unaykuhy/silap-mirror-world/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

Entered in [make.fun's best spot the difference game bounty](https://make.fun/c/best-spot-the-difference-game-20261216-0400).

## Play

Open `game/index.html` in a desktop browser, or serve it:

```sh
node serve.ts        # http://localhost:8080
```

No build step, no network requests: plain ES modules, inline SVG and WebAudio.

## Hand in

`main.ts` copies `game/` and `screenshots/` into the output directory and writes `dossier.json` with `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Controls

Mouse: click a difference in either panel, right-click or hold for the loupe.
Keyboard: arrow keys or WASD move the cursor, Enter/Space marks, `H` hint, `L` loupe, `B` blink, `T` time freeze, `D` evidence drawer, `N` notebook, `P`/`Esc` pause, `R` restart, `M` mute, `F` fullscreen, `?` the full list.

## License

MIT -- see `LICENSE`.
