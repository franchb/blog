---
title: "Advent of Code 2026 in Lean, Day 7 — 109 Free Locations, One Fixed Barrel"
author: franchb
pubDatetime: 2026-12-07T10:00:00Z
draft: false
tags:
  - advent-of-code
  - lean
  - math
description: "The clues leave 109 locations free. A four-line example shows how row reduction and a Lean proof can still pin down the barrel."
---

The Elves buried a barrel under a giant X. My input even tells me that `X is -84,-101 from DNNBJ`. That would settle it if I knew where DNNBJ was. I had just used the same list of clues to find a shovel. Why couldn't I follow the instructions a second time? [Lava Flows puzzle][puzzle] · [Day 6 in Lean][day6]

## Following the shovel clues

In the public example, the shovel is halfway between F and C. F is given. To find C, I need D. D is halfway between E and B. E is given, and B is a single step from A, another given point. I can work back up that tree with a pencil. The last operation averages two known points.

$$
\begin{aligned}
F &= (9960,13817),\\
C &= (10410,13777),\\
\tfrac12(F+C) &= (10185,13797).
\end{aligned}
$$

The Lean solver builds the same tree from its leaves. A given point needs no premises, an offset needs one, and a midpoint needs two. When another clue supplies a point for a name already in the table, the solver checks whether the two observations agree. At the end, `part1_spec` proves that the shovel has a finite derivation and that every finite derivation for it gives the returned point. On my input the shovel was at **$(19959,11185)$**. [Forward rules and proof][forward]

## Two clues waiting on each other

Here's a small document I constructed for Part 2. Each letter stands for a point in the plane.

```text
B is +6,-4 from X
X is between A and B
A is at 2,10
G is +0,-0 from H
```

Try crossing off a line whenever its inputs are known. You get A immediately. The first line then waits for X, while the second waits for B. Reading the midpoint clue backward also needs one of those two points. Yet there's enough information on the page to find both.

Write $d=(6,-4)$. The offset says $B-X=d$. Doubling the midpoint says $2X=A+B$, or $2X-B=A$. Add the two equations. B disappears, and one copy of X survives.

$$
\begin{aligned}
B-X &= d,\\
2X-B &= A,\\[3pt]
X &= A+d = (8,6).
\end{aligned}
$$

That puts B at $(14,2)$. Its midpoint with $(2,10)$ really is $(8,6)$. Now put G and H together anywhere you please. You have a different map of the clues and the same barrel.

## How Lean checks that the barrel stays put

The program stores each clue as a row with rational coefficients. It applies the same row operations to the horizontal and vertical coordinates. Once it has eliminated the pivot variables from subsequent rows, it sets the free locations to the origin and solves back up the rows. Then it checks this candidate layout against every original clue. That gives me one place where the barrel **can** be. Why must every other layout agree?

Let $p$ be the candidate position of X. The program writes one extra equation, $X=p$, and reduces it using the pivot rows. In the little example, the sum of the first two equations already says $X=(8,6)$. Subtract that sum from the proposed equation and the remainder reads $0=0$. Try proposing $(9,6)$ instead. The remainder reads $(0,0)=(1,0)$.

The Lean lemma `reduce_iff` justifies reading those steps in reverse. In any layout satisfying the clues, adding or subtracting a multiple of a true pivot preserves the truth of the row being changed. If the remainder is an identity, the original target equation must hold in that layout. The checked candidate supplies the existence half of `part2_spec`. The identity establishes agreement across all satisfying layouts. [Elimination algorithm and proof][elimination]

My 811 clues mention 920 locations. Elimination found 811 pivots, leaving 109 free locations. Even with that freedom, DNNBJ is fixed at $(17621,13888)$. Applying the offset from the opening line puts the barrel at **$(17537,13787)$**.

The first command replays the public shovel example. The second runs the four clues above and prints `8,6`. [Examples and executable][day7] · [Article and proofs (PDF)][paper]

```sh
lake exe day07 1 < Day07/example.txt
lake exe day07 2 < Day07/example-part2.txt
```

[puzzle]: https://adventofcode.com/2026/day/7
[day6]: https://franchb.com/posts/advent-of-code-2026-lean-day-06-obscured-airfield/
[forward]: https://github.com/franchb/advent-of-code-2026/blob/228dc897b1a63fdd9b8aefbae049ebbf3a12320f4ea7947bb360d63fd2dd4e1f/Day07/LavaFlows.lean
[elimination]: https://github.com/franchb/advent-of-code-2026/blob/228dc897b1a63fdd9b8aefbae049ebbf3a12320f4ea7947bb360d63fd2dd4e1f/Day07/LavaFlows/Equations.lean
[day7]: https://github.com/franchb/advent-of-code-2026/tree/228dc897b1a63fdd9b8aefbae049ebbf3a12320f4ea7947bb360d63fd2dd4e1f/Day07
[paper]: https://raw.githubusercontent.com/franchb/advent-of-code-2026/228dc897b1a63fdd9b8aefbae049ebbf3a12320f4ea7947bb360d63fd2dd4e1f/Day07/article.pdf
