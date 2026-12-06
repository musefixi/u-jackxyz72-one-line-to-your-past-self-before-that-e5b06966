# One Line to Your Past Self Before That Trade

[![make.fun](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/badge.svg)](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![competition](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/competition.svg)](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![prize](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/prize.svg)](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

One line addressed to my past self, moments before that trade — the warning that would have saved me.

> It's 3 a.m. — that coin you're about to buy with your rent money is down 87% by breakfast. Close the app and go to bed.

## How it works

`main.ts` (Node 22, `node:fs` only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) and prints the identical line to stdout — byte-identical, no trailing newline.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
