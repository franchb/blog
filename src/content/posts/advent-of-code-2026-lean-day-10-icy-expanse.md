---
title: "Advent of Code 2026 in Lean, Day 10 — The Two Robots That Set the Pace"
author: franchb
pubDatetime: 2026-12-10T10:00:00Z
draft: false
tags:
  - advent-of-code
  - lean
  - math
description: "Three robots need 8, 8, and 12 moves to reach shelter. Why do they need 21 commands when all three hear every command? Two robots give the lower bound."
---

On command 12, the middle robot reaches its shelter. On command 16, I send it back out. Four commands later only the left robot is safe. One last **down** brings the middle and right robots home together. Why spend 21 broadcasts on three robots when the longest individual route takes only 12 moves? [Icy Expanse puzzle][puzzle] · [Day 9 in Lean][day9]

## Three paths and two ways to pay

Here is the first public region. Each `@` is a robot, each `S` is a shelter, and the walls keep these three robots in separate mazes.

```text
###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################
```

Trace the left robot down four squares and right four. Eight moves suffice, and its destination is eight squares away even if you ignore the walls. The middle robot can take the same two legs in the opposite order. The right robot needs a detour around a wall. Its shortest route is `DDDDRRUURRDD`, twelve moves.

With a separate address for each robot, I pay for every step. The total is $8+8+12=28$. The Lean solver also handles shared corridors. It matches robots to distinct shelters at minimum total walking distance, then checks a schedule that achieves that cost without a collision. The matching bounds every legal schedule from below, and replaying the moves shows that the bound can be reached. [Individual-move solver and proof][individual]

## Take one robot off the map

In broadcast mode I pay once per letter. Every robot tries the same direction. A wall can keep one robot still while another moves, and a sheltered robot keeps listening. This word works on the map above.

```text
RRRRD LLLL DDDD RR UU RR DD
```

The spaces just make runs of commands easier to read. To see why the word is shortest, erase one `@` with a pencil and turn that square back into floor. The robots are walled off from one another, so erasing one cannot change how the other two respond. I ran the same Lean solver three times.

| Robots left on the map | Shortest broadcast |
| ---------------------- | -----------------: |
| Left and middle        |                 12 |
| Left and right         |                 12 |
| Middle and right       |                 21 |

The last row settles it. Any word that shelters all three must shelter the middle and right robots, and that pair alone needs 21 letters. The word above achieves 21 with the left robot still on the map. Those two facts prove the minimum. [Broadcast solver][broadcast]

## What the projection preserves

Let $L_i$ be the set of words that leave robot $i$ in shelter. A word can belong to $L_i$ even if one more letter takes it out again. For robots in separate components the successful group broadcasts are exactly

$$
L_{\mathrm{group}} = \bigcap_i L_i.
$$

There is a small piece of category theory behind the pencil trick. The direction words form a monoid $M$ under concatenation. Independent control lets me choose a command word for each robot. Broadcasting restricts that choice along the diagonal $\Delta(w)=(w,\ldots,w)$. In the resulting product of $M$-sets, projecting onto two robots commutes with reading any word. I can cross out the third robot before or after sending the commands and get the same pair of positions.

The independence assumption matters. When robots share a corridor, removing one can free the square its neighbor wants to enter. Lean searches the entire group configuration. At each state the farthest distance to a nearest shelter is a lower bound on the broadcasts still needed. The solver uses that estimate in A*, replays its candidate word, and checks the search labels to rule out every shorter word. [Shortest-word certificate][certificate] · [Article and proofs (PDF)][paper]

The public regions need **28, 36, and 48** individually addressed moves, or **21, 16, and 34** broadcasts. Multiplying within each part gives **48,384** and **11,424**. On my input the two products are **56,958,648,320** and **1,061,886,400**. To replay the public example from the [solution repository][solution], run both modes on the same file.

```sh
lake exe day10 1 < Day10/example.txt
lake exe day10 2 < Day10/example.txt
```

[puzzle]: https://adventofcode.com/2026/day/10
[day9]: https://franchb.com/posts/advent-of-code-2026-lean-day-09-peaceful-parlor/
[individual]: https://github.com/franchb/advent-of-code-2026/blob/efc91d885eb4cef45747cb322144c89297875bc9300772dc05417e9e4aa7a654/Day10/IcyExpanse.lean
[broadcast]: https://github.com/franchb/advent-of-code-2026/blob/efc91d885eb4cef45747cb322144c89297875bc9300772dc05417e9e4aa7a654/Day10/IcyExpanse/Broadcast.lean
[certificate]: https://github.com/franchb/advent-of-code-2026/blob/efc91d885eb4cef45747cb322144c89297875bc9300772dc05417e9e4aa7a654/Shared/ShortestWord.lean
[paper]: https://raw.githubusercontent.com/franchb/advent-of-code-2026/efc91d885eb4cef45747cb322144c89297875bc9300772dc05417e9e4aa7a654/Day10/article.pdf
[solution]: https://github.com/franchb/advent-of-code-2026/tree/efc91d885eb4cef45747cb322144c89297875bc9300772dc05417e9e4aa7a654/Day10
