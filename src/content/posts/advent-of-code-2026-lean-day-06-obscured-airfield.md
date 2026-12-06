---
title: "Advent of Code 2026 in Lean, Day 6 — Two Corners Are Enough"
author: franchb
pubDatetime: 2026-12-06T10:00:00Z
draft: false
tags:
  - advent-of-code
  - lean
  - math
description: "Three lights are two wires from the same corner. A second corner tells them apart and gives a Lean solver coordinates for an entire airfield."
---

Start at light 4 in the example airfield and follow exactly two wires without turning back. You can end up at light 2, 6, or 3. One is the center of the grid. How could you tell which one if all you had was the wiring list?

```text
4 ── 9 ── 2
│    │    │
1 ── 6 ── 5
│    │    │
3 ── 8 ── 7
```

Measure again from light 2. This time the three distances are zero, two, and four. Light 6 is the only one two wires from **both** top corners. The same trick gives me coordinates for every light in the grid. [Obscured Airfield puzzle][puzzle] · [Day 5 in Lean][day5]

## Recovering a position from two distances

The manual gives me entries like `5-7,6,2`. That's one wire from 5 to each of 7, 6, and 2. I enter each wire in both directions. On a square grid at least two lights wide, a corner is easy to recognize from its list of neighbors. It has exactly two.

Suppose a side spans $w$ wires. From one corner, the opposite corner is $2w$ steps away. The other two are each $w$ steps away, and either one will do for my second measurement. Call the first corner $(0,0)$ and the second $(w,0)$. Let $a$ and $b$ be the shortest wire distances from those corners to an unknown light.

Walking one step to the right increases $a$ by one and decreases $b$ by one. Walking one step down increases both by one. That's why the **difference** of the readings tells me the column and their **sum** tells me the row. Written out, the distances are $a=x+y$ and $b=w-x+y$. Solving gives

$$
\begin{aligned}
x &= \frac{a-b+w}{2}, \\[4pt]
y &= \frac{a+b-w}{2}.
\end{aligned}
$$

Light 1 makes a good check on the signs. Starting at 4, I reach it in one step. Starting at 2, it takes three. With $w=2$, the formula puts light 1 at $(0,1)$, directly below 4. For light 6 the readings are two and two, which gives $(1,1)$.

## What Lean checks about the map

Two breadth-first searches compute the readings. Each frontier contains the lights one wire farther away than the previous frontier. Lean's `recover_corner_distances` proves the arithmetic inversion above. There's still a question about the input. What if the manual has an extra wire from 4 to 7?

The solver builds both a light-to-cell map and a cell-to-light map. It checks that every cell is occupied, that both lookups return to their starting point, and that each light's listed wires go to exactly the neighboring cells. A diagonal wire would violate that last condition in the picture above. The return type records what a successful check bought me. [Chart construction and proofs][solver]

```lean
def reconstruct (g : Graph) : Option {c : Chart // c.Valid g}
```

Inside the braces is a pair consisting of a chart and a proof about that particular graph. On a square with an odd number of lights per side, `part1_spec` uses the two lookups to prove that the returned ID uniquely occupies the middle cell. On my 41-by-41 grid, that light was **1365**.

## Turning the grid to match the survey

In the drawing, light 1 lies at $(0,1)$ and light 3 at $(0,2)$. The example survey puts them at $(11,20)$ and $(12,20)$. A step **down** on the drawing is therefore a step **right** on the airfield. From light 1 to light 2, the drawing goes two right and one up. The survey goes from $(11,20)$ to $(10,22)$, so the drawing's rightward step increases the survey's second coordinate. Swapping the axes and adding $(10,20)$ fits all three lights. It puts light 7 at **$(12,22)$**.

The program tries the eight symmetries of a square. For each choice of axes and signs $F$, light 1 fixes the translation. If its local and surveyed positions are $u_1$ and $s_1$, the surveyed position of any local cell $u$ is

$$
T_F(u)=s_1+F(u-u_1).
$$

Lights 2 and 3 filter those eight choices. I only need agreement on the light the puzzle asks about. Lean's `part2_spec` says that the solver returns a point exactly when some fitting frame puts the target there and every fitting frame gives the same point. [Agreement lemma][consensus]

On my airfield, light 2026 landed at **$(35,51)$**. The survey put lights 1, 2, and 3 at $(47,30)$, $(29,59)$, and $(56,35)$. Counting wires from light 2026 to them gives 33, 14, and 37. Here's the catch if you try to solve Part 2 from those three numbers alone. The neighboring diagonal point $(34,50)$ has exactly the same three Manhattan distances. What distinguishes the two is the orientation that fits the rest of the grid.

To replay the public example, the second command selects its survey points and its target, light 7. The commands print `6` and `12,22`. [Public example and executable][day6] · [Illustrated proof (PDF)][paper]

```sh
lake exe day06 1 < Day06/example.txt
lake exe day06 2 --example < Day06/example.txt
```

[puzzle]: https://adventofcode.com/2026/day/6
[day5]: https://franchb.com/posts/advent-of-code-2026-lean-day-05-rhythmic-factory/
[solver]: https://github.com/franchb/advent-of-code-2026/blob/cfa02af187f0ca79b0483da3c6938115d632acb585a10bbde7af4d315f623583/Day06/ObscuredAirfield.lean
[consensus]: https://github.com/franchb/advent-of-code-2026/blob/cfa02af187f0ca79b0483da3c6938115d632acb585a10bbde7af4d315f623583/Shared/Consensus.lean
[day6]: https://github.com/franchb/advent-of-code-2026/tree/cfa02af187f0ca79b0483da3c6938115d632acb585a10bbde7af4d315f623583/Day06
[paper]: https://raw.githubusercontent.com/franchb/advent-of-code-2026/cfa02af187f0ca79b0483da3c6938115d632acb585a10bbde7af4d315f623583/Day06/article.pdf
