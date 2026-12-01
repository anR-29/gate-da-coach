# Day 32 · Four algos for sorting questions

**Newest algo** · Try this first: after two passes, must the first two numbers be the two smallest? **Yes for selection. No for insertion:** it has only looked at the first three numbers.

## Remember this picture

One **pass** means one outer-loop iteration. Here we sort smallest first. Watch what happens to **the same four cards** after one pass:

<figure class="fig"><svg viewBox="0 0 480 148" role="img" aria-label="Starting at 5, 2, 4, 1: selection fixes 1 on the left; insertion sorts the first two cards; bubble fixes 5 on the right." xmlns="http://www.w3.org/2000/svg">
<g fill="currentColor" font-size="15"><text x="8" y="22">Start</text><text x="8" y="59">Selection</text><text x="8" y="96">Insertion</text><text x="8" y="133">Bubble →</text></g>
<rect x="134" y="37" width="34" height="30" rx="6" fill="var(--good-bg)"/><rect x="134" y="74" width="86" height="30" rx="6" fill="var(--info-bg)"/><rect x="287" y="111" width="36" height="30" rx="6" fill="var(--good-bg)"/>
<g fill="currentColor" font-size="16" text-anchor="middle"><text x="151 202 253 304" y="22">5241</text><text x="151 202 253 304" y="59">1245</text><text x="151 202 253 304" y="96">2541</text><text x="151 202 253 304" y="133">2415</text></g>
<g fill="var(--text2)" font-size="13"><text x="335" y="59">1 is final</text><text x="335" y="96">2, 5 sorted so far</text><text x="335" y="133">5 is final</text></g></svg><figcaption>Green = final slot. Blue = sorted so far; a later number may still enter.</figcaption></figure>

1. **Selection:** find the smallest remaining item. Swap it into the first remaining slot.
2. **Insertion:** pick the next card. Slide larger cards right until it fits. Leave equal cards alone.
3. **Bubble:** scan neighbours **left to right**. Swap only if the left one is larger. The largest remaining card ends up on the right.

## Which algo?

| What does the question ask? | What should you look at? |
|---|---|
| **A1.** Where is an item after a pass? Which sort produced this array? | The part that the pass fixes or leaves untouched. |
| **A2.** How many adjacent swaps or insertion shifts? Which missing key fits a swap count? | Pairs in the wrong order, not just neighbours. |
| **A3.** How many comparisons? Which sort is faster here? | The actual loop bounds and what stops the loop. |
| **A4.** Can equal records change order? Which statement must hold? | Label the equal keys. Try the smallest input that can break the claim. |

## Algo A1 · Read a pass

**Given:** an array, a sort and a pass number. **Find:** the new array, or the sort that could have made it.

1. Selection after $k$ passes: the **first $k$ slots** contain the $k$ smallest keys in order.
2. Insertion after $k$ passes: sort **only the first $k+1$ original keys**. Copy the rest unchanged.
3. Bubble after $k$ passes: the **last $k$ slots** hold the largest keys in order. A small key moves left by **at most one slot per pass**. These are quick rejection tests; if two options survive, trace them.

**Try:** `[4, 2, 5, 1, 3]` becomes `[2, 4, 5, 1, 3]` after two passes. Which sort?

| Pass | Selection | Insertion | Bubble |
|---|---|---|---|
| 1 | `1 2 5 4 3` | `2 4 5 1 3` | `2 4 1 3 5` |
| 2 | `1 2 5 4 3` | `2 4 5 1 3` | `2 1 3 4 5` |

**Answer: insertion.** A pass still counts if nothing moves.

**With less work**

1. Selection would put `1` first. Bubble would put `5` last. Neither happened.
2. Sort just `[4, 2, 5]` and keep `[1, 3]`. It matches.

## Algo A2 · Count wrong pairs

**Given:** keys in input order. **Find:** bubble swaps, insertion shifts, or minimum adjacent swaps.

1. Under each key, count the **strictly smaller** keys to its right. Add the counts. This is the number of **inversions**.
2. Swapping two out-of-order neighbours fixes exactly their pair. No other pair changes order. So bubble swaps = insertion shifts = inversions. A long-distance selection swap can fix several at once.

**Try:** In `[6, 2, 5, x]`, which values among `1, 3, 4, 7` need exactly four insertion shifts?

1. Ignore `x` first. `(6,2)` and `(6,5)` already need two shifts.
2. Need two more: exactly two of `6, 2, 5` must exceed `x`.
3. `3` and `4` both work; `1` adds three shifts and `7` adds none.

