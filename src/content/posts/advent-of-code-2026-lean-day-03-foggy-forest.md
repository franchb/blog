---
title: "Advent of Code 2026 in Lean, Day 3 — Four Trees, One Square"
author: franchb
pubDatetime: 2026-12-03T11:00:00Z
draft: false
tags:
  - advent-of-code
  - lean
  - math
description: "Nine trees make five squares along the grid and a sixth at a tilt. Counting each one exactly once leads from a quarter-turn to a quotient in Lean."
---

I can see five squares in these nine trees by following the rows and columns. Four small squares meet at the center, and a large one surrounds them. To find the sixth, put a finger on A and trace A, B, C, D. The letters mark trees just like the hashes.

```text
#..A..#
.......
.......
D..#..B
.......
.......
#..C..#
```

That sixth square is the change from Part 1 to Part 2 of _Foggy Forest_. Part 1 asks for axis-aligned squares with trees at all four corners. Part 2 allows any rotation. Extra trees along an edge or inside a square are fine, which is why the tree in the middle can belong to four small squares and sit inside two larger ones. [Day 3 puzzle](https://adventofcode.com/2026/day/3) · [Day 2 in Lean](https://franchb.com/posts/advent-of-code-2026-lean-day-02-fulminating-farmland/)

## Where to start a tilted square

For Part 1, I only need a top-left tree and a positive side length. Take a step right, then take a step down by the same amount. Those two steps determine the other three corners. For Part 2, a tilted square can have bare ground at the top-left corner of its **bounding box**. On the map above that spot happens to contain a tree, but erasing it leaves the square ABCD intact.

I start at the square’s topmost vertex, choosing the leftmost one if two share the top row. Exactly one of its two neighbors lies to the right. In row-column coordinates, the step to that neighbor goes down $u\ge 0$ rows and right $v>0$ columns. Turning it clockwise through a right angle gives the next step.

$$
(u,v)\longmapsto(v,-u).
$$

On the map, A to B is $(3,3)$ and B to C is $(3,-3)$. The same rule handles a square whose first edge goes one down and three right. The next edge goes three down and one left. Both have squared length $1^2+3^2=10$, and they meet at a right angle.

The whole square fits in an axis-aligned box of span $u+v$. A box origin $(r,c)$ and the two offsets now give me an **address** $(r,c,u,v)$. I can recover it from four unordered corners. The smallest row and smallest column give $r$ and $c$. The chosen top vertex lies $u$ columns from the left edge. Subtracting $u$ from the box span gives $v$. This is what Lean proves in `corners_unique`. Setting $u=0$ recovers Part 1. [Bounding-box proof](https://github.com/franchb/advent-of-code-2026/blob/main/Day03/FoggyForest/Rotation.lean)

## What the quotient forgets

ABCD and CADB are quite different instructions for a walk. As lists of which trees I found, they report the same square. Four distinct corners admit $4!=24$ orderings. On the six-square map I could write 144 such lists. I want six entries in my answer.

In Lean, a `Presentation` contains an ordered list of vertices and a proof that it lists the four corners of a valid square. Two presentations are related when their lists are permutations. A square is the class of all the presentations related in this way.

```lean
abbrev SquareClass (f : Forest) := Quotient (reordering f)
```

What can I ask about a class once I’ve forgotten the ordering? “Is A one of the corners?” has the same answer for every ordering. “Is A first?” changes when I move A to the end. That distinction is the universal property of the quotient. If $q$ sends a presentation to its class, any measurement $g$ that survives reordering determines exactly one measurement $h$ on classes satisfying

$$
h(q(p))=g(p).
$$

I get $h$ by picking any list for the square and applying $g$. Reordering invariance makes the choice harmless. Uniqueness follows because every class has a list I can pick. In the category of sets, this makes $q$ a **coequalizer**. The two maps it coequalizes pick the first or second list from each pair of reorderings. The theorem `square_descent` checks the factorization, and `unique_index` proves that every class has exactly one index in the list the executable counts. [Quotient and counting proofs](https://github.com/franchb/advent-of-code-2026/blob/main/Day03/FoggyForest/Quotient.lean)

## A count I can check by hand

Fill every position of a seven-by-seven map with a tree. A bounding box of span $s$ can start in $7-s$ rows and $7-s$ columns. In each box I can choose $u$ from zero to $s-1$, and $v=s-u$ is then fixed. Summing over the six possible spans gives

$$
\sum_{s=1}^{6} s(7-s)^2=196.
$$

On my actual map the solver found 329 axis-aligned squares and 1,622 squares across all rotations. I checked the larger number from the diagonals. For each pair of trees, turn the pair through a right angle about its midpoint and look for trees at both new endpoints. Exactly 3,244 pairs passed. Every square supplied both of its diagonals, so dividing by two gave 1,622 again.

Both commands below use the nine-tree map from the opening. The first prints 5 and the second prints 6. [Example and solver](https://github.com/franchb/advent-of-code-2026/tree/main/Day03) · [Five-page illustrated proof (PDF)](https://raw.githubusercontent.com/franchb/advent-of-code-2026/main/Day03/article.pdf)

```sh
lake exe day03 1 < Day03/example-part2.txt
lake exe day03 2 < Day03/example-part2.txt
```
