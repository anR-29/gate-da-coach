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

**Given:** an array, a sort and a pass number.

**Find:** the new array, or the sort that could have made it.

1. Selection after $k$ passes: the **first $k$ slots** contain the $k$ smallest keys in order.
2. Insertion after $k$ passes: sort **only the first $k+1$ original keys**. Copy the rest unchanged.
3. Bubble after $k$ passes: the **last $k$ slots** hold the largest keys in order. A small key moves left by **at most one slot per pass**. These are quick rejection tests; if two options survive, trace them.

<section class="worked-example">
<div class="eyebrow">Worked example · A1</div>

### Which sort made this snapshot?

<dl class="example-brief">
<dt>Start</dt><dd><samp>4 2 5 1 3</samp></dd>
<dt>After 2 passes</dt><dd><samp>2 4 5 1 3</samp></dd>
<dt>Find</dt><dd>Which sort gives this result? Try each sort from the same starting array.</dd>
</dl>

#### 1 · Selection sort

<dl class="pass-trace">
<dt>Pass 1</dt><dd>The smallest key is 1. Swap it with 4, the first card.<samp>1 | 2 5 4 3</samp></dd>
<dt>Pass 2</dt><dd>The smallest remaining key is 2. It is already in the second slot.<samp>1 2 | 5 4 3</samp></dd>
</dl>

**No match.** Selection starts with 1; the snapshot starts with 2.

#### 2 · Insertion sort

<dl class="pass-trace">
<dt>Pass 1</dt><dd>Pick 2. Slide 4 one slot right and insert 2 before it.<samp>2 4 | 5 1 3</samp></dd>
<dt>Pass 2</dt><dd>Pick 5. Its left neighbour, 4, is smaller. Leave 5 in place; the pass still counts.<samp>2 4 5 | 1 3</samp></dd>
</dl>

**Match.** The first three cards are sorted. The last two are untouched.

#### 3 · Bubble sort (left to right)

<dl class="pass-trace">
<dt>Pass 1</dt><dd>4 crosses 2 but stays before 5. Then 5 crosses 1 and 3.<samp>2 4 1 3 | 5</samp></dd>
<dt>Pass 2</dt><dd>2 stays before 4. Then 4 crosses 1 and 3.<samp>2 1 3 | 4 5</samp></dd>
</dl>

**No match.** Bubble ends with 5; the snapshot ends with 3.

> **Answer: insertion sort.** Remove the bar from its pass-2 result: all five positions match.

**With less work**

1. Selection would put `1` first. Bubble would put `5` last. Neither happened.
2. Sort just `[4, 2, 5]` and keep `[1, 3]`. It matches.

</section>

## Algo A2 · Count wrong pairs

**Given:** keys in input order.

**Find:** bubble swaps, insertion shifts, or minimum adjacent swaps.

1. Under each key, count the **strictly smaller** keys to its right. Add the counts. This is the number of **inversions**.
2. Swapping two out-of-order neighbours fixes exactly their pair. No other pair changes order. So bubble swaps = insertion shifts = inversions. A long-distance selection swap can fix several at once.

<section class="worked-example">
<div class="eyebrow">Worked example · A2</div>

### Find a missing key from the shift count

<dl class="example-brief">
<dt>Given</dt><dd><samp>6 2 5 x</samp></dd>
<dt>Find</dt><dd>Which of 1, 3, 4, 7 can replace x so that insertion sort makes <strong>exactly four shifts</strong>?</dd>
</dl>

Count a shift when a larger card slides right. Writing the picked card into the gap is **not** another shift.

1. **Pick 2.** Slide 6 right and insert 2. One shift so far. <samp>2 6 | 5 x</samp>
2. **Pick 5.** Slide 6 right; stop at 2. Two shifts so far. <samp>2 5 6 | x</samp>
3. **Try each option for x.** Start from the second row above each time. Check cards from right to left:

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

</section>

<section class="worked-example">
<div class="eyebrow">Worked example · A2</div>

### Sorting × probability

<dl class="example-brief">
<dt>Given</dt><dd>Shuffle cards 1, 2, 3 and 4. Every order is equally likely. Bubble sort puts them in ascending order.</dd>
<dt>Find</dt><dd>The <strong>average</strong> number of swaps across all starting orders.</dd>
</dl>

1. **Follow just cards 1 and 3**, even if other cards start between them.<br>3 before 1 → they cross once.<br>1 before 3 → they never cross.
2. **Average for one pair.** The two orders are equally likely.<br>$(1\text{ swap})\times\tfrac12+(0\text{ swaps})\times\tfrac12=\tfrac12$.
3. **Count all pairs once.** Card 1 has three partners (2, 3, 4). Card 2 has two new partners (3, 4). Card 3 has one (4).<br>**3 + 2 + 1 = 6 pairs.**
4. **Add the averages.** Six pairs × half a swap per pair = **3 swaps**.

> **Answer: 3 swaps on average.** A single run has a whole-number count: `1 2 3 4` needs 0 swaps and `4 3 2 1` needs 6.

**With less work**

1. Read a shuffle backwards. A card pair that was in order is now backwards, and vice versa.
2. A shuffle with $k$ wrong pairs therefore has a reverse with $6-k$. They are equally likely, so their mean is $(k+6-k)/2=3$. This pairs up all the shuffles.

</section>

## Algo A3 · Count the work the question names

**Given:** a loop, an input and a counting rule.

**Find:** comparisons, actual exchanges, or time. A comparison can happen without a swap.

