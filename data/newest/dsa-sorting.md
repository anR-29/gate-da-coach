# Day 32 · Four algos for sorting questions

**Newest algo** · Try this first: after two passes, must the first two numbers be the two smallest? **Yes for selection. No for insertion:** it has only looked at the first three numbers.

## Remember this picture

One **pass** means one outer-loop iteration. Here we sort smallest first. Watch what happens to **the same four cards** after one pass:

<figure class="fig"><svg viewBox="0 0 480 148" role="img" aria-label="Starting at 5, 2, 4, 1: selection fixes 1 on the left; insertion sorts the first two cards; bubble fixes 5 on the right." xmlns="http://www.w3.org/2000/svg">
<g fill="currentColor" font-size="15"><text x="8" y="22">Start</text><text x="8" y="59">Selection</text><text x="8" y="96">Insertion</text><text x="8" y="133">Bubble →</text></g>
<rect x="134" y="37" width="34" height="30" rx="6" fill="var(--good-bg)"/><rect x="134" y="74" width="86" height="30" rx="6" fill="var(--info-bg)"/><rect x="287" y="111" width="36" height="30" rx="6" fill="var(--good-bg)"/>
<g fill="currentColor" font-size="16" text-anchor="middle"><text x="151 202 253 304" y="22">5241</text><text x="151 202 253 304" y="59">1245</text><text x="151 202 253 304" y="96">2541</text><text x="151 202 253 304" y="133">2415</text></g>
<g fill="var(--text2)" font-size="13"><text x="335" y="59">1 is final</text><text x="335" y="96">2, 5 sorted so far</text><text x="335" y="133">5 is final</text></g></svg><figcaption>Green = final slot. Blue = sorted so far; a later number may still enter.</figcaption></figure>

Read the picture from top to bottom. Start again from `5 2 4 1` for each sort.

<dl class="pass-trace">
<dt>Selection · Find the minimum</dt>
<dd><p>The smallest of the four cards is 1.</p><p>Swap it with the first card, 5.</p><samp>1 2 4 5</samp></dd>
<dt>Insertion · Insert the next card</dt>
<dd><p>Pick 2.</p><p>Slide 5 right and put 2 in the gap.</p><samp>2 5 | 4 1</samp><p>Only the cards before the bar have been read.</p></dd>
<dt>Bubble · Follow 5 through one sweep</dt>
<dd><p>5 crosses 2.</p><samp>2 5 4 1</samp><p>5 crosses 4.</p><samp>2 4 5 1</samp><p>5 crosses 1.</p><samp>2 4 1 5</samp><p>This is the end of pass 1.</p></dd>
</dl>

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
<dt>Find</dt><dd>Which sort gives this result?</dd>
</dl>

Start each sort from the original array.

#### 1 · Selection sort

<dl class="pass-trace">
<dt>Pass 1</dt>
<dd><p>The smallest key is 1.</p><p>Swap 1 with the first card, 4.</p><samp>1 | 2 5 4 3</samp></dd>
<dt>Pass 2</dt>
<dd><p>The smallest remaining key is 2.</p><p>It is already in slot 2. Leave it there.</p><samp>1 2 | 5 4 3</samp></dd>
</dl>

**No match.** The first card should be 2, not 1.

#### 2 · Insertion sort

<dl class="pass-trace">
<dt>Pass 1</dt>
<dd><p>Pick 2.</p><p>4 is larger, so slide 4 right.</p><p>Put 2 in the first slot.</p><samp>2 4 | 5 1 3</samp></dd>
<dt>Pass 2</dt>
<dd><p>Pick 5.</p><p>Its left neighbour, 4, is smaller.</p><p>Leave 5 in place. A pass still counts when nothing moves.</p><samp>2 4 5 | 1 3</samp></dd>
</dl>

**Match.** All five cards match the snapshot.

#### 3 · Bubble sort (left to right)

<dl class="pass-trace">
<dt>Pass 1</dt>
<dd><p>4 crosses 2.</p><samp>2 4 5 1 3</samp><p>4 and 5 are in order.</p><p>5 crosses 1.</p><samp>2 4 1 5 3</samp><p>5 crosses 3 and reaches its final slot.</p><samp>2 4 1 3 | 5</samp></dd>
<dt>Pass 2</dt>
<dd><p>2 and 4 are in order.</p><p>4 crosses 1.</p><samp>2 1 4 3 | 5</samp><p>4 crosses 3 and reaches its final slot.</p><samp>2 1 3 | 4 5</samp></dd>
</dl>

**No match.** Bubble ends with 5; the snapshot ends with 3.

> **Answer: insertion sort.**
>
> Ignore the bar. The second insertion pass gives the exact target array.

**With less work**

1. Look at the first card: it is not `1`. Rule out selection.
2. Look at the last card: it is not `5`. Rule out bubble.
3. Insertion sorts only the original prefix `[4, 2, 5]` into `[2, 4, 5]`.
4. The tail `[1, 3]` stays put. That completes the match.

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

