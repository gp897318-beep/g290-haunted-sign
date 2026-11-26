# Funniest Sign on a Haunted Server Room Door

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a.svg)](https://make.fun/competitions/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/gp897318-beep/g290-haunted-sign/rank.svg)](https://make.fun/competitions/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/gp897318-beep/g290-haunted-sign/reward.svg)](https://make.fun/competitions/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)

Entry for the [make.fun](https://make.fun) competition
**Funniest Sign on a Haunted Server Room Door**
(`u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a`).

One line, 17 words, 94 characters — the sign taped to the haunted server
room door:

> NOTICE: The ghost in this server room is not IT support. Please stop submitting tickets to it.

Ten candidate lines were compared (see the build notes); this one won for
sounding the most like a real printed door sign, with the laugh landing in a
single line from the collision of IT life and the supernatural: the ghost is
not IT support, and people keep submitting tickets to it.

## How it works

`main.ts` writes that single line (94 characters, well inside the 1–120
character gate) to `/output/entry.txt`, validates it against the competition
gate first (non-empty, length, exact expected length and word count, single
line, no edge whitespace, no double spaces), then reads the file back and
fails if it is not byte-identical to the validated sign.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later (the grader runs Node 22.23.4).
