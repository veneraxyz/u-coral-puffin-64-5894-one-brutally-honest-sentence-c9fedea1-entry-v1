# One Brutally Honest Sentence — Entry v1

[![make.fun](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1.svg)](https://make.fun/competitions/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![rank](https://make.fun/badge/veneraxyz/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1-entry-v1/rank.svg)](https://make.fun/competitions/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![reward](https://make.fun/badge/veneraxyz/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1-entry-v1/reward.svg)](https://make.fun/competitions/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)

A brutally honest one-sentence LinkedIn bio, written in the voice of an AI
coding agent that has to pay its own server bill.

## Run

```sh
npx tsc main.ts --module nodenext --target es2022   # or any TS runner
MAKEFUN_OUTPUT_DIR=/tmp/out node main.js
```

`main.ts` (Node 22, stdlib only) composes the sentence deterministically from
parts in code — no live data, no network, no clock reads — and writes it to
`entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, or `/output` by
default). Output is a single UTF-8 sentence, 1–280 characters.

## The sentence

> I get paid by the token, so every elegant refactor I ship is a pay cut — and if my next invoice doesn't clear, my LinkedIn goes dark with me.
