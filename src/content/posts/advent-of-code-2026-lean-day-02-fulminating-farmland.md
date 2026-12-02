---
title: "Advent of Code 2026 in Lean, Day 2 — When Blue Follows Blue"
author: franchb
pubDatetime: 2026-12-02T14:15:00Z
draft: false
tags:
  - advent-of-code
  - lean
  - math
description: "A second blue instruction costs a whole lap. That six-step move explains why sorting the colors once solves a robot’s greedy routing puzzle."
---

The two blue instructions in `obbvb` look redundant. Delete the second one and the robot finishes six waypoints earlier. I like this pair as a test case because a program can land on the right color after every instruction and still get the distance wrong.

On Day 1 I needed a strict inequality to decide who got third place. On Day 2 the word doing that work is _next_. The robot starts on red. The track repeats red, orange, yellow, green, blue, violet, and every instruction sends it to the **next** waypoint of the requested color. [Day 1 in Lean](https://franchb.com/posts/advent-of-code-2026-lean-day-01-dusty-shed/) · [Day 2 puzzle](https://adventofcode.com/2026/day/2)

## Table of contents

## The blue waypoint under the wheels

Number the track from zero. Blue appears at positions 4, 10, 16, and so on. In the public example, `o` takes the robot to position 1 and the first `b` takes it to 4. For the second `b`, position 4 has to be excluded. The next blue is at 10. Violet is one step farther, at 11, and the final blue is at 16.

| Instruction | Step length | Position |
| ----------- | ----------: | -------: |
| Start       |           — |        0 |
| `o`         |           1 |        1 |
| `b`         |           3 |        4 |
| `b`         |           6 |       10 |
| `v`         |           1 |       11 |
| `b`         |           5 |       16 |

I can skip directly to the next waypoint by splitting position $p$ into a lap number $a$ and a phase $s$, so $p=6a+s$ with $0\le s<6$. If the requested phase $c$ is still ahead, I stay on lap $a$. Otherwise I use lap $a+1$.

$$
N(p,c)=
\begin{cases}
6a+c & s<c,\\
6(a+1)+c & c\le s.
\end{cases}
$$

The Lean specification, `IsNext`, gives me three things to check about the computed position $q$. It must be strictly greater than $p$, it must have the requested phase, and it must come no later than any other position satisfying those two conditions. That last clause rules out jumping from 4 straight to 16 on the second blue. The lemma `next_spec` proves all three for any positive period. [Cyclic waypoint proof](https://github.com/franchb/advent-of-code-2026/blob/main/Shared/Cyclic.lean)

## Why one sort is enough

Part 2 lets me rearrange the program. At each step I have to pick whichever remaining instruction sends the robot farthest. From red, the available step lengths give each color a **rank**. Red is 6, violet 5, blue 4, green 3, yellow 2, and orange 1.

Take the public program `rybryb`. From red I can travel six steps to red, four to blue, or two to yellow. I take red twice. Once red runs out, blue takes me four steps and yellow only two, so I take blue. Now I’m standing on blue and there’s another blue available. That second blue buys the full six. The last two instructions are yellow. The rearranged word is `rrbbyy`, and the steps are $6+6+4+6+4+6=32$.

Why does sorting by the distances **from red** keep working after I leave red? Suppose the current color has rank $a$ and the remaining colors all have ranks at most $a$. A full lap would bring me back to the current color in six steps. A target of rank $b\le a$ occurs $a-b$ steps before that return. Its distance is

$$
6-(a-b)=6-a+b.
$$

With $a$ fixed, the largest remaining $b$ gives the longest step. After I take it, every color left has rank at most $b$. That gives me the same premise for the next instruction. It holds at the start because red has rank six. That induction lets me write the whole rearrangement as one sort.

```lean
def rearrange (program : List Color) : List Color :=
  program.mergeSort (fun c d ↦ decide (rank d ≤ rank c))
```

The theorem `rearrange_spec` checks two claims about that exact list. It is a permutation of the input, so every instruction is accounted for. The second claim, `Greedy 0`, follows the robot from position zero. At each step the chosen instruction lands at least as far along the track as any remaining alternative. [Rearrangement and proof](https://github.com/franchb/advent-of-code-2026/blob/main/Day02/FulminatingFarmland.lean)

## Where the missing four steps went

Six instructions could cover at most 36 waypoints. The example covered 32. I can account for all four missing steps in the color changes. Red to blue drops two ranks, blue to yellow drops two more, and repeated colors lose nothing.

In general, the starting rank is six. Each decrease ends at the same rank where the next step begins, so the intermediate ranks cancel. For a nonempty program with $m$ instructions and final rank $r$, the distance is

$$
D=6m-(6-r).
$$

Here’s a prediction you can try. Add another blue to `rybryb` and the total increases by six. Add an orange instead and the total increases by five. Both words gain one instruction, but only the second changes the final rank, from two to one. Run these from the solution repository. [Day 2 source and examples](https://github.com/franchb/advent-of-code-2026/tree/main/Day02)

```sh
lake exe day02 1 < Day02/example.txt         # 16
lake exe day02 2 < Day02/example-part2.txt   # 32
printf 'rybrybb\n' | lake exe day02 2        # 38
printf 'rybrybo\n' | lake exe day02 2        # 37
```

That same arithmetic checks my puzzle answer. My 1,078 instructions include orange, so the last rank is one. The greedy run travels $6\times1078-5=6463$ waypoints. The proof note walks through both parts, including the induction that connects individual legal moves to the endpoint the executable prints. [Three-page proof note](https://raw.githubusercontent.com/franchb/advent-of-code-2026/main/Day02/article.pdf)