| Sort | Fast way to count |
|---|---|
| Selection | Scan lengths: $(n-1)+(n-2)+\cdots+1=n(n-1)/2$ key comparisons, even if sorted. At most $n-1$ actual exchanges. A swap with itself only counts if the question counts swap *statements*. |
| Insertion | Each shift costs one successful key comparison. Also count one failed key comparison if the key **does not reach the front**. Time is $\Theta(n+I)$ for $I$ inversions. Binary search can save comparisons but not array shifts. |
| Bubble | With a shrinking right end, pass lengths are $n-1,n-2,\ldots,1$. With early exit, include the first pass with no swaps if the loop reaches it. Without the flag, count every pass. |

<section class="worked-example">
<div class="eyebrow">Worked example · A3</div>

### A comparison can count even when nothing moves

<dl class="example-brief">
<dt>Given</dt><dd><samp>1 2 5 3 4</samp></dd>
<dt>Find</dt><dd>How many <strong>key comparisons</strong> does insertion sort make? Count both yes and no; ignore index checks.</dd>
</dl>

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

</section>

<details class="worked-example"><summary>One more: why does bubble check an array that is already sorted?</summary>

<dl class="example-brief">
<dt>Given</dt><dd><samp>2 1 3 4 5</samp></dd>
<dt>Find</dt><dd>How many key comparisons does each sort make?</dd>
</dl>

**Bubble:** scan left to right, skip one more final slot each pass, and stop after a pass with no swaps.

**Selection:** always scan the full remaining suffix.

1. **Bubble, pass 1.** Swap 2 with 1. Keep the next three pairs: (2,3), (3,4), (4,5). <samp>1 2 3 4 | 5</samp> Four comparisons. A swap happened, so the loop continues.
2. **Bubble, pass 2.** Check (1,2), (2,3), (3,4).<br>Three comparisons. No swaps. Stop.
3. **Selection.** It cannot stop just because the array looks sorted.<br>Five remaining keys take four comparisons; four take three; then two, then one.

> **Answer: bubble = 4 + 3 = 7; selection = 4 + 3 + 2 + 1 = 10.**

**With less work**

1. Spot the only backwards pair: `2,1`. Bubble fixes it in its first sweep, then needs one clean sweep to know it is done.
2. Add just the first two scan lengths for bubble; add all four for selection.

</details>

## Algo A4 · Test a property

**Given:** a rule about ties, writes or time.

**Find:** whether it must hold.

1. **Stable** means equal keys leave in their original order. Mark them `3a` and `3b` so you can see a change.
2. For a claim about time, try sorted, reversed, or `[2, 3, …, n, 1]`. Ask what moves and what still gets compared. All three standard array sorts here use constant extra space; all three can take quadratic time.
3. One counterexample rules out “always”. To accept “always”, give a reason that works for every input.

<section class="worked-example">
<div class="eyebrow">Worked example · A4</div>

### Does choosing the first minimum protect ties?

<dl class="example-brief">
<dt>Given</dt><dd><samp>3a 3b 1</samp></dd>
<dt>Find</dt><dd>Does <strong>3a stay before 3b</strong> when selection sort picks the first minimum and swaps it into place?</dd>
</dl>

Both 3s have the same key. The letters are name tags; the sort **does not compare** them.

1. **Before sorting:** read only the tags of the 3s: **a, b**. Keep this order to check.
2. **Pass 1:** the minimum is 1. Swap it with 3a. The middle card, 3b, stays put. <samp>1 | 3b 3a</samp>
3. **Pass 2:** the remaining keys are equal. The first minimum, 3b, is already in slot 2; leave it there. <samp>1 3b | 3a</samp>
4. **After sorting:** the numbers are sorted, but the tags read **b, a**. Their order has reversed.

> **Answer: no.** This one input is enough to show that swap-based selection sort is **not stable**, even when it picks the first minimum.

**With less work**

1. Watch just `3a`: it jumps over `3b` to reach the last slot.
2. That single jump breaks stability. No need to trace the whole sort.

</section>

## Mixed topics

**When the question mixes subjects:** stop as soon as sorting gives you the number or order you need. Then switch to the other subject.

| Second subject | Bridge from sorting |
|---|---|
| Probability / counting | Count shuffles with the required number of inversions. For a uniform shuffle, divide by the total number of shuffles only if asked for a probability. |
| Determinants | Each adjacent row exchange flips the sign. If the rows are a shuffled identity matrix, sort the **row labels** and use only odd/even parity. |
| Python records | For two stable sorting calls, the **last** call decides the groups. The earlier call decides the order *inside* each group. |
| Median / budgets | A median is a rank: how many minimum-first passes fix that slot? For repeated searches, pay the sorting cost **once**, then add the per-search cost. |

<section class="worked-example">
<div class="eyebrow">Worked example · Mixed topics</div>

### Sorting × determinant

<dl class="example-brief">
<dt>Identity rows</dt><dd><samp>1 2 3 4</samp></dd>
<dt>Rows of P</dt><dd><samp>2 4 1 3</samp></dd>
<dt>Find</dt><dd>What is $\det(P)$?</dd>
</dl>

The identity has determinant $+1$. Swapping two rows flips its sign. Use the row labels instead of writing out 16 entries.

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

</section>

## Where the types came from

| Pattern checked | Paper examples |
|---|---|
| Passes / intermediate arrays | DA 2024; CSE 1995 Q12 |
| Inversions / unknown key / random order | DA 2025; CSE 2000 Q17 and 2003 Q61 |
| Comparisons vs shifts; few inversions | CSE 2003 Q22 and Q62; 2021 Set 1 Q9 |
| Stability / worst-case swaps | CSE 1999 Q1.12, 2006 Q14, 2009 Q11, 2013 Q6 |

The worked examples and practice variants are original. In mixed questions, do the sorting part first; then use the second subject on that result (for example, count pairs **then** take their average).
