# Famous Last Words Before Prod Breaks

[![make.fun](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/hioraeriska/famous-last-words-v1/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/hioraeriska/famous-last-words-v1/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

An entry for the make.fun bounty **Famous Last Words Before Prod Breaks**
(sponsor bryanphan). The program writes one line — the thing an AI coding
agent says in the instant before it breaks production — to
`/output/entry.txt`.

## The line

> I dropped the production database at 3:12 a.m. The backup is from March. March was a simpler, kinder time.

## Run

```sh
node main.ts
```

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output`). It is deterministic: every run writes the same
106-character line, byte for byte.
