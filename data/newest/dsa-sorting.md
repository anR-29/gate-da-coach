# Day 32 · Four algos for sorting questions

**Newest algo** · Try this first: after two passes, must the first two numbers be the two smallest? **Yes for selection. No for insertion:** it has only looked at the first three numbers.

## Remember this picture

One **pass** means one outer-loop iteration. Here we sort smallest first. Watch what happens to **the same four cards** after one pass:

<figure class="fig"><svg viewBox="0 0 480 148" role="img" aria-label="Starting at 5, 2, 4, 1: selection fixes 1 on the left; insertion sorts the first two cards; bubble fixes 5 on the right." xmlns="http://www.w3.org/2000/svg">
<g fill="currentColor" font-size="15"><text x="8" y="22">Start</text><text x="8" y="59">Selection</text><text x="8" y="96">Insertion</text><text x="8" y="133">Bubble →</text></g>
<rect x="134" y="37" width="34" height="30" rx="6" fill="var(--good-bg)"/><rect x="134" y="74" width="86" height="30" rx="6" fill="var(--info-bg)"/><rect x="287" y="111" width="36" height="30" rx="6" fill="var(--good-bg)"/>
<g fill="currentColor" font-size="16" text-anchor="middle"><text x="151 202 253 304" y="22">5241</text><text x="151 202 253 304" y="59">1245</text><text x="151 202 253 304" y="96">2541</text><text x="151 202 253 304" y="133">2415</text></g>
<g fill="var(--text2)" font-size="13"><text x="335" y="59">1 is final</text><text x="335" y="96">2, 5 sorted so far</text><text x="335" y="133">5 is final</text></g></svg><figcaption>Green = final slot. Blue = sorted so far; a later number may still enter.</figcaption></figure>

1. **Selection** looks at *all four* cards. The smallest is `1`. Exchange it with the first card, `5`: `1 2 4 5`.
2. **Insertion** looks at *just the next card*, `2`. Slide `5` right and put `2` in the gap: `2 5 | 4 1`. The bar separates the cards read so far from the untouched cards.
3. **Bubble** compares neighbours from left to right. The `5` first crosses `2` → `2 5 4 1`, then `4` → `2 4 5 1`, then `1` → `2 4 1 5`. All three comparisons belong to **one** pass.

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

### Worked example · Which sort made this snapshot?

**Given:** Start `4 2 5 1 3`. After two passes: `2 4 5 1 3`.

**Find:** Was it selection, insertion or left-to-right bubble? Each sort starts from the **original** array.

**1. Try selection.** Pass 1: the smallest of all five keys is `1`. Swap `4` and `1` → `1 | 2 5 4 3`. Pass 2: the smallest remaining key is `2`, already in its slot → `1 2 | 5 4 3`. **No match:** the snapshot starts with `2`.

**2. Try insertion.** Start with `4 | 2 5 1 3`.

| Pass | What do we do with the next key? | Result |
|---|---|---|
| 1: pick `2` | `4 > 2`, so slide `4` right. Put `2` in the empty first slot. | `2 4 \| 5 1 3` |
| 2: pick `5` | `4 > 5` is false. Leave `5` where it is. The pass counts even with no shift. | `2 4 5 \| 1 3` |

**3. Try bubble.** In pass 1, `4` crosses `2` but stays before `5`. Then `5` crosses `1` and `3` → `2 4 1 3 | 5`. In pass 2, `2` stays before `4`; `4` crosses `1` and `3` → `2 1 3 | 4 5`. **No match:** the snapshot ends with `3`.

> **Answer: insertion sort.** Remove the bar from its pass-2 result: all five positions match.

**With less work**

1. Selection would put `1` first. Bubble would put `5` last. Neither happened.
2. Sort just `[4, 2, 5]` and keep `[1, 3]`. It matches.

## Algo A2 · Count wrong pairs

**Given:** keys in input order. **Find:** bubble swaps, insertion shifts, or minimum adjacent swaps.

1. Under each key, count the **strictly smaller** keys to its right. Add the counts. This is the number of **inversions**.
2. Swapping two out-of-order neighbours fixes exactly their pair. No other pair changes order. So bubble swaps = insertion shifts = inversions. A long-distance selection swap can fix several at once.

### Worked example · Find a missing key from the shift count

**Given:** `[6, 2, 5, x]`. Insertion sort shifts a larger card one slot right each time. Writing the picked card into the gap is **not** another shift.

**Find:** Which of `1, 3, 4, 7` can replace `x` so that the whole sort takes **exactly four shifts**?

