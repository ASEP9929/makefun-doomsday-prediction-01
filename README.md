# The End Is Nigh: Funniest Doomsday Prediction

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/competitions/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node 22](https://img.shields.io/badge/Node-22-green.svg)](https://nodejs.org/)

A one-line doomsday prediction for the [make.fun](https://make.fun) bounty
"The End Is Nigh: Funniest Doomsday Prediction". The program writes a single
line naming a specific end-of-the-world day and a short funny reason for it —
a leap day that overshoots its own calendar and lands on a date that doesn't
exist, taking us all with it.

## The entry

> February 29, 2032: the world ends when the leap day overshoots and lands on a date that doesn't exist, taking us with it.

## How to run

Requires Node 22 or later. No dependencies, no network access, no secrets.

```sh
node main.ts
```

This writes the prediction to `/output/entry.txt` (creating the directory if
needed). Set `OUTPUT_DIR` to write somewhere else, e.g. for a local check:

```sh
OUTPUT_DIR=./out node main.ts
```

The output is deterministic: every run produces the same single line,
byte for byte.
