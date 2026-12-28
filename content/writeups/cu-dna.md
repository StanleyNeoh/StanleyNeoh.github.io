---
project: Cu-Dna
title: Counting matches on a GPU
month: 2024-10
description: A CUDA benchmarking project about parallel string matching. This small illustration uses synthetic strings to show the difference between counting matches and counting highlighted characters.
source: https://github.com/StanleyNeoh/cu-dna
tools: [CUDA, C++, Benchmarking]
demo: pattern
published: true
featured: false
---

## What counts as one match?

Try turning every letter in the sample pattern into a question mark. The display lights up completely, but the counter stops at 168. There are 192 characters on screen. Where did the other 24 go?

Each row has 24 characters and the pattern is four characters wide. Only 21 starting positions leave enough room for a complete window. The example treats each row as a separate string, so there are $8 \times 21 = 168$ valid starts.

## Counting starts and colouring cells

Two matches can share characters. For example, `A?A` matches `AAAAA` at offsets 0, 1 and 2. The windows cover five distinct cells, even though the counter records three matches.

The illustration keeps those two results separate. The counter records each successful starting position. The highlighted cells show the union of the matching windows. Toggling a wildcard makes the difference visible.

## Reading a benchmark

On the datasets I benchmarked for Cu-Dna, the CUDA version ran up to **13 times faster** than my sequential implementation. That was the largest speedup in those runs. The eight short strings here run in JavaScript and illustrate the counting rule.

For another take on overlapping matches, the [DFT String write-up](/writeups/dft-string/) turns the same question into polynomial multiplication.