1. Pick `2`. Slide `6` right and insert `2`: `2 6 | 5 x`. **One shift so far.**
2. Pick `5`. Slide `6` right; stop at `2`: `2 5 6 | x`. **Two shifts so far.**
3. Pick `x`. Start again from `2 5 6 | x` for **each** option. Check cards from right to left:

| Try `x` | Which cards slide right to make room? | Whole-sort shifts |
|---|---|---|
| `1` | `6`, `5`, `2` — all larger | 2 + 3 = 5 |
| `3` | `6`, `5`; stop at `2` | **2 + 2 = 4** |
| `4` | `6`, `5`; stop at `2` | **2 + 2 = 4** |
| `7` | None: `6` is already smaller | 2 + 0 = 2 |

> **Answer: `3` and `4`.** For example, with `x = 3` the last insertion gives `2 3 5 6`; only `5` and `6` moved right in that pass.

**With less work**

1. Sort the fixed cards mentally: `2 | 5, 6`.
2. Place `x` at the bar so it passes only `5` and `6`. The interval is $2\le x<5$. Select **3 and 4**.

### Worked example · Sorting × probability

**Given:** Cards `1, 2, 3, 4`. Every starting order is equally likely. Bubble sort swaps out-of-order neighbours until the cards are ascending.

**Find:** The **average** number of swaps across all starting orders.

1. Follow just cards `1` and `3`. If `3` starts before `1`, they must cross once to finish in the right order. If `1` starts before `3`, they never cross. This is true even if other cards start between them.
2. The two orders are equally likely. This pair's average contribution is $(1\text{ swap})\times\tfrac12+(0\text{ swaps})\times\tfrac12=\tfrac12$.
3. List the pairs once: `12, 13, 14`, then `23, 24`, then `34`. Here `13` means the pair of cards `1` and `3`. That gives **3 + 2 + 1 = 6 pairs**.
4. Each contributes the same half-swap on average. Add: $6\times\tfrac12=3$.

> **Answer: 3 swaps on average.** A single run has a whole-number count: `1 2 3 4` needs 0 swaps and `4 3 2 1` needs 6.

**With less work**

1. Read a shuffle backwards. A card pair that was in order is now backwards, and vice versa.
2. A shuffle with $k$ wrong pairs therefore has a reverse with $6-k$. They are equally likely, so their mean is $(k+6-k)/2=3$. This pairs up all the shuffles.

## Algo A3 · Count the work the question names

**Given:** a loop, an input and a counting rule. **Find:** comparisons, actual exchanges, or time. A comparison can happen without a swap.

| Sort | Fast way to count |
|---|---|
| Selection | Scan lengths: $(n-1)+(n-2)+\cdots+1=n(n-1)/2$ key comparisons, even if sorted. At most $n-1$ actual exchanges. A swap with itself only counts if the question counts swap *statements*. |
| Insertion | Each shift costs one successful key comparison. Also count one failed key comparison if the key **does not reach the front**. Time is $\Theta(n+I)$ for $I$ inversions. Binary search can save comparisons but not array shifts. |
| Bubble | With a shrinking right end, pass lengths are $n-1,n-2,\ldots,1$. With early exit, include the first pass with no swaps if the loop reaches it. Without the flag, count every pass. |

### Worked example · A comparison can count even when nothing moves

**Given:** `[1, 2, 5, 3, 4]`. Insertion sort asks `left card > picked key?` before each shift. Count both **yes** and **no**; ignore index checks.

**Find:** How many key comparisons does the whole sort make?

1. Put the bar after `1`: `1 | 2 5 3 4`. The first card alone is already sorted; no comparison yet.
2. Pick one key at a time. **Yes** means slide the left-hand card one slot right and keep looking. **No** means stop and insert the key.

| Pick | Tests, in the order they happen | Sorted part after insertion | Count |
|---|---|---|---|
| `2` | `1 > 2?` No. | `1 2` | 1 |
| `5` | `2 > 5?` No. | `1 2 5` | 1 |
| `3` | `5 > 3?` Yes. `2 > 3?` No. | `1 2 3 5` | 2 |
| `4` | `5 > 4?` Yes. `3 > 4?` No. | `1 2 3 4 5` | 2 |

> **Answer: 1 + 1 + 2 + 2 = 6 comparisons.** Only two tests said yes, so **2** would answer a different question: the number of shifts.

**With less work**

1. `5` is the larger card in both backwards pairs: `(5,3)` and `(5,4)`. That gives **2 yes tests**.
2. `1` stays first, so no picked key runs off the left edge. Each of the four insertions ends on a **no**. Add **2 + 4 = 6**.

