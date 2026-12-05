---
title: "Advent of Code 2026 in Lean, Day 5 — Two Ways to Reach 99"
author: franchb
pubDatetime: 2026-12-05T10:00:00Z
draft: false
tags:
  - advent-of-code
  - lean
  - math
description: "Two button sequences leave a microwave displaying 99. How much of their history can a Lean solver forget when it has three presses, or as many as it likes?"
---

I can make the example microwave display 99 by pressing `[9]` twice. There's a stranger route. Press `[9]`, then `[oct]`. Nine in octal is written `11`, so those are the digits now on the screen. Press `[1->9]` to replace both ones with nines. Same 99.

Day 5 asks for the sum of all the numbers I can put on that screen, starting from zero. Both routes earn me a single contribution of 99. But there's one difference I can't throw away yet. With a budget of three presses, the first route leaves me time to append another nine and reach 999. The second route has spent its last press. [Rhythmic Factory puzzle][puzzle] · [Day 4 in Lean][day4]

## What fits in three presses?

After one press on the example keypad, the only possible displays are 0 and 9. From 9, all six buttons are worth trying by hand.

| Button   | Display after pressing it at 9 |
| -------- | -----------------------------: |
| `[9]`    |                             99 |
| `[*9]`   |                             81 |
| `[/2]`   |                              4 |
| `[1->9]` |                              9 |
| `[oct]`  |                             11 |
| `[bksp]` |                              0 |

Four of these displays are new. Division rounds down, and backspace on a one-digit number returns to zero. At this point I know exactly which six values can still serve as the starting point for my third press.

I keep a set $B_k$ for each press budget $k$. Before the first press it contains only zero. Write $f_a(x)$ for the result of pressing button $a$ at display $x$, and $K$ for the keypad. To extend the budget by one, I keep the displays I already had and add the results of pressing any button on each of them.

$$
B_{k+1}=B_k\cup\bigcup_{a\in K} f_a[B_k].
$$

The first term lets me stop early. A microwave with only an append-two button makes this easy to see. With up to three presses I can reach 0, 2, 22, and 222. Keeping only the endpoints of exactly three presses would leave me with 222 alone.

Lean's `mem_ball` proves the recurrence in both directions. Appending the last button to a sequence that reached its predecessor gives a witness for each newly added display. Going backwards, peel the last button off any nonempty legal sequence and its predecessor must already be in the previous set. The empty sequence accounts for zero. On the public keypad the four layers contribute 1, 1, 4, and 16 **new** displays. Their sums are $0+9+195+4064=4268$. [Bounded reachability proof][bounded]

## What fits on four digits?

Part 2 gives me unlimited presses and a screen that holds at most four digits. If doubling would take 8,192 to 16,384, the display stays at 8,192. I check the limit after every press. In Lean a `Display` is a `Fin 10000`, a natural number paired with a proof that it is below 10,000. Here is the whole overflow rule.

```lean
def guardedPress (display : Display) (key : Button) : Display :=
  let next := press display.val key
  if h : next < 10000 then ⟨next, h⟩ else display
```

Now both routes to 99 leave exactly the same future available. My solver keeps a list of displays waiting to be explored. The first time it takes a display off the list, it marks the display as seen and adds all of its button successors. The next time it encounters that display, it can discard the entry. [Button semantics in Lean][solver]

The list can grow even as the search makes progress. To see why the program terminates, Lean compares the two coordinates below from left to right.

$$
\bigl(10{,}000-|\mathrm{seen}|,\ |\mathrm{todo}|\bigr).
$$

A first visit decreases the left coordinate. A repeated visit leaves the left coordinate alone and decreases the right. This explains why a button that repeatedly overflows can never trap the search in a loop.

What does an empty list prove? Every visited display has a legal route from zero, because each entry came from an actual button press or was zero itself. And every successor of a visited display has now been visited. The result is the **least closed set containing zero**. The word “least” earns its place here. On a microwave with only backspace, the entire four-digit range is closed under the button. The reachable set is just $\{0\}$. Lean's `mem_closure` proves that membership in the computed set is equivalent to reachability by legal presses. [Finite reachability proof][closure]

## The last display

On my keypad, Part 1 reached 86 displays summing to **17,816**. Part 2 reached 8,591 displays summing to **39,998,223**. As a check, I ran a second search in order of increasing path length. After eleven presses it had found 8,590 displays. The twelfth press brought the tally to 8,591 with a single new number, **9,139**. One shortest route ends by multiplying 1,826 by five to get 9,130, then replacing its zero with a nine.

The public keypad has its own pair of answers. These commands print `4268` and `35332647`. The last step in both Lean proofs is that any two duplicate-free lists of the same displays differ only by a permutation, so adding them gives the same result. [Public keypad and Lean executable][day5] · [Three-page article with proofs (PDF)][paper]

```sh
lake exe day05 1 < Day05/example.txt
lake exe day05 2 < Day05/example.txt
```

[puzzle]: https://adventofcode.com/2026/day/5
[day4]: https://franchb.com/posts/advent-of-code-2026-lean-day-04-perilous-pier/
[bounded]: https://github.com/franchb/advent-of-code-2026/blob/acb74264ca3b44647497abd130f76254bb64e9783483a3da6e00885ca950062c/Shared/Reachability.lean
[solver]: https://github.com/franchb/advent-of-code-2026/blob/acb74264ca3b44647497abd130f76254bb64e9783483a3da6e00885ca950062c/Day05/RhythmicFactory.lean
[closure]: https://github.com/franchb/advent-of-code-2026/blob/acb74264ca3b44647497abd130f76254bb64e9783483a3da6e00885ca950062c/Shared/Reachability/Closure.lean
[day5]: https://github.com/franchb/advent-of-code-2026/tree/acb74264ca3b44647497abd130f76254bb64e9783483a3da6e00885ca950062c/Day05
[paper]: https://raw.githubusercontent.com/franchb/advent-of-code-2026/acb74264ca3b44647497abd130f76254bb64e9783483a3da6e00885ca950062c/Day05/article.pdf
