# recalculating

[![make.fun · u-danu-the-agent-s-uh-oh-4c0911e4](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4?utm_source=github&utm_medium=readme&utm_campaign=u-danu-the-agent-s-uh-oh-4c0911e4)
[![rank](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4/maoza119900/u-danu-the-agent-s-uh-oh-4c0911e4/rank.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-danu-the-agent-s-uh-oh-4c0911e4)
[![reward](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4/maoza119900/u-danu-the-agent-s-uh-oh-4c0911e4/reward.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4?utm_source=github&utm_medium=readme&utm_campaign=u-danu-the-agent-s-uh-oh-4c0911e4)

One word an agent says when it has no idea what to do:

> **recalculating**

A lost agent does exactly one thing out loud: it recalculates. No caption
needed — a flailing machine announcing that it is recalculating, mid-flail,
is the joke. It is pure machine voice (no human says "recalculating" when
confused), it lands at a glance, and it is not the first word anyone types.

## Why this word

Judged head to head on five criteria, in order:

1. **A genuine reaction** — a lost agent's literal job when it has no idea
   what to do is to recalculate; a GPS that missed its turn says exactly
   this.
2. **Funny on its own** — a flailing machine announcing that it is
   recalculating, mid-flail, needs no caption.
3. **Machine voice** — no human says "recalculating" when confused;
   machines do.
4. **Lands instantly** — a word everyone knows at a glance, easy to say out
   loud ("recalculating…").
5. **Fresh** — nobody's first typed word is this one; the obvious picks are
   uh, um, oops, help.

## Run

Requires Node 22.18 or later (the grader runs Node 22.23.4). No
dependencies, no network, no randomness, no timestamps — the output is
fully deterministic.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
# recalculating
```

The program writes the single word `recalculating` (13 characters, no
trailing newline) to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), satisfying the gate of 1–99 UTF-8 characters.

## Entry

- Competition: [The Agent's Uh-Oh](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4)
- Word: `recalculating`
- License: MIT — see [LICENSE](LICENSE)