<details><summary>One more: why does bubble sort check an array that is already sorted?</summary>

**Given:** `[2, 1, 3, 4, 5]`. Bubble scans left to right, skips one more final slot after each pass, and stops after a pass with no swaps. Selection always scans the full remaining suffix.

**Find:** How many key comparisons does each sort make?

1. **Bubble, pass 1:** compare `2:1` (swap), `2:3` (keep), `3:4` (keep), `4:5` (keep). The result is `1 2 3 4 | 5`. Four comparisons. There **was** a swap, so the stop condition is false.
2. **Bubble, pass 2:** compare `1:2`, `2:3`, `3:4`. No swaps. Now stop. Three more comparisons.
3. **Selection:** it cannot stop just because the array looks sorted. Finding the minimum among five keys costs four comparisons, then three among four keys, then two, then one.

> **Answer: bubble = 4 + 3 = 7; selection = 4 + 3 + 2 + 1 = 10.**

**With less work**

1. Spot the only backwards pair: `2,1`. Bubble fixes it in its first sweep, then needs one clean sweep to know it is done.
2. Add just the first two scan lengths for bubble; add all four for selection.

</details>

## Algo A4 · Test a property

**Given:** a rule about ties, writes or time. **Find:** whether it must hold.

1. **Stable** means equal keys leave in their original order. Mark them `3a` and `3b` so you can see a change.
2. For a claim about time, try sorted, reversed, or `[2, 3, …, n, 1]`. Ask what moves and what still gets compared. All three standard array sorts here use constant extra space; all three can take quadratic time.
3. One counterexample rules out “always”. To accept “always”, give a reason that works for every input.

### Worked example · Does choosing the first minimum protect ties?

**Given:** `[3a, 3b, 1]`. Both `3`s have the same numeric key. `a` and `b` are name tags; the sort **does not compare** them. Selection picks the first minimum in the remaining part and swaps it into place.

**Find:** Is `3a` still before `3b` at the end, as stability would require?

1. **Before sorting:** read only the tags of the `3`s → `a, b`. Keep this as the order to check.
2. **Pass 1:** the minimum is `1`, in slot 3. It swaps with `3a` in slot 1. The middle card `3b` stays put: `1 | 3b 3a`.
3. **Pass 2:** compare the remaining `3b` and `3a`. Neither key is smaller. The first minimum is `3b`, already in slot 2: `1 3b | 3a`. No exchange fixes the tag order.
4. **After sorting:** the numbers `1, 3, 3` are sorted, but the tags now read `b, a`, the reverse of the input.

> **Answer: no.** This one input is enough to show that swap-based selection sort is **not stable**, even when it picks the first minimum.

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

### Worked example · Sorting × determinant

**Given:** The rows of the identity matrix are labelled `1 2 3 4`. Matrix $P$ has those same rows in the order `2 4 1 3`. Swapping two rows flips the determinant's sign; the identity has determinant $+1$.

**Find:** What is $\det(P)$? Use the row labels instead of writing out 16 entries.

1. **Sorting step:** put the rows back in order using neighbour swaps. Each arrow below is **one row swap**.

   | Swap | New row order |
   |---|---|
   | `4` with `1` | `2 1 4 3` |
   | `4` with `3` | `2 1 3 4` |
   | `2` with `1` | `1 2 3 4` (identity) |

2. **Determinant step:** three flips take $P$ to the identity, so $(-1)^3\det(P)=+1$. That is $-\det(P)=1$.

> **Answer: $\det(P)=-1$.** Three is the swap count; the question asks for the sign after those swaps.

**With less work**

1. Count smaller labels on the right: `2` has `1` (one); `4` has `1, 3` (two); the rest have none.
2. The total is odd. Pairs of sign flips cancel, leaving one flip from $+1$ to $-1$.

## Where the types came from

| Pattern checked | Paper examples |
|---|---|
| Passes / intermediate arrays | DA 2024; CSE 1995 Q12 |
| Inversions / unknown key / random order | DA 2025; CSE 2000 Q17 and 2003 Q61 |
| Comparisons vs shifts; few inversions | CSE 2003 Q22 and Q62; 2021 Set 1 Q9 |
| Stability / worst-case swaps | CSE 1999 Q1.12, 2006 Q14, 2009 Q11, 2013 Q6 |

The worked examples and practice variants are original. In mixed questions, do the sorting part first; then use the second subject on that result (for example, count pairs **then** take their average).
