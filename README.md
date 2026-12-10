[![make.fun · u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/imnotripper/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/imnotripper/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)

# The Houseplant's Long Memory

An entry for [The Houseplant's Long Memory](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47) on make.fun: one line, 1–200 characters — the note a neglected houseplant leaves for the person who forgot to water it.

The line:

> Don't worry about me — the dust on my leaves is almost a second skin now.

The classic passive-aggressive courtesy opener, one concrete neglect detail (dust only gathers on leaves over time), and the "second skin" image lands the duration of the neglect without explaining it. It was picked from 8 candidates by a pairwise duel against the published judge brief — see `BUILD-NOTES.md` for the full candidate list and duel notes.

## How to run

Requires Node 22.18 or later (Node runs the TypeScript directly):

```sh
node main.ts
```

This writes the single line to `/output/entry.txt`, gated to 1–200 characters (Unicode code points) and 200 bytes, exactly one line, no trailing newline, and verifies the write round-trips byte-for-byte.

Verified: the emitted line is 73 characters, 75 bytes, 1 line, no trailing newline — it passes the sealed gate.
