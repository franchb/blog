---
title: "Advent of Code 2026 in Lean, Day 11 — Forty Ways to Reach 2026"
author: franchb
pubDatetime: 2026-12-11T10:00:00Z
draft: false
tags:
  - advent-of-code
  - lean
  - math
description: "Four accumulator values can still reach item 2026 after line 8. One is impossible to reach. Counting the origins of the other three solves the warehouse puzzle."
---

What value does the warehouse program need just before its last line? The line subtracts 359 and I want the answer 2026, so I write down 2385. One line earlier my pencil forks. The instruction reflects the accumulator about a midpoint, but only if its value is below 2385.

```text
acc = 4769 - acc if acc < 2385
acc = acc + -359
```

Try 2384. The guard passes and the reflection gives $4769-2384=2385$. Try 2385 itself. The guard fails and the value stays put. Two different locations can leave exactly the same trace from here on. The puzzle asks how many starting locations do that over the whole program. [Sprawling Warehouse puzzle][puzzle] · [Day 10 in Lean][day10]

## What goes forward and what comes back

Part 1 gives me one starting value, 2026. I read each line in order and test its guard against the value already in the register. On the twelve-line public example the register holds 3904 just before the final subtraction, so the answer is **3545**. In Lean, `executes_iff` proves the interpreter agrees with the line-by-line rules for every starting integer. [Interpreter and proof][interpreter]

For Part 2, a location may be any integer. I stop after line 8 and ask two questions about each possible value of the register. Can it reach 2026 in the remaining four lines? How many starting locations would put it there after the first eight?

| Value after line 8 that can still reach 2026 | 2380 | 2381 | 2384 | 2385 |
| -------------------------------------------- | ---: | ---: | ---: | ---: |
| Starting locations that produce it           |    8 |    0 |   16 |   16 |

The zero is worth a look. Line 8 adds one when the register is strictly above 2380. Input 2380 stays at 2380 and input 2381 advances to 2382. A register set to 2381 _could_ finish at 2026, yet nobody starting at the warehouse entrance can arrive at 2381 on line 8. Adding the four entries gives **40** starting locations. [Public program][example]

I can move my pencil mark down one line. Line 9 sends 2380 to 2385, where its eight origins join the sixteen already there. Value 2384 keeps its sixteen. Now the calculation is $16+24=40$. Why should the two pencil marks agree?

## The same count at any line

Call the part before the mark $H$ and the rest $G$. Every successful starting location $x$ passes through exactly one intermediate value $y=H(x)$. Group those locations by $y$. Within a group, everyone reaches the target $t$ precisely when $G(y)=t$. Writing $H^{-1}(y)$ for the set of origins of $y$, this gives

$$
\bigl|(G\circ H)^{-1}(t)\bigr|
  = \sum_{y\, :\, G(y)=t} \bigl|H^{-1}(y)\bigr|.
$$

The two instructions the warehouse uses, addition and reflection, each have a unique inverse. A guarded line has at most two candidate predecessors per output, one that executes and one that skips. A finite program therefore has finite fibres, so even with every integer eligible to start, the displayed sum is finite.

In categorical language, $H$ **pushes forward** the initial weight of one per location, adding weights whenever paths meet. Meanwhile $G$ **pulls back** the test “equals $t$” by asking whether $G(y)=t$. The table is where the two meet. The Lean lemma `eval_append_at_cut` proves this calculation for any split, target, and initial weight represented by the solver. [Cut lemma and counting proof][fibres]

## Storing two jumps instead of forty-eight entries

The first public line adds 48 to every integer below 460. Output 460 now has two origins, 412 and 460. So does every output through 507. At 508 the count drops to one again. The whole weight function fits in one formula, where brackets mean one if the condition holds and zero otherwise.

$$
m(y)=1+[y\ge 460]-[y\ge 508].
$$

Lean stores the left-tail value and a list of jumps. A translation shifts each jump. A reflection reverses it, with an easy boundary to miss on integers. Under $x=b-y$, the condition $x\ge c$ includes $y=b-c$, so the reflected jump belongs at $b-c+1$. A guard splits the old weights at its threshold, moves the enabled piece, and adds back the skipped piece. The theorem `jump_bound` proves each instruction adds at most two jump entries. [Step-function implementation][steps] · [Article and proofs (PDF)][paper]

On my 154-line program, Part 1 ends at **74,046,096**. For Part 2 the solver finishes with 172 jump entries. Evaluating them at 2026 counts **211,809,317,128,816** starting locations. To reproduce the smaller **3545** and **40**, run the public example from the [solution repository][solution].

```sh
lake exe day11 1 < Day11/example.txt
lake exe day11 2 < Day11/example.txt
```

[puzzle]: https://adventofcode.com/2026/day/11
[day10]: https://franchb.com/posts/advent-of-code-2026-lean-day-10-icy-expanse/
[interpreter]: https://github.com/franchb/advent-of-code-2026/blob/829c3169e7861b2e0ba4f5e56d42575f44bb5d46a9ae5c0685cdafbc34cd5279/Day11/SprawlingWarehouse.lean
[example]: https://github.com/franchb/advent-of-code-2026/blob/829c3169e7861b2e0ba4f5e56d42575f44bb5d46a9ae5c0685cdafbc34cd5279/Day11/example.txt
[fibres]: https://github.com/franchb/advent-of-code-2026/blob/829c3169e7861b2e0ba4f5e56d42575f44bb5d46a9ae5c0685cdafbc34cd5279/Day11/SprawlingWarehouse/Fibres.lean#L116-L145
[steps]: https://github.com/franchb/advent-of-code-2026/blob/829c3169e7861b2e0ba4f5e56d42575f44bb5d46a9ae5c0685cdafbc34cd5279/Shared/StepFunction.lean
[paper]: https://github.com/franchb/advent-of-code-2026/blob/829c3169e7861b2e0ba4f5e56d42575f44bb5d46a9ae5c0685cdafbc34cd5279/Day11/article.pdf
[solution]: https://github.com/franchb/advent-of-code-2026/tree/829c3169e7861b2e0ba4f5e56d42575f44bb5d46a9ae5c0685cdafbc34cd5279