**With less work**

1. Sort the fixed cards mentally: `2 | 5, 6`.
2. Place `x` at the bar so it passes only `5` and `6`. The interval is $2\le x<5$. Select **3 and 4**.

**Topic mix · probability.** Four distinct cards are shuffled uniformly. What is the *average* number of bubble swaps?

1. There are six pairs of cards.
2. Each pair is equally likely to appear in either order. It contributes one swap half the time.
3. Add the six averages: $6\times\tfrac12=3$. The pairs do **not** have to be independent to add their averages.

**With less work**

1. Pair each shuffle with its reverse. Every one of the six pairs is backwards in exactly one of the two shuffles.
2. Their swap counts add to six, so the average is **three**. No need to list 24 shuffles.

## Algo A3 · Count the work the question names

**Given:** a loop, an input and a counting rule. **Find:** comparisons, actual exchanges, or time. A comparison can happen without a swap.

| Sort | Fast way to count |
|---|---|
| Selection | Scan lengths: $(n-1)+(n-2)+\cdots+1=n(n-1)/2$ key comparisons, even if sorted. At most $n-1$ actual exchanges. A swap with itself only counts if the question counts swap *statements*. |
| Insertion | Each shift costs one successful key comparison. Also count one failed key comparison if the key **does not reach the front**. Time is $\Theta(n+I)$ for $I$ inversions. Binary search can save comparisons but not array shifts. |
| Bubble | With a shrinking right end, pass lengths are $n-1,n-2,\ldots,1$. With early exit, include the first pass with no swaps if the loop reaches it. Without the flag, count every pass. |

**Try:** `[1, 2, 5, 3, 4]`. How many times does insertion sort compare a key with a card to its left? Do not count index checks.

1. Insert `2`, then `5`: one comparison each.
2. `3` passes `5` and stops at `2`: two comparisons.
3. `4` passes `5` and stops at `3`: two comparisons. Total **6**.

**With less work**

1. Only `5` is out of place: two shifts.
2. `1` stays first, so each of the four insertions also makes one final failed comparison: **2 + 4 = 6**.

## Algo A4 · Test a property

**Given:** a rule about ties, writes or time. **Find:** whether it must hold.

1. **Stable** means equal keys leave in their original order. Mark them `3a` and `3b` so you can see a change.
2. For a claim about time, try sorted, reversed, or `[2, 3, …, n, 1]`. Ask what moves and what still gets compared. All three standard array sorts here use constant extra space; all three can take quadratic time.
3. One counterexample rules out “always”. To accept “always”, give a reason that works for every input.

**Try:** Can standard selection sort reverse two equal keys even if it always picks the **first** minimum?

1. Start with `[3a, 3b, 1]`.
2. The first swap gives `[1, 3b, 3a]`. The remaining equal keys stay put.
3. **Yes.** With strict `>` instead, insertion and bubble never cross two equal keys, so those versions are stable.

**With less work**

1. Watch just `3a`: it jumps over `3b` to reach the last slot.
2. That single jump breaks stability. No need to trace the whole sort.

## Mixed topics

**When the question mixes subjects:** stop as soon as sorting gives you the number or order you need. Then switch to the other subject.

| Second subject | Bridge from sorting |
|---|---|
| Probability / counting | Count shuffles with the required number of inversions. For a uniform shuffle, divide by the total number of shuffles only if asked for a probability. |
| Determinants | Each adjacent row exchange flips the sign. If the rows are a shuffled identity matrix, sort the **row labels** and use only odd/even parity. |
| Python records | For two stable sorting calls, the **last** call decides the groups. The earlier call decides the order *inside* each group. |
| Median / budgets | A median is a rank: how many minimum-first passes fix that slot? For repeated searches, pay the sorting cost **once**, then add the per-search cost. |

## Where the types came from

| Pattern checked | Paper examples |
|---|---|
| Passes / intermediate arrays | DA 2024; CSE 1995 Q12 |
| Inversions / unknown key / random order | DA 2025; CSE 2000 Q17 and 2003 Q61 |
| Comparisons vs shifts; few inversions | CSE 2003 Q22 and Q62; 2021 Set 1 Q9 |
| Stability / worst-case swaps | CSE 1999 Q1.12, 2006 Q14, 2009 Q11, 2013 Q6 |

The worked examples and practice variants are original. In mixed questions, do the sorting part first; then use the second subject on that result (for example, count pairs **then** take their average).
