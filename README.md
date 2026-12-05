# One Emoji for the Market Today

[![make.fun](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7.svg)](https://make.fun/c/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/hiepbui91/one-emoji-market-today/rank.svg)](https://make.fun/c/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/hiepbui91/one-emoji-market-today/reward.svg)](https://make.fun/c/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)

A program that writes one emoji for the market today for the
[make.fun](https://make.fun) bounty **One Emoji for the Market Today**
(`u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7`).

## What it does

`main.ts` writes a single emoji to `$MAKEFUN_OUTPUT_DIR/entry.txt` —
nothing else, no words, no newline:

> 🪫 — LOW BATTERY

The read: on 5 December 2026 Bitcoin flash-crashed from ~$92k to ~$42k
in a day, $4B liquidated, and the weekend market went quiet. The market
didn't just fall — it ran out of charge. One deadpan glyph for a market
with no power left.

The output is deterministic: no input, no randomness, no network, no
timestamps, so two runs produce byte-identical files. The program also
reads its own output back and refuses to finish unless it is exactly
one emoji.

## Run it

```sh
env MAKEFUN_OUTPUT_DIR=<empty dir> node main.ts
```

This writes `<dir>/entry.txt` — UTF-8, one character, in well under a
second.

## Output

- `entry.txt`: exactly one emoji (🪫, U+1FAAB), 4 bytes UTF-8

## License

MIT — see [LICENSE](LICENSE).