Count a shift when a larger card slides right. Do not count writing the picked card into the gap.

<dl class="pass-trace">
<dt>Pass 1 · Pick 2</dt>
<dd><p>Slide 6 right and insert 2 in front of it.</p><samp>2 6 | 5 x</samp><p>Shifts so far: 1.</p></dd>
<dt>Pass 2 · Pick 5</dt>
<dd><p>Slide 6 right again.</p><p>Stop at 2 and insert 5 after it.</p><samp>2 5 6 | x</samp><p>Shifts so far: 2.</p></dd>
</dl>

#### Pass 3 · Try each option separately

Start from `2 5 6 | x` each time. We need **two more shifts** to reach four.

<dl class="pass-trace">
<dt>Try x = 1</dt>
<dd><p>6, 5 and 2 all slide right.</p><p>2 earlier + 3 new = 5 shifts. Too many.</p></dd>
<dt>Try x = 3</dt>
<dd><p>6 and 5 slide right. Stop at 2.</p><samp>2 3 5 6</samp><p>2 earlier + 2 new = 4 shifts. Match.</p></dd>
<dt>Try x = 4</dt>
<dd><p>Again, only 6 and 5 slide right.</p><samp>2 4 5 6</samp><p>2 earlier + 2 new = 4 shifts. Match.</p></dd>
<dt>Try x = 7</dt>
<dd><p>6 is smaller than 7. Nothing slides.</p><p>2 earlier + 0 new = 2 shifts. Too few.</p></dd>
</dl>

> **Answer: `3` and `4`.**

**With less work**

1. Sort the fixed cards mentally: `2 | 5, 6`.
2. To pass only `5` and `6`, the new key must fit at the bar.
3. This gives $2\le x<5$.
4. Select **3 and 4** from the options.

</section>

<section class="worked-example">
<div class="eyebrow">Worked example · A2</div>

### Sorting × probability

<dl class="example-brief">
<dt>Given</dt><dd>Shuffle cards 1, 2, 3 and 4. Every order is equally likely. Bubble sort puts them in ascending order.</dd>
<dt>Find</dt><dd>The <strong>average</strong> number of swaps across all starting orders.</dd>
</dl>

<dl class="pass-trace">
<dt>Step 1 · Follow just two cards: 1 and 3</dt>
<dd><p>3 starts before 1 → they cross once.</p><p>1 starts before 3 → they never cross.</p><p>This holds even if they do not start next to each other.</p></dd>
<dt>Step 2 · Average for this pair</dt>
<dd><p>The two orders are equally likely.</p><p>$\tfrac12\times 1+\tfrac12\times 0=\tfrac12$ swap on average.</p></dd>
<dt>Step 3 · Count the pairs without repeating any</dt>
<dd><p>Start with 1: pair it with 2, 3 and 4 → three pairs.</p><p>Start with 2: pair it with 3 and 4 → two new pairs.</p><p>Start with 3: pair it with 4 → one new pair.</p><p><strong>Total: 3 + 2 + 1 = 6 pairs.</strong></p></dd>
<dt>Step 4 · Add their average swap counts</dt>
<dd><p>$6\text{ pairs}\times\tfrac12\text{ swap per pair}=3\text{ swaps}$.</p></dd>
</dl>

> **Answer: 3 swaps on average.**
>
> For one particular shuffle the count can differ: the sorted order takes 0 swaps; the reverse order takes 6.

**With less work**

1. Pair each shuffle with its reverse.
2. Every pair of cards is backwards in exactly one of those two shuffles.
3. Together the two shuffles need 6 swaps.
4. They are equally likely, so their average is $6/2=3$.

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

The first card, 1, is sorted on its own. Start the count at zero.

<dl class="pass-trace">
<dt>Pass 1 · Pick 2</dt>
<dd><p>Is 1 greater than 2? No. Leave 2 in place.</p><samp>1 2 | 5 3 4</samp><p>Count: 1 comparison.</p></dd>
<dt>Pass 2 · Pick 5</dt>
<dd><p>Is 2 greater than 5? No. Leave 5 in place.</p><samp>1 2 5 | 3 4</samp><p>Count: 1 comparison.</p></dd>
<dt>Pass 3 · Pick 3</dt>
<dd><p>Is 5 greater than 3? Yes. Shift 5 right.</p><p>Is 2 greater than 3? No. Insert 3 after 2.</p><samp>1 2 3 5 | 4</samp><p>Count: 2 comparisons.</p></dd>
<dt>Pass 4 · Pick 4</dt>
<dd><p>Is 5 greater than 4? Yes. Shift 5 right.</p><p>Is 3 greater than 4? No. Insert 4 after 3.</p><samp>1 2 3 4 5</samp><p>Count: 2 comparisons.</p></dd>
</dl>

> **Answer: 1 + 1 + 2 + 2 = 6 comparisons.**
>
> Only two tests said yes. That gives **2 shifts**, not 2 comparisons.

