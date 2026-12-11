---
title: "Advent of Code 2026 in Lean, Day 9 — The Loop That Closed Too Soon"
author: franchb
pubDatetime: 2026-12-09T10:00:00Z
draft: false
tags:
  - advent-of-code
  - lean
  - math
description: "Two repairs fit the same circuit board. Following six traces by hand explains why only one can get the ice cream machine running."
---

Draw a horizontal line in the second row of the public example and the printer can make a perfectly good little loop. Six traces take you back to your pencil mark. There are still 28 traces elsewhere on the board. Whether that's a problem depends on which half of Day 9 you're solving. [Peaceful Parlor puzzle][puzzle] · [Day 8 in Lean][day8]

## What can the printer draw already?

Every trace in the ice cream machine's board has two ports. A dot is a damaged trace whose shape is unknown, and a `#` blocks both incoming and outgoing connections. Here is the six-row sketch alongside what the local rules recover.

```text
Sketch   After local repair
...#..   F-7#F7
......   L.....
F...F.   F..JF.
L..7..   L..7..
......   F.....
...#..   L-J#LJ
```

Start at the top left. The board ends above the first cell and to its left, so its two ports must point right and down (`F`). The third cell has the top edge above and an obstruction to its right. It must point down and left (`7`). Both now point into the second cell. That uses both its ports, so I can draw the horizontal trace between them.

The Lean solver starts each dot with all six shapes. On each sweep, it asks of each shape, on each side, “Does any candidate next door agree about whether this edge is open?” If the answer is no, it crosses that shape out. Every sweep that changes the board shortens at least one list, so eventually a sweep changes nothing. [Candidate test and Part 1 proof][local]

That stopping point has a useful description. Write $D$ for the starting lists and $R(D)$ for the lists left at the end. Let $E$ be any _stable_ family, meaning every remaining shape has support on all four sides. Write $E \sqsubseteq D$ if each list in $E$ draws its shapes from the corresponding list in $D$. Then

$$
E \sqsubseteq D \iff E \sqsubseteq R(D).
$$

Why does $E$ survive a sweep? Each of its shapes can point to a supporting neighbor in $E$ itself. As long as the sweep starts with all of $E$, it keeps those witnesses too. A completed board is a particularly useful $E$ with just one shape per cell. If the solver leaves only one shape somewhere, every valid completion uses it. In the inclusion order this is a _coreflection_, the greatest stable family inside the sketch. [The equivalence in Lean][filter]

To price a trace, multiply its base cost by $1+r+1000c$, counting the row $r$ and column $c$ from zero. Look at the `L` in the second row. Its base cost is 11 and its factor is 2. That whole row contributes just 22 microseconds to the partial bill. The six rows together cost **290,521 µs**.

## The pencil mark in row two

Now the machine needs one closed circuit through every trace. In the second row, the `L` at the left already points right. Suppose the cell next to it runs straight. Its right neighbor must join that horizontal trace to the `7` above it. That gives this corner of the board.

```text
F-7
L-J
```

Follow it clockwise. Across the top, down the right, back across the bottom, up the left. All six cells have spent both ports. No choice in the rest of the sketch can attach a seventh cell to this loop.

Here are two full repairs of the original sketch. Both pass every local check. Try following the upper-left `F` in each one.

```text
Repair A   Repair B
F-7#F7     F-7#F7
L-JFJ|     L7|FJ|
F--JFJ     FJLJFJ
L--7L7     L7F7L7
F-7L7|     FJ|L7|
L-J#LJ     L-J#LJ
```

In A the three loops have lengths 6, 22, and 6. In B the corner in row two sends the walk on through the rest of the board. It takes 34 steps to return. The second row now costs 88,080 µs, and the whole circuit costs **662,985 µs**.

## A color that survives every step

Color the little loop in A blue and every other trace white. Both ends of every open edge have the same color. Could those two colors coexist in B? Start on a blue trace. Each step preserves the color, and the walk reaches every trace, so the whole board would have to be blue.

This is also a way to recognize the _coequalizer_ from category theory. Imagine giving each trace a label and requiring the two ends of every edge to agree. There's exactly one independent label choice per connected component. If $q$ sends each trace to its component, every such labeling $f$ factors uniquely as

$$
f = g \circ q,
$$

where $g$ labels the components. In Lean, `component_descent` proves this for any type of label. On a single circuit, `SingleCircuit.one_component` proves that the component type has exactly one element. [Component quotient and proofs][circuit]

The solver uses the six-cell argument on longer forced paths. Whenever a candidate would close a path into a cycle, it checks whether any trace would be left outside. Before returning a price, it checks the proposed board against the original clues and follows open ports from a root to verify that every trace is reachable. On my board, local repair priced 17,380 traces at **8,049,128,194 µs**. Ruling out premature loops resolved the remaining 1,656 without a guess. The single circuit costs **8,696,750,819 µs**. [Worked proof and diagrams (PDF)][paper]

To replay the two public totals from the solution repository, run both parts on the same sketch. [Example and executable][day9]

```sh
input=Day09/example.txt
lake exe day09 1 < "$input"
lake exe day09 2 < "$input"
```

[puzzle]: https://adventofcode.com/2026/day/9
[day8]: https://franchb.com/posts/advent-of-code-2026-lean-day-08-word-pass/
[local]: https://github.com/franchb/advent-of-code-2026/blob/2e3edaeebe089633f09d51bfe25531ed6994cd8552c64a229e931dd9989ca627/Day09/PeacefulParlor.lean
[filter]: https://github.com/franchb/advent-of-code-2026/blob/2e3edaeebe089633f09d51bfe25531ed6994cd8552c64a229e931dd9989ca627/Shared/DomainFilter.lean
[circuit]: https://github.com/franchb/advent-of-code-2026/blob/2e3edaeebe089633f09d51bfe25531ed6994cd8552c64a229e931dd9989ca627/Day09/PeacefulParlor/Circuit.lean
[paper]: https://raw.githubusercontent.com/franchb/advent-of-code-2026/2e3edaeebe089633f09d51bfe25531ed6994cd8552c64a229e931dd9989ca627/Day09/article.pdf
[day9]: https://github.com/franchb/advent-of-code-2026/tree/2e3edaeebe089633f09d51bfe25531ed6994cd8552c64a229e931dd9989ca627/Day09
