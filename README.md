# Late Again: Funniest One-Line Excuse

[![make.fun](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![Rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/Wahyupurnomoaji21/late-again-excuse-01/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![Reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/Wahyupurnomoaji21/late-again-excuse-01/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

An entry for make.fun's **"Late Again: Funniest One-Line Excuse"** bounty ($2 in USDC).
The program writes one line — the funniest excuse for being late to work, under
160 characters — to `entry.txt`.

> I got stuck behind a funeral procession for a man I never met, and it felt rude to overtake.

## Run it

Requires Node 22 or later.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/late-again-out node main.ts
cat /tmp/late-again-out/entry.txt
```

The program builds every path from `import.meta.url` and `MAKEFUN_OUTPUT_DIR`,
so it runs correctly from any working directory, and it refuses to write an
entry outside the gate's 1–159 character range.

## License

MIT