**With less work**

1. The only backwards pairs are `(5,3)` and `(5,4)` → **2 yes tests**.
2. `1` stays first, so no picked key runs off the left edge.
3. Each of the four insertions stops on a **no** → **4 no tests**.
4. Total comparisons: **2 + 4 = 6**.

</section>

<section class="worked-example">
<div class="eyebrow">Worked example · A3</div>

### Why does bubble check an array that is already sorted?

<dl class="example-brief">
<dt>Given</dt><dd><samp>2 1 3 4 5</samp></dd>
<dt>Find</dt><dd>How many key comparisons does each sort make?</dd>
</dl>

#### Bubble · Stop only after a clean sweep

<dl class="pass-trace">
<dt>Pass 1 · Scan all five cards</dt>
<dd><p>Compare 2 with 1 → swap.</p><samp>1 2 3 4 5</samp><p>Compare 2 with 3 → keep.</p><p>Compare 3 with 4 → keep.</p><p>Compare 4 with 5 → keep.</p><p><strong>4 comparisons.</strong></p><p>The array is sorted, but a swap happened. The loop must run again.</p></dd>
<dt>Pass 2 · Skip the final slot</dt>
<dd><p>Compare 1 with 2 → keep.</p><p>Compare 2 with 3 → keep.</p><p>Compare 3 with 4 → keep.</p><p><strong>3 comparisons.</strong></p><p>No swaps this time. Stop.</p></dd>
</dl>

#### Selection · Always scan the remaining cards

1. Pass 1: five cards left → 4 comparisons.
2. Pass 2: four cards left → 3 comparisons.
3. Pass 3: three cards left → 2 comparisons.
4. Pass 4: two cards left → 1 comparison.

> **Answer**
>
> Bubble: **4 + 3 = 7 comparisons.**
>
> Selection: **4 + 3 + 2 + 1 = 10 comparisons.**

**With less work**

1. Spot the only backwards pair: `2,1`.
2. Bubble fixes it on the first sweep and stops on the next clean sweep.
3. For bubble, add just the first two scan lengths.
4. For selection, add all four.

</section>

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

The letters are name tags. Compare only the numbers.

<dl class="pass-trace">
<dt>Before sorting</dt>
<dd><p>Read only the two tags: <strong>a, then b</strong>.</p></dd>
<dt>Pass 1</dt>
<dd><p>The smallest number is 1.</p><p>Swap 1 with the first card, 3a.</p><p>The middle card, 3b, does not move.</p><samp>1 | 3b 3a</samp></dd>
<dt>Pass 2</dt>
<dd><p>The remaining numbers are both 3.</p><p>The first minimum is 3b, already in slot 2.</p><p>No exchange is needed.</p><samp>1 3b | 3a</samp></dd>
<dt>Check the tags again</dt>
<dd><p>The numbers are sorted.</p><p>The tags now read <strong>b, then a</strong>.</p></dd>
</dl>

> **Answer: no.**
>
> The equal keys reversed order. This counterexample shows that swap-based selection is **not stable**.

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

#### Restore the identity matrix

Use the row labels instead of writing all 16 entries.

<dl class="pass-trace">
<dt>Swap 1</dt>
<dd><p>Exchange row labels 4 and 1.</p><samp>2 1 4 3</samp></dd>
<dt>Swap 2</dt>
<dd><p>Exchange row labels 4 and 3.</p><samp>2 1 3 4</samp></dd>
<dt>Swap 3</dt>
<dd><p>Exchange row labels 2 and 1.</p><samp>1 2 3 4</samp><p>The rows are back in identity order.</p></dd>
</dl>

#### Read the determinant

1. The identity matrix has determinant $+1$.
2. Each row swap flips the sign.
3. Undo swap 3: $+1\to-1$.
4. Undo swap 2: $-1\to+1$.
5. Undo swap 1: $+1\to-1$. This is the sign of the original matrix.

> **Answer: $\det(P)=-1$.**

**With less work**

1. `2` has one smaller label to its right: `1`.
2. `4` has two: `1` and `3`.
3. The remaining labels have none. Total: **1 + 2 = 3 crossings**.
4. Three is odd: two sign flips cancel, leaving one flip from $+1$ to $-1$.

</section>

## Where the types came from

| Pattern checked | Paper examples |
|---|---|
| Passes / intermediate arrays | DA 2024; CSE 1995 Q12 |
| Inversions / unknown key / random order | DA 2025; CSE 2000 Q17 and 2003 Q61 |
| Comparisons vs shifts; few inversions | CSE 2003 Q22 and Q62; 2021 Set 1 Q9 |
| Stability / worst-case swaps | CSE 1999 Q1.12, 2006 Q14, 2009 Q11, 2013 Q6 |

The worked examples and practice variants are original. In mixed questions, do the sorting part first; then use the second subject on that result (for example, count pairs **then** take their average).
