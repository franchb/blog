---
title: "Advent of Code 2026 in Lean, Day 8 — Six Steps Back to the Seed"
author: franchb
pubDatetime: 2026-12-08T10:00:00Z
draft: false
tags:
  - advent-of-code
  - lean
  - math
description: "A password starts 100 trillion letters farther into a growing word. Six reflections take its first letter back to a five-letter seed."
---

The public example starts with `abcde`. Part 2 asks for eight letters beginning at position `100000000000060`. The first one turns out to be the `e` at the end of the seed. It takes six steps to get from that enormous position back to the letter I can see. [Word Pass puzzle][puzzle] · [Day 7 in Lean][day7]

## A password across a join

At step 1, copy the first letter of `abcde` and append it. At step 2, read two letters starting at the second letter of the new word. That's `bc`, so append `cb`. Each step starts one letter farther in, reads one more letter, and reverses what it read. The vertical bar below marks where the new copy starts.

```text
Step 1   abcde       | a
Step 2   abcdea      | cb
Step 3   abcdeacb    | edc
Step 4   abcdeacbedc | caed
```

How much of the word does Part 1 need? If the seed has $s$ letters, the length after $k$ steps is

$$
L_k = s + \frac{k(k+1)}{2}.
$$

In the public example, step 10 ends at letter 60, exactly where the password begins. Stopping there would give me just the `d` at the end of that word. Step 11 adds eleven letters, the first seven of which are `ceacbed`. Reading across the join gives **`dceacbed`**.

The Lean solver stops when the whole window fits. Each legal step keeps the previous word as a prefix, so every later stage has precisely the same letters in that window. That's what `Stage.window_eq` proves. My Part 1 window fit after 55 steps and read **`gvcnrpvcfwrngvcn`**. [Stage definition and prefix proof][forward]

## Where did that letter come from?

Look at step 4 again, this time numbering the letters from **zero**. The old word has length 11. Reading the new block from left to right walks backward through the old word.

```text
new index      11  12  13  14
copied letter   c   a   e   d
source index    6   5   4   3
```

Say I've completed $k$ steps. The next step copies indices $k$ through $2k$, inclusive. Its first new letter, at $L_k$, comes from $2k$. Its second comes from $2k-1$. If the index I want is $i$, the offset into that block and the source index are

$$
\begin{aligned}
r &= i-L_k,\\
j &= 2k-r.
\end{aligned}
$$

For index 12 in the diagram, $k=3$ and $r=1$. That points to index 5. Index 5 was itself appended at step 1, which points all the way back to index 0, the seed's `a`.

For a distant index I first need to know which block supplied it. Write $T_k=k(k+1)/2$. Subtract the seed length and find the unique $k$ satisfying

$$
T_k \le i-s < T_{k+1}.
$$

The strict inequality on the right matters. An index exactly at the next block boundary belongs to the first letter of that next block. Lean's binary search returns $k$ together with proofs of both bounds. [Triangular-number search][search]

## Six reflections for one letter

The puzzle gives a one-based position, so the public Part 2 lookup starts at zero-based index `100000000000059`. Binary search gives $k=14142135$. The block begins at index `99999998250185`, putting the requested letter 1,749,874 places past its start. Reflecting that offset gives index `26534396` in the old word. Repeating the calculation takes me to `12147`, then `258`, `44`, `13`, and finally `4`. There it is, the `e` in `abcde`. Running the same lookup for the other seven indices gives **`edebcaac`**.

The proof follows a letter through a single extension. An index in the old prefix keeps its letter. An index in the appended block has the letter at its reflected source in the preceding word. Induction on the stage gives `Stage.get_eq_seedIndex`. Applying that lemma to each index lets Lean state the result as an equality between the two programs, for every positive start. [Random-access solver and proof][lookup]

```lean
theorem part2_spec
    (positive : 0 < start) :
    part2 seed start width =
      part1 seed
        (start + passwordShift)
        width
```

On my input the shift puts the start at `100000000001529`. The sixteen lookups spell **`gnfwrrncvgnfrpvg`**. To replay both public answers, pass the same example file to each part. [Example and executable][day8] · [Worked proof (PDF)][paper]

```sh
lake exe day08 1 < Day08/example.txt
lake exe day08 2 < Day08/example.txt
```

[puzzle]: https://adventofcode.com/2026/day/8
[day7]: https://franchb.com/posts/advent-of-code-2026-lean-day-07-lava-flows/
[forward]: https://github.com/franchb/advent-of-code-2026/blob/93a7f0895d2567f29bbbecc2ed99a86ad5b453009a6d2632af7779c6090feff2/Day08/WordPass.lean
[search]: https://github.com/franchb/advent-of-code-2026/blob/93a7f0895d2567f29bbbecc2ed99a86ad5b453009a6d2632af7779c6090feff2/Shared/Triangular.lean
[lookup]: https://github.com/franchb/advent-of-code-2026/blob/93a7f0895d2567f29bbbecc2ed99a86ad5b453009a6d2632af7779c6090feff2/Day08/WordPass/RandomAccess.lean
[day8]: https://github.com/franchb/advent-of-code-2026/tree/93a7f0895d2567f29bbbecc2ed99a86ad5b453009a6d2632af7779c6090feff2/Day08
[paper]: https://raw.githubusercontent.com/franchb/advent-of-code-2026/93a7f0895d2567f29bbbecc2ed99a86ad5b453009a6d2632af7779c6090feff2/Day08/article.pdf
