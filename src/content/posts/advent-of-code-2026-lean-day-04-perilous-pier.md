---
title: "Advent of Code 2026 in Lean, Day 4 — Thirty-Six Ways to Print One Barcode"
author: franchb
pubDatetime: 2026-12-04T10:00:00Z
draft: false
tags:
  - advent-of-code
  - lean
  - math
description: "Three surviving colors force a five-instruction program but leave 36 ways to write it. A second puzzle asks what happens when the printer never resets."
---

Only orange, violet, and yellow are still legible on the damaged barcode `o??v???y`. The printer takes a word of colors, repeats it, and stops after eight marks. It charges for each instruction in the word. How much must I pay to reproduce the three colors I can see?

Five instructions buy the repair. At that price I have **36 different words** to choose from. Working out where that freedom comes from gave me the Lean proof for Day 4. [Perilous Pier puzzle][puzzle] · [Day 3 in Lean][day3]

## Five instructions, two free slots

I number the marks from zero. A word of length $p$ prints position $i$ with instruction $i\bmod p$. Here is what the printer sees when I try four instructions and then five.

```text
position     0 1 2 3 4 5 6 7
barcode      o ? ? v ? ? ? y
slot at 4    0 1 2 3 0 1 2 3
slot at 5    0 1 2 3 4 0 1 2
```

At four, slot 3 would have to print violet and yellow. The other short lengths fail for the same reason. Orange and violet sit three positions apart, ruling out periods 1 and 3. Violet and yellow sit four apart, ruling out 2 and 4. Any period dividing the distance between two different visible colors puts them in the same slot.

At five, I can write the word as `o_yv_`. Slots 1 and 4 have no visible mark to answer to. Each can hold any of six colors, independently, so there are $6^2=36$ shortest words. One is `ovyvo`, which prints `ovyvoovy`.

## What Lean has to prove

For a proposed period, the solver starts with a table of empty slots. Each visible mark fills its slot or checks a color already there. One disagreement rejects the period. If the scan reaches the end, filling every empty slot with red gives a real printer word. Trying the positive periods in order therefore finds a word at the lowest possible price. The six rows in the first public example cost $3+2+5+4+1+1=16$. [Solver and optimality proof][solver]

There is a small piece of category theory hiding in those two blanks. Let $D$ be the visible positions, let $q(i)=i\bmod p$, and call the set of occupied slots $I=q(D)$. When the visible coloring $c$ agrees at positions that share a slot, there is exactly one coloring $g$ of $I$ satisfying

$$
g(q(i))=c(i) \qquad (i\in D).
$$

To find $g$ at a slot, pick any visible mark that uses it. Agreement makes the choice harmless, and that mark forces the answer. This is the **coequalizer** property of the map from visible positions onto occupied slots. For my eight-mark example, it determines exactly three instructions. I get the 36 choices when I extend that unique coloring to the full five-slot word. [Image factorization in Lean][image]

## A line break costs no ink

Part 2 changes what counts as a print job. All the lines are fragments of one barcode. In the second example the first line is `rro??` and the next is `?g`. The green mark lands at position 6. Each question mark consumes a position. The newline consumes none.

I found it easier to reason about a fragment by asking what it does to the **next slot**. Load the two-instruction word `vr` and start at slot 0. Reading `?r` advances to slot 1, sees red there, and returns to slot 0. Reading `r?` fails immediately. For a fixed printer word, a fragment is a partial function on slots. It either returns the next slot or reports a mismatch.

If $T_a$ reads fragment $a$ and $T_b$ reads fragment $b$, then reading their concatenation means

$$
T_{ab}(r)=T_a(r)\mathbin{\texttt{>>=}}T_b.
$$

In Lean, `>>=` passes a successful result to the next function and propagates `none`. Once I specify the transition for one mark, this composition rule and the empty-fragment identity determine the transition for **every** string. That is the free-monoid property. Lean proves in `accepts_iff_run` that a period passes the executable’s test exactly when some word of that length can read the entire barcode from slot zero. [Fragment proofs][fragments]

On my input, resetting the printer after each of the 3,945 rows cost **7,862** instructions. Joining the rows gave one barcode of 20,000 marks and a shortest word of **1,749** instructions. I checked the second answer directly. For every smaller positive period $p$, I found two different visible colors exactly $p$ positions apart. At 1,749, all the marks that share a slot agree.

Both public examples give 16. The first command sums six prices. The second finds one word for 70 marks. [Examples and Lean code][day4] · [Five-page article with proofs (PDF)][paper]

```sh
lake exe day04 1 < Day04/example.txt
lake exe day04 2 < Day04/example-part2.txt
```

[puzzle]: https://adventofcode.com/2026/day/4
[day3]: https://franchb.com/posts/advent-of-code-2026-lean-day-03-foggy-forest/
[solver]: https://github.com/franchb/advent-of-code-2026/blob/ec9164e85d757ee4c2b8b4a5b653465cfb98b55b51b24a5c6f86b5b788c2ac23/Day04/PerilousPier.lean
[image]: https://github.com/franchb/advent-of-code-2026/blob/ec9164e85d757ee4c2b8b4a5b653465cfb98b55b51b24a5c6f86b5b788c2ac23/Shared/Factorization.lean
[fragments]: https://github.com/franchb/advent-of-code-2026/blob/ec9164e85d757ee4c2b8b4a5b653465cfb98b55b51b24a5c6f86b5b788c2ac23/Day04/PerilousPier/Semantics.lean
[day4]: https://github.com/franchb/advent-of-code-2026/tree/ec9164e85d757ee4c2b8b4a5b653465cfb98b55b51b24a5c6f86b5b788c2ac23/Day04
[paper]: https://raw.githubusercontent.com/franchb/advent-of-code-2026/ec9164e85d757ee4c2b8b4a5b653465cfb98b55b51b24a5c6f86b5b788c2ac23/Day04/article.pdf
