# Doppio poster: "Ngomongnya campur, notulennya tetap rapi."

[![bounty](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/aditisstillalive/mkfn-doppio_poster/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/aditisstillalive/mkfn-doppio_poster/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

An entry in the make.fun bounty "Make a Doppio poster, post it on X, win $2". The entry is a post on X; this repository
holds the poster, its source and `POST.json` naming the post.

![poster](poster/doppio-poster.png)

## The idea

Indonesian office meetings famously switch between Indonesian and English mid-sentence ("basically… which is…",
the *anak Jaksel* way of talking). The poster plays on that: a live transcript full of code-switching, highlighted
word by word, turns into a clean summary, action items and a timestamped Ask Doppio answer. The joke draws the
likes and reposts; the facts underneath it come only from the sponsor's brief (60+ languages, even mid-sentence
switches; no bot; audio not kept; speaker labels; summary and action items; Ask Doppio with timestamps; free 2 hours
a month, no card).

## Files

- `poster/poster.html`: the poster source (HTML/CSS with the official Doppio logo SVG inlined unaltered, Outfit 700
  and Plus Jakarta Sans from Google Fonts).
- `poster/doppio-poster.png`: the 1080×1350 render.
- `POST_TEXT.md`: the full text of the post.
- `POST.json`: the post's address (filled in after posting).
- `main.ts`: copies `POST.json` to the output directory, as the grader expects.

## Render

`poster/render.mjs` opens the page in Playwright's Chromium at 1080×1350, waits for the web fonts and writes the PNG:

```
CHROME=~/.cache/ms-playwright/chromium-1223/chrome-linux64/chrome NODE_PATH=<dir with playwright> node poster/render.mjs
```

On a desktop session where Chromium stalls at startup, run it with `env -u DISPLAY`.

## Run

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed.
