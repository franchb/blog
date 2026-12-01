---
title: "Advent of Code 2026 in Lean, Day 1 — Who Gets Third Place?"
author: franchb
pubDatetime: 2026-12-01T17:00:00Z
draft: false
tags:
  - advent-of-code
  - lean
  - math
description: "Delete one 76 from the Day 1 example and two answers disappear. A small frequency puzzle makes a good first proof in Lean 4."
---

Delete one line containing `76` from the Day 1 example and my solver gives up on both parts. It can still count every container. It can still sort the IDs. What it can no longer tell me is who gets third place.

I’m doing Advent of Code 2026 in Lean 4. For each puzzle I want a program I can run and a precise statement about what its answer means. For the first one, _Dusty Shed_, the interesting part of that statement fits inside a single inequality. [Day 1 puzzle](https://adventofcode.com/2026/day/1)

## Table of contents

## One missing container

Each line of the input is a container ID. Part 1 asks for the product of the three most common IDs. Part 2 asks for the same calculation using the three least common. Here are all 21 containers in the example, counted and sorted.

| Container ID |  55 |  45 |  78 |  76 |  43 |  57 |
| ------------ | --: | --: | --: | --: | --: | --: |
| Occurrences  |   1 |   2 |   3 |   4 |   5 |   6 |

Read the last three columns for Part 1 and the first three for Part 2. Multiplying the IDs in each group gives the two answers in that order.

$$
\begin{aligned}
76 \times 43 \times 57 &= 186276, \\
55 \times 45 \times 78 &= 193050.
\end{aligned}
$$

Now take away that one container labeled 76. Its count drops from four to three, level with 78. For Part 1, 57 and 43 still have their places. Taking 76 as the third factor gives $186276$. Taking 78 gives $191178$. At the smaller end of the table, 55 and 45 qualify, and the last place could go to either 78 or 76.

I could break the tie by taking the smaller ID. That would introduce a rule of my own. The puzzle ranks IDs by how often they appear.

## The comparison that matters

A tie can be perfectly harmless. Suppose the four counts are 1, 1, 2, and 3 and I want the three least frequent IDs. Both ones qualify. I never have to choose between them. All I need is for **each selected ID to occur less often than every ID left out**. Here “left out” means another ID that actually appears in the input. An ID that never appeared would otherwise qualify with a count of zero.

Write $h(i)$ for the number of containers labeled $i$. I give each observed ID a score $r(i)$ and sort from smallest score to largest. One sign change lets both parts use the same code.

$$
r(i) = \begin{cases}
-h(i) & \text{for Part 1}, \\
\phantom{-}h(i) & \text{for Part 2}.
\end{cases}
$$

For Part 1, six occurrences score $-6$, which comes before $-5$. If the sorted keys begin with $a,b,c$, the executable checks one condition:

```lean
∀ d ∈ rest, rank c < rank d
```

Read it as “for every remaining ID $d$, the third ID has a strictly smaller score.” Why compare only $c$? For any such $d$, sorting gives the first two comparisons and the check gives the last one.

$$
r(a) \le r(b) \le r(c) < r(d).
$$

Anything that $c$ beats, the first two beat as well. If there are exactly three distinct IDs, the rest is empty and all three qualify.

## What Lean hands back

Here is the result type of the function that picks the IDs:

```lean
Except String {chosen : List Nat // IsExtremeTriple score ids chosen}
```

The bit after `//` is a proposition about the very list before it. On success I get three distinct IDs, evidence that they occur in the input, and a proof of the comparison above for every chosen and unchosen pair. The caller can take that list and multiply its entries. On the modified example the function takes the error branch instead. [Selection and proof in Lean](https://github.com/franchb/advent-of-code-2026/blob/main/Day01/DustyShed.lean)

There’s one detail I particularly like about the counting proof. The specification counts occurrences in a list, but the executable updates a hash table. To connect them I prove something slightly stronger than “starting empty gives the right count.” Start with _any_ table, scan a list, and the final count for an ID is its old count plus the number of times it appears in the list. In symbols, if $M(i)$ is the starting count and $h_X(i)$ is the number of copies of $i$ in the list $X$, the claim is

$$
\operatorname{scan}(M,X)(i) = M(i) + h_X(i).
$$

It’s the word _any_ that makes the induction work. After reading the first container, the table may already contain a one. I can apply the very same claim to that updated table and the remaining containers.

From the [solution repository](https://github.com/franchb/advent-of-code-2026), you can try both versions of the example:

```sh
lake exe day01 1 < Day01/example.txt         # 186276
lake exe day01 2 < Day01/example.txt         # 193050
# Line 5 is the first 76.
awk 'NR != 5' Day01/example.txt | lake exe day01 1
# uncaught exception: multiple IDs tie for the third spot
```

That last command is the run I’d keep beside the two puzzle answers. Changing the strict $<$ to $\le$ would make either tied ID an admissible third factor. A sort would then pick one, and the printed number would hide the ambiguity. I wrote up the longer argument, including why the counting laws determine the histogram uniquely, in the [four-page proof note](https://github.com/franchb/advent-of-code-2026/blob/main/Day01/article.pdf).
