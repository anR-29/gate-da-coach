# Searching and asymptotic complexity

> **Time:** ~35 min · **Pehle aana chahiye:** $\log_2$, summation ($\sum$), basic Python loops · **Day:** 31, 35

## Ye topic kyun?

Koi bhi algorithm "kitna fast hai" — ye sawaal har DSA question ke peeche hai. Is topic me do cheezein seekhenge: (1) **searching** — linear aur binary search kitne comparisons leti hain, aur (2) **asymptotic complexity** — loop kitni baar chalta hai aur functions ko growth ke hisaab se kaise order karte hain (O, Ω, Θ). GATE DA me isse NAT ("loop kitni baar chala?", "max comparisons?"), MCQ ("complexity kya hai?", "increasing order me lagao") aur MSQ ("kaunse statements true?") aate hain.

## Picture se samjho

Dictionary me "mango" dhoondhna hai. Ek tareeka: pehle page se ek-ek page palto — ye **linear search** hai. Doosra: beech se kholo; "mango" "L" ke baad aata hai to aage wala aadha, warna peeche wala aadha — har baar aadha hissa phenk do. Ye **binary search** hai. 1000 page ki dictionary me linear search worst case 1000 baar dekhta hai; binary search sirf 10 baar!

Binary search ke saare possible "beech wale" probes ek tree bana dete hain. Neeche 7 sorted numbers `[4, 9, 15, 22, 30, 41, 57]` ka tree hai.

<figure class="fig">
<svg viewBox="0 0 580 210" xmlns="http://www.w3.org/2000/svg">
<line x1="183" y1="47" x2="127" y2="88" style="stroke:currentColor"/>
<line x1="217" y1="47" x2="273" y2="88" style="stroke:currentColor"/>
<line x1="98" y1="117" x2="72" y2="153" style="stroke:currentColor"/>
<line x1="122" y1="117" x2="148" y2="153" style="stroke:currentColor"/>
<line x1="278" y1="117" x2="252" y2="153" style="stroke:currentColor"/>
<line x1="302" y1="117" x2="328" y2="153" style="stroke:currentColor"/>
<circle cx="200" cy="35" r="21" style="fill:var(--mark);fill-opacity:0.3;stroke:currentColor"/>
<text x="200" y="40" text-anchor="middle" style="fill:currentColor">22</text>
<circle cx="110" cy="100" r="21" style="fill:none;stroke:currentColor"/>
<text x="110" y="105" text-anchor="middle" style="fill:currentColor">9</text>
<circle cx="290" cy="100" r="21" style="fill:none;stroke:currentColor"/>
<text x="290" y="105" text-anchor="middle" style="fill:currentColor">41</text>
<circle cx="60" cy="170" r="21" style="fill:none;stroke:currentColor"/>
<text x="60" y="175" text-anchor="middle" style="fill:currentColor">4</text>
<circle cx="160" cy="170" r="21" style="fill:none;stroke:currentColor"/>
<text x="160" y="175" text-anchor="middle" style="fill:currentColor">15</text>
<circle cx="240" cy="170" r="21" style="fill:none;stroke:currentColor"/>
<text x="240" y="175" text-anchor="middle" style="fill:currentColor">30</text>
<circle cx="340" cy="170" r="21" style="fill:none;stroke:currentColor"/>
<text x="340" y="175" text-anchor="middle" style="fill:currentColor">57</text>
<text x="226" y="20" style="fill:var(--muted)">[3]</text>
<text x="136" y="85" style="fill:var(--muted)">[1]</text>
<text x="316" y="85" style="fill:var(--muted)">[5]</text>
<text x="60" y="206" text-anchor="middle" style="fill:var(--muted)">[0]</text>
<text x="160" y="206" text-anchor="middle" style="fill:var(--muted)">[2]</text>
<text x="240" y="206" text-anchor="middle" style="fill:var(--muted)">[4]</text>
<text x="340" y="206" text-anchor="middle" style="fill:var(--muted)">[6]</text>
<text x="395" y="40" style="fill:var(--info)">1 comparison → 1 key</text>
<text x="395" y="105" style="fill:var(--info)">2 comparisons → 2 keys</text>
<text x="395" y="175" style="fill:var(--info)">3 comparisons → 4 keys</text>
</svg>
<figcaption>Binary search ka decision tree (n = 7). Pehla probe beech wala index 3; chhota ho to left, bada ho to right. Har level par keys double.</figcaption>
</figure>

Notice karo: har comparison ke baad bacha hua hissa aadha ho jaata hai, isliye tree ki height sirf $\log_2 n$ ke aas-paas hai. Level j par $2^{j-1}$ keys hain — un sab ko dhoondhne me exactly j comparisons lagte hain.

Ab growth ki picture. Algorithms ka time n badhne par kaise badhta hai, ye ek "seedhi" (ladder) hai — upar wala function aakhir me neeche wale ko hamesha hara deta hai, chahe chhote n par ulta dikhe.

<figure class="fig">
<svg viewBox="0 0 520 270" xmlns="http://www.w3.org/2000/svg">
<rect x="30" y="238" width="20" height="14" style="fill:var(--good)"/>
<text x="58" y="250" style="fill:currentColor">1</text>
<rect x="30" y="218" width="48" height="14" style="fill:var(--good)"/>
<text x="86" y="230" style="fill:currentColor">log log n</text>
<rect x="30" y="198" width="76" height="14" style="fill:var(--good)"/>
<text x="114" y="210" style="fill:currentColor">log n</text>
<rect x="30" y="178" width="104" height="14" style="fill:var(--good)"/>
<text x="142" y="190" style="fill:currentColor">(log n)² , (log n)¹⁰ …</text>
<rect x="30" y="158" width="132" height="14" style="fill:var(--info)"/>
<text x="170" y="170" style="fill:currentColor">√n = n^0.5</text>
<rect x="30" y="138" width="160" height="14" style="fill:var(--info)"/>
<text x="198" y="150" style="fill:currentColor">n</text>
<rect x="30" y="118" width="188" height="14" style="fill:var(--info)"/>
<text x="226" y="130" style="fill:currentColor">n log n</text>
<rect x="30" y="98" width="216" height="14" style="fill:var(--info)"/>
<text x="254" y="110" style="fill:currentColor">n^1.1</text>
<rect x="30" y="78" width="244" height="14" style="fill:var(--info)"/>
<text x="282" y="90" style="fill:currentColor">n² , n³ …</text>
<rect x="30" y="58" width="272" height="14" style="fill:var(--bad)"/>
<text x="310" y="70" style="fill:currentColor">2ⁿ , 3ⁿ</text>
<rect x="30" y="38" width="300" height="14" style="fill:var(--bad)"/>
<text x="338" y="50" style="fill:currentColor">n!</text>
<rect x="30" y="18" width="328" height="14" style="fill:var(--bad)"/>
<text x="366" y="30" style="fill:currentColor">nⁿ</text>
<rect x="400" y="196" width="14" height="14" style="fill:var(--good)"/>
<text x="420" y="208" style="fill:currentColor">polylog</text>
<rect x="400" y="218" width="14" height="14" style="fill:var(--info)"/>
<text x="420" y="230" style="fill:currentColor">polynomial</text>
<rect x="400" y="240" width="14" height="14" style="fill:var(--bad)"/>
<text x="420" y="252" style="fill:currentColor">exponential+</text>
</svg>
<figcaption>Growth ladder: neeche se upar growth badhti hai. Bar ki lambai sirf rank dikhati hai, actual value nahi.</figcaption>
</figure>

Sabse important baat: koi bhi power of log (jaise $(\log n)^{10}$) kisi bhi chhoti si power of n (jaise $n^{0.1}$) se aakhir me chhota hai. Aur koi bhi polynomial ($n^{100}$) kisi bhi exponential ($1.01^n$) se aakhir me chhota hai.

## Concept step-by-step

### 1. Linear search

**Idea:** left se ek-ek element key se compare karo. Mil gaya to ruk jao; end tak nahi mila to "absent".

**Cost (n elements, distinct):**
- Key position i par hai → i comparisons.
- **Successful average** (har position barabar likely): $\frac{1 + 2 + \dots + n}{n} = \frac{n(n+1)/2}{n} = \frac{n+1}{2}$.
- **Unsuccessful:** saare n compare → n.

**Mixed probability:** key p probability se absent hai, warna kisi bhi position par barabar likely:
$$E = p \cdot n + (1-p)\cdot\frac{n+1}{2}.$$
Example: n = 10, p = 0.5 → 0.5·10 + 0.5·5.5 = 7.75.

<figure class="fig">
<svg viewBox="0 0 460 112" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="dsa-search-complexity-s1-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" style="fill:var(--info)"/></marker></defs>
<text x="20" y="16" style="fill:var(--muted)">key is box me ho → itne comparisons</text>
<text x="410" y="16" text-anchor="middle" style="fill:var(--bad)">absent</text>
<rect x="20" y="24" width="340" height="30" style="fill:none;stroke:currentColor"/>
<text x="37" y="44" text-anchor="middle" style="fill:currentColor">1</text>
<text x="71" y="44" text-anchor="middle" style="fill:currentColor">2</text>
<text x="105" y="44" text-anchor="middle" style="fill:currentColor">3</text>
<text x="139" y="44" text-anchor="middle" style="fill:currentColor">4</text>
<text x="173" y="44" text-anchor="middle" style="fill:currentColor">5</text>
<text x="207" y="44" text-anchor="middle" style="fill:currentColor">6</text>
<text x="241" y="44" text-anchor="middle" style="fill:currentColor">7</text>
<text x="275" y="44" text-anchor="middle" style="fill:currentColor">8</text>
<text x="309" y="44" text-anchor="middle" style="fill:currentColor">9</text>
<text x="343" y="44" text-anchor="middle" style="fill:currentColor">10</text>
<path d="M54,24 v30 M88,24 v30 M122,24 v30 M156,24 v30 M190,24 v30 M224,24 v30 M258,24 v30 M292,24 v30 M326,24 v30" style="fill:none;stroke:currentColor"/>
<rect x="380" y="24" width="60" height="30" style="fill:none;stroke:var(--bad);stroke-dasharray:4 3"/>
<text x="410" y="44" text-anchor="middle" style="fill:currentColor">10</text>
<line x1="22" y1="64" x2="356" y2="64" style="stroke:var(--info)" marker-end="url(#dsa-search-complexity-s1-arrow)"/>
<text x="20" y="84" style="fill:var(--info)">milne par average = (1 + 2 + … + 10)/10 = 5.5</text>
<text x="20" y="104" style="fill:currentColor">mix (p = 0.5): 0.5·10 + 0.5·5.5 = 7.75</text>
</svg>
<figcaption>n = 10: key jis position par hai utne comparisons lagte hain. Milne par average 5.5, absent par poore 10; mix me dono ko probability se weight karo.</figcaption>
</figure>

Linear search kisi bhi order me, aur linked list par bhi chalta hai.

Dhyan do: successful aur unsuccessful ka average alag hai; mix wale sawaal me dono ko probability se weight karo.

### 2. Binary search: algorithm aur trace

**Shart:** array **sorted** ho aur kisi bhi index par O(1) me pahunch sakein (array, linked list nahi).

```python
def bs(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2      # neeche round
        if a[mid] == x:
            return mid
        elif a[mid] < x:
            lo = mid + 1          # left aadha phenko
        else:
            hi = mid - 1          # right aadha phenko
    return -1
```

**Trace:** a = [2, 5, 9, 14, 20, 27, 33, 40, 46, 51, 58, 63] (indices 0–11), x = 30.

| Step | lo | hi | mid | a[mid] | Faisla |
|---|---|---|---|---|---|
| 1 | 0 | 11 | 5 | 27 | 27 < 30 → lo = 6 |
| 2 | 6 | 11 | 8 | 46 | 46 > 30 → hi = 7 |
| 3 | 6 | 7 | 6 | 33 | 33 > 30 → hi = 5 |
| – | 6 | 5 | – | – | lo > hi → absent |

3 comparisons, 30 nahi mila.

<figure class="fig">
<svg viewBox="0 0 500 134" xmlns="http://www.w3.org/2000/svg">
<path d="M140,22 h48 v28 h-48 z M212,22 h24 v28 h-24 z" style="fill:var(--mark);fill-opacity:0.3;stroke:currentColor"/>
<rect x="20" y="22" width="288" height="28" style="fill:none;stroke:currentColor"/>
<text x="32" y="41" text-anchor="middle" style="fill:currentColor">2</text>
<text x="56" y="41" text-anchor="middle" style="fill:currentColor">5</text>
<text x="80" y="41" text-anchor="middle" style="fill:currentColor">9</text>
<text x="104" y="41" text-anchor="middle" style="fill:currentColor">14</text>
<text x="128" y="41" text-anchor="middle" style="fill:currentColor">20</text>
<text x="152" y="41" text-anchor="middle" style="fill:currentColor">27</text>
<text x="176" y="41" text-anchor="middle" style="fill:currentColor">33</text>
<text x="200" y="41" text-anchor="middle" style="fill:currentColor">40</text>
<text x="224" y="41" text-anchor="middle" style="fill:currentColor">46</text>
<text x="248" y="41" text-anchor="middle" style="fill:currentColor">51</text>
<text x="272" y="41" text-anchor="middle" style="fill:currentColor">58</text>
<text x="296" y="41" text-anchor="middle" style="fill:currentColor">63</text>
<path d="M44,22 v28 M68,22 v28 M92,22 v28 M116,22 v28 M140,22 v28 M164,22 v28 M188,22 v28 M212,22 v28 M236,22 v28 M260,22 v28 M284,22 v28" style="fill:none;stroke:currentColor"/>
<text x="32" y="16" text-anchor="middle" style="fill:var(--muted)">0</text>
<text x="152" y="16" text-anchor="middle" style="fill:var(--muted)">5</text>
<text x="176" y="16" text-anchor="middle" style="fill:var(--muted)">6</text>
<text x="200" y="16" text-anchor="middle" style="fill:var(--muted)">7</text>
<text x="224" y="16" text-anchor="middle" style="fill:var(--muted)">8</text>
<text x="296" y="16" text-anchor="middle" style="fill:var(--muted)">11</text>
<line x1="23" y1="66" x2="305" y2="66" style="stroke:var(--info);stroke-width:4"/>
<circle cx="152" cy="66" r="5" style="fill:var(--mark);stroke:currentColor"/>
<text x="318" y="71" style="fill:currentColor">1) 27 &lt; 30: lo = 6</text>
<line x1="167" y1="84" x2="305" y2="84" style="stroke:var(--info);stroke-width:4"/>
<circle cx="224" cy="84" r="5" style="fill:var(--mark);stroke:currentColor"/>
<text x="318" y="89" style="fill:currentColor">2) 46 &gt; 30: hi = 7</text>
<line x1="167" y1="102" x2="209" y2="102" style="stroke:var(--info);stroke-width:4"/>
<circle cx="176" cy="102" r="5" style="fill:var(--mark);stroke:currentColor"/>
<text x="318" y="107" style="fill:currentColor">3) 33 &gt; 30: hi = 5</text>
<text x="20" y="126" style="fill:var(--bad)">lo = 6 &gt; hi = 5 → 30 absent, 3 comparisons</text>
</svg>
<figcaption>x = 30 ka trace. Blue bar = abhi ka lo..hi hissa, orange dot = mid (upar wale index ke neeche). Har probe ke baad bar aadhi: 12 → 6 → 2 → khaali.</figcaption>
</figure>

Dhyan do: `(6 + 11) // 2 = 8` (17/2 = 8.5 neeche round). Upar round karoge to poora trace badal jaata hai.

### 3. Binary search: worst case $\lfloor \log_2 n \rfloor + 1$

**Kyun?** n elements me probe ke baad bacha hissa (mid ke ek taraf) zyada se zyada $\lfloor n/2 \rfloor$ hota hai. Size n → ⌊n/2⌋ → ⌊n/4⌋ → … → 1 → 0. Size 1 tak pahunchne me $\lfloor \log_2 n \rfloor$ halvings, aur us last element ka ek aur probe: total $\lfloor \log_2 n \rfloor + 1$.

<figure class="fig">
<svg viewBox="0 0 460 128" xmlns="http://www.w3.org/2000/svg">
<text x="8" y="23" style="fill:var(--muted)">probe 1</text>
<rect x="72" y="10" width="312" height="16" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<text x="392" y="23" style="fill:currentColor">n = 12</text>
<text x="8" y="47" style="fill:var(--muted)">probe 2</text>
<rect x="72" y="34" width="156" height="16" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<text x="236" y="47" style="fill:currentColor">≤ 6 bache</text>
<text x="8" y="71" style="fill:var(--muted)">probe 3</text>
<rect x="72" y="58" width="78" height="16" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<text x="158" y="71" style="fill:currentColor">≤ 3 bache</text>
<text x="8" y="95" style="fill:var(--muted)">probe 4</text>
<rect x="72" y="82" width="26" height="16" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<text x="106" y="95" style="fill:currentColor">1 bacha → aakhri probe</text>
<text x="72" y="120" style="fill:var(--info)">3 halvings + 1 = 4 probes = ⌊log₂ 12⌋ + 1</text>
</svg>
<figcaption>n = 12: har probe ke baad bacha hissa zyada se zyada aadha (12 → 6 → 3 → 1). 3 halvings aur aakhri element ka ek probe = 4 probes.</figcaption>
</figure>

| n | $\lfloor \log_2 n \rfloor + 1$ |
|---|---|
| 7 | 3 |
| 8 | 4 |
| 12 | 4 |
| 100 | 7 (kyunki 64 ≤ 100 < 128) |
| 1000 | 10 (kyunki 512 ≤ 1000 < 1024) |

Ye "present ya absent, kisi bhi key" ke liye max hai (har probe = ek comparison gina).

**Perfect case $n = 2^k - 1$:** tree poora bhara hai (figure 1, n = 7). Exactly j comparisons wale keys = $2^{j-1}$. n = 31 → 1, 2, 4, 8, 16 keys with 1, 2, 3, 4, 5 comparisons. Average successful (n = 7) = (1·1 + 2·2 + 4·3)/7 = 17/7 ≈ 2.43.

Dhyan do: +1 mat bhoolo (n = 100 ke liye 6 nahi, 7). Aur floor lagao, ceiling nahi: n = 8 → 3 + 1 = 4.

### 4. Binary search kab fail hoti hai

- **Unsorted array:** binary search galat aadha phenk sakti hai aur maujood key ko "absent" bol sakti hai. Example: [5, 1, 9, 3, 7] me 3 dhoondo: mid = 2 (9), 3 < 9 → left [5, 1] me dhoondo → nahi mila, jabki 3 index 3 par hai.
- **Duplicates:** sorted [2, 4, 4, 4, 8] me 4 dhoondo → pehla mid = 2 par hi 4 mil gaya, jo leftmost (index 1) nahi hai.
- **Linked list:** middle tak pahunchne me hi Θ(n) steps, to comparisons log n hon bhi, **time** Θ(n) hai.

<figure class="fig">
<svg viewBox="0 0 500 98" xmlns="http://www.w3.org/2000/svg">
<text x="20" y="16" style="fill:var(--muted)">unsorted: 3 dhoondo</text>
<text x="280" y="16" style="fill:var(--muted)">duplicates: 4 dhoondo</text>
<rect x="20" y="42" width="80" height="30" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="100" y="42" width="40" height="30" style="fill:var(--mark);fill-opacity:0.3;stroke:currentColor"/>
<rect x="140" y="42" width="80" height="30" style="fill:var(--bad);fill-opacity:0.2;stroke:var(--bad)"/>
<rect x="20" y="42" width="200" height="30" style="fill:none;stroke:currentColor"/>
<text x="40" y="62" text-anchor="middle" style="fill:currentColor">5</text>
<text x="80" y="62" text-anchor="middle" style="fill:currentColor">1</text>
<text x="120" y="62" text-anchor="middle" style="fill:currentColor">9</text>
<text x="160" y="62" text-anchor="middle" style="fill:currentColor">3</text>
<text x="200" y="62" text-anchor="middle" style="fill:currentColor">7</text>
<text x="120" y="37" text-anchor="middle" style="fill:currentColor">mid</text>
<text x="20" y="90" style="fill:var(--info)">3 &lt; 9 → left</text>
<text x="186" y="90" text-anchor="middle" style="fill:var(--bad)">3 yahan tha</text>
<rect x="320" y="42" width="40" height="30" style="fill:var(--good);fill-opacity:0.25;stroke:var(--good)"/>
<rect x="360" y="42" width="40" height="30" style="fill:var(--mark);fill-opacity:0.3;stroke:currentColor"/>
<rect x="280" y="42" width="200" height="30" style="fill:none;stroke:currentColor"/>
<text x="300" y="62" text-anchor="middle" style="fill:currentColor">2</text>
<text x="340" y="62" text-anchor="middle" style="fill:currentColor">4</text>
<text x="380" y="62" text-anchor="middle" style="fill:currentColor">4</text>
<text x="420" y="62" text-anchor="middle" style="fill:currentColor">4</text>
<text x="460" y="62" text-anchor="middle" style="fill:currentColor">8</text>
<path d="M60,42 v30 M100,42 v30 M140,42 v30 M180,42 v30 M320,42 v30 M360,42 v30 M400,42 v30 M440,42 v30" style="fill:none;stroke:currentColor"/>
<text x="380" y="37" text-anchor="middle" style="fill:currentColor">mid: mila</text>
<text x="340" y="90" text-anchor="middle" style="fill:var(--good)">leftmost 4</text>
</svg>
<figcaption>Left: unsorted me 3 &lt; 9 dekh kar left hissa (blue) dhoonda, jabki 3 phenke hue right hisse (red) me tha. Right: 4 mid par mil gaya, par wo leftmost 4 (green) nahi hai.</figcaption>
</figure>

Dhyan do: "binary search O(log n)" sirf sorted + random-access par.

### 5. Loops gin-na (nested loops)

**Method:** inner loop kitni baar chalta hai, use outer variable ke function me likho, phir sum karo.

**Example A:**
```python
for i in range(1, n + 1):
    for j in range(i, n + 1):
        count += 1
```
Inner chalta hai n − i + 1 baar. Sum = n + (n−1) + … + 1 = $\frac{n(n+1)}{2}$. n = 10 → 55. Θ(n²).

<figure class="fig">
<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg">
<text x="80" y="14" text-anchor="middle" style="fill:var(--muted)">j →</text>
<rect x="20" y="22" width="120" height="120" style="fill:none;stroke:var(--muted);stroke-dasharray:4 3"/>
<path d="M20,22 H140 V142 H128 V130 H116 V118 H104 V106 H92 V94 H80 V82 H68 V70 H56 V58 H44 V46 H32 V34 H20 V22 z" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<path d="M32,34 H140 M32,22 V34 M44,46 H140 M44,22 V46 M56,58 H140 M56,22 V58 M68,70 H140 M68,22 V70 M80,82 H140 M80,22 V82 M92,94 H140 M92,22 V94 M104,106 H140 M104,22 V106 M116,118 H140 M116,22 V118 M128,130 H140 M128,22 V130" style="fill:none;stroke:var(--info);stroke-opacity:0.5"/>
<text x="152" y="33" style="fill:currentColor">i = 1: inner 10 baar</text>
<text x="152" y="78" style="fill:var(--info)">total = 10 + 9 + … + 1 = 55</text>
<text x="152" y="98" style="fill:var(--info)">= n(n+1)/2, aadha square → Θ(n²)</text>
<text x="152" y="141" style="fill:currentColor">i = 10: inner 1 baar</text>
</svg>
<figcaption>Example A (n = 10): row i me n − i + 1 cells (j = i se n tak). Bhari hui seedhi = 55 cells, lagbhag aadha n × n square, isliye Θ(n²).</figcaption>
</figure>

**Example B (teen strictly nested):**
```python
for i in range(n):
    for j in range(i + 1, n):
        for k in range(j + 1, n):
            c += 1
```
Har (i, j, k) with i < j < k ek baar → $\binom{n}{3}$. n = 10 → 120. Θ(n³), lagbhag n³/6.

**Useful sums:** $\sum_{i=1}^n i = \frac{n(n+1)}{2}$, $\sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$.

Dhyan do: `range(a, b)` me b shaamil nahi; `<` vs `<=` se ek iteration ka farak padta hai. Pehli aur last iteration haath se check karo.

### 6. Doubling / halving loops → log

```python
i = 1
while i <= n:
    i *= 2
```
i = 1, 2, 4, …, jab tak ≤ n: iterations = $\lfloor \log_2 n \rfloor + 1$ → Θ(log n). Same for `i //= 2` ya `i //= 3` (base badalne se sirf constant farak).

<figure class="fig">
<svg viewBox="0 0 500 132" xmlns="http://www.w3.org/2000/svg">
<text x="8" y="21" style="fill:currentColor">i = 1</text>
<rect x="64" y="10" width="12" height="12" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<text x="8" y="41" style="fill:currentColor">i = 2</text>
<rect x="64" y="30" width="24" height="12" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<text x="8" y="61" style="fill:currentColor">i = 4</text>
<rect x="64" y="50" width="48" height="12" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<text x="8" y="81" style="fill:currentColor">i = 8</text>
<rect x="64" y="70" width="96" height="12" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<text x="8" y="101" style="fill:currentColor">i = 16</text>
<rect x="64" y="90" width="192" height="12" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<line x1="304" y1="6" x2="304" y2="112" style="stroke:var(--muted);stroke-dasharray:4 3"/>
<text x="310" y="16" style="fill:var(--muted)">n = 20</text>
<text x="8" y="126" style="fill:var(--bad)">i = 32 &gt; n → loop band</text>
<text x="312" y="44" style="fill:currentColor">5 iterations</text>
<text x="312" y="62" style="fill:currentColor">= ⌊log₂ 20⌋ + 1</text>
<text x="312" y="88" style="fill:var(--info)">inner range(i) ho to</text>
<text x="312" y="106" style="fill:var(--info)">1+2+4+8+16 = 31 &lt; 2n</text>
</svg>
<figcaption>n = 20: i har baar double hota hai (1, 2, 4, 8, 16), isliye sirf 5 iterations. Bars ki kul lambai 31 &lt; 2n: geometric sum apne sabse bade term ke order ka hota hai.</figcaption>
</figure>

**Inner loop dependent ho to sum karo:**
- Outer doubling, inner `range(n)`: (log n) × n → **Θ(n log n)**.
- Outer doubling, inner `range(i)`: 1 + 2 + 4 + … + $2^k$ (jahan $2^k \le n$) $= 2^{k+1} - 1 < 2n$ → **Θ(n)**. Geometric sum apne sabse bade term ke barabar order ka hota hai.
- `for i in 1..n`: inner `j = i; while j < n: j *= 2` → i se n tak doubling = $\lceil \log_2(n/i) \rceil$ steps (≤ $\log_2(n/i) + 1$). $\sum_i \log_2(n/i) = \log_2 \frac{n^n}{n!} \approx n \log_2 e \approx 1.44n$, plus at most n → total < 2.5n → **Θ(n)**. (Bade i ke liye inner loop sirf 0–1 baar chalta hai; zyada kaam sirf chhote i par hai.)

Dhyan do: "do nested loops = n²" ratta mat lagao — dekho variable kaise chal raha hai.

### 7. Harmonic sum aur $\log n!$

- $\sum_{i=1}^{n} \frac{n}{i} = n\left(1 + \frac12 + \dots + \frac1n\right) = n H_n$, aur $H_n \approx \ln n$ → **Θ(n log n)**. (Jaise: har i ke liye i ke multiples tak chalna.)
- $\log n! = \Theta(n \log n)$. *Kyun:* $n! \le n^n$ → $\log n! \le n\log n$. Aur n! me aakhri n/2 terms har ek ≥ n/2 → $n! \ge (n/2)^{n/2}$ → $\log n! \ge \frac{n}{2}\log\frac{n}{2}$, jo bhi Θ(n log n) hai.

<figure class="fig">
<svg viewBox="0 0 510 142" xmlns="http://www.w3.org/2000/svg">
<rect x="20" y="22" width="18" height="96" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="44" y="70" width="18" height="48" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="68" y="86" width="18" height="32" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="92" y="94" width="18" height="24" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="116" y="98.8" width="18" height="19.2" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="140" y="102" width="18" height="16" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="164" y="104.3" width="18" height="13.7" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="188" y="106" width="18" height="12" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="212" y="107.3" width="18" height="10.7" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="236" y="108.4" width="18" height="9.6" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="260" y="109.3" width="18" height="8.7" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<rect x="284" y="110" width="18" height="8" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/>
<line x1="14" y1="118" x2="308" y2="118" style="stroke:currentColor"/>
<text x="29" y="18" text-anchor="middle" style="fill:currentColor">12</text>
<text x="53" y="66" text-anchor="middle" style="fill:currentColor">6</text>
<text x="77" y="82" text-anchor="middle" style="fill:currentColor">4</text>
<text x="101" y="90" text-anchor="middle" style="fill:currentColor">3</text>
<text x="293" y="106" text-anchor="middle" style="fill:currentColor">1</text>
<text x="29" y="134" text-anchor="middle" style="fill:var(--muted)">1</text>
<text x="53" y="134" text-anchor="middle" style="fill:var(--muted)">2</text>
<text x="77" y="134" text-anchor="middle" style="fill:var(--muted)">3</text>
<text x="101" y="134" text-anchor="middle" style="fill:var(--muted)">4</text>
<text x="293" y="134" text-anchor="middle" style="fill:var(--muted)">12</text>
<text x="197" y="134" text-anchor="middle" style="fill:var(--muted)">…</text>
<text x="316" y="40" style="fill:currentColor">bar i = n/i, n = 12</text>
<text x="316" y="62" style="fill:var(--info)">total = 12 × H₁₂ ≈ 37.2</text>
<text x="316" y="84" style="fill:var(--muted)">(n² hota to 144)</text>
<text x="316" y="106" style="fill:var(--info)">→ Θ(n log n)</text>
</svg>
<figcaption>Σ n/i ke bars (n = 12): 12, 6, 4, 3, … tezi se chhote hote jaate hain. Isliye total n² nahi balki lagbhag n ln n hota hai → Θ(n log n).</figcaption>
</figure>

Dhyan do: n! khud $c^n$ se bada hai, par uska **log** sirf n log n hai.

### 8. O, Ω, Θ ki definitions

- $f = O(g)$: koi constant c > 0 aur $n_0$ hai jisse **har** $n \ge n_0$ par $f(n) \le c\,g(n)$. (Upper bound.)
- $f = \Omega(g)$: $f(n) \ge c\,g(n)$ for all $n \ge n_0$. (Lower bound.)
- $f = \Theta(g)$: dono — O bhi aur Ω bhi.

**Example:** $f(n) = 2n^2 + 7n$, kya $f = O(n^2)$? $f(n)/n^2 = 2 + 7/n$. n ≥ 4 par $7/n \le 1.75$, to $f \le 3.75\,n^2$. Smallest integer c = 4 (n ≥ 4 ke liye).

<figure class="fig">
<svg viewBox="0 0 440 152" xmlns="http://www.w3.org/2000/svg">
<path d="M40,14 V130 H392" style="fill:none;stroke:currentColor"/>
<line x1="40" y1="82" x2="380" y2="82" style="stroke:var(--info)"/>
<line x1="40" y1="106" x2="380" y2="106" style="stroke:var(--muted);stroke-dasharray:4 3"/>
<line x1="152" y1="20" x2="152" y2="130" style="stroke:var(--muted);stroke-dasharray:4 3"/>
<polyline points="68,22 82,50 96,64 110,72.4 124,78 138,82 152,85 166,87.3 180,89.2 194,90.7 208,92 222,93.1 236,94 250,94.8 264,95.5 278,96.1 292,96.7 306,97.2 320,97.6 334,98 348,98.4 362,98.7 376,99" style="fill:none;stroke:currentColor;stroke-width:2"/>
<circle cx="124" cy="78" r="3.5" style="fill:var(--bad);stroke:var(--bad)"/>
<circle cx="152" cy="85" r="3.5" style="fill:var(--good);stroke:var(--good)"/>
<text x="160" y="34" style="fill:currentColor">f(n)/n² = 2 + 7/n</text>
<text x="270" y="70" text-anchor="middle" style="fill:var(--good)">n ≥ 4: curve line ke neeche</text>
<text x="384" y="87" style="fill:var(--info)">c = 4</text>
<text x="384" y="111" style="fill:var(--muted)">2</text>
<text x="396" y="134" style="fill:var(--muted)">n</text>
<text x="152" y="146" text-anchor="middle" style="fill:var(--muted)">n₀ = 4</text>
</svg>
<figcaption>f(n)/n² = 2 + 7/n ka curve n ≥ 4 ke baad hamesha line c = 4 ke neeche rehta hai — yahi f = O(n²) ka matlab hai. Chhote n (red dot, n = 3) par upar hona chalta hai.</figcaption>
</figure>

**Subsequence trap:** $g(n) = n^2$ (n even), $n$ (n odd). Kya $g = \Theta(n^2)$? Nahi — odd n par g = n, jo kisi bhi $c\,n^2$ se neeche gir jaata hai, to $g \ne \Omega(n^2)$. Par $g = O(n^2)$ aur $g = \Omega(n)$ sach hain.

Dhyan do: bound **saare** bade n par chahiye, sirf kuch par nahi.

### 9. Growth compare karna

**Trick:** dono functions ka log lo, ya ratio ka limit dekho.

<figure class="fig">
<svg viewBox="0 0 490 150" xmlns="http://www.w3.org/2000/svg">
<path d="M44,10 V128 H410" style="fill:none;stroke:currentColor"/>
<line x1="44" y1="128" x2="402.4" y2="25.6" style="stroke:var(--good);stroke-width:2"/>
<polyline points="45.4,128 46.8,120 48.2,115.3 49.6,112 52.4,107.3 55.2,104 60.8,99.3 66.4,96 77.6,91.3 88.8,88 111.2,83.3 133.6,80 178.4,75.3 223.2,72 244.5,70.7 312.8,67.3 402.4,64" style="fill:none;stroke:var(--info);stroke-width:2"/>
<line x1="66.4" y1="96" x2="66.4" y2="128" style="stroke:var(--muted);stroke-dasharray:4 3"/>
<line x1="244.5" y1="70.7" x2="244.5" y2="128" style="stroke:var(--muted);stroke-dasharray:4 3"/>
<circle cx="66.4" cy="96" r="3.5" style="fill:var(--info);stroke:var(--info)"/>
<circle cx="66.4" cy="121.6" r="3.5" style="fill:var(--good);stroke:var(--good)"/>
<circle cx="244.5" cy="70.7" r="3.5" style="fill:currentColor;stroke:currentColor"/>
<text x="50" y="18" style="fill:var(--muted)">log₂ (value)</text>
<text x="150" y="52" text-anchor="middle" style="fill:var(--info)">yahan (log n)¹⁰ aage</text>
<text x="330" y="112" text-anchor="middle" style="fill:var(--good)">yahan se √n aage</text>
<text x="408" y="30" style="fill:var(--good)">√n</text>
<text x="408" y="68" style="fill:var(--info)">(log n)¹⁰</text>
<text x="416" y="132" style="fill:var(--muted)">log₂ n</text>
<text x="66" y="144" text-anchor="middle" style="fill:var(--muted)">2¹⁶</text>
<text x="244" y="144" text-anchor="middle" style="fill:var(--muted)">n ≈ 2¹⁴³</text>
</svg>
<figcaption>Dono functions ka log₂ plot kiya hai. n = 2¹⁶ par (log n)¹⁰ bahut upar hai, par n ≈ 2¹⁴³ ke baad √n hamesha aage — chhote n se judge mat karo.</figcaption>
</figure>

- $(\log n)^{10}$ vs $\sqrt n$: log lene par $10 \log\log n$ vs $\frac12 \log n$ → $\sqrt n$ jeetta hai. (Chhote n par ulta dikhta hai: n = 2¹⁶ par $(\log n)^{10} = 16^{10} \approx 10^{12}$ jabki $\sqrt n = 256$. Isliye chhote n se judge mat karo.)
- **Exponent me constants:** $2^{n+1} = 2 \cdot 2^n = O(2^n)$ (additive constant = sirf factor 2). Par $2^{2n} = 4^n$, aur $4^n / 2^n = 2^n \to \infty$, to $2^{2n} \ne O(2^n)$.
- **Identity:** $a^{\log_b n} = n^{\log_b a}$ (dono ka $\log_b$ = $\log_b a \cdot \log_b n$). Example: $3^{\log_2 n} = n^{\log_2 3} \approx n^{1.585}$.
- **Log ka base** sirf constant factor hai: $\log_2 n = \log_{10} n / \log_{10} 2$, to O(log n) me base nahi likhte.

Dhyan do: polylog < $n^{\varepsilon}$ < n < n log n < $n^{1+\varepsilon}$ < polynomial < $c^n$ < n! < $n^n$.

## Solved examples

**Example 1 (NAT, easy):** Sorted array me 1000 distinct elements. Binary search (har probe = 1 comparison) me kisi bhi key (present ya absent) ke liye maximum comparisons?

**Soch:** worst case binary search → $\lfloor \log_2 n \rfloor + 1$.

**Solution:**
1. $2^9 = 512 \le 1000 < 1024 = 2^{10}$ → $\lfloor \log_2 1000 \rfloor = 9$.
2. Max = 9 + 1 = **10**.

**Galti kahan hoti hai:** +1 bhoolna (9), ya $\lceil \log_2 1000 \rceil + 1 = 11$ likhna.

**Example 2 (MCQ, medium):** Upar wala `bs` (mid = (lo + hi) // 2) array a = [2, 5, 9, 14, 20, 27, 33, 40, 46, 51, 58, 63] par x = 51 ke liye chalta hai. Kaunse indices (order me) probe hote hain?
(A) [5, 8, 10, 9] (B) [6, 9] (C) [5, 8, 9] (D) [5, 8, 10, 11]

**Soch:** trace table banao, `//` neeche round karta hai.

**Solution:**

| lo | hi | mid | a[mid] | Faisla |
|---|---|---|---|---|
| 0 | 11 | 5 | 27 | < 51 → lo = 6 |
| 6 | 11 | 8 | 46 | < 51 → lo = 9 |
| 9 | 11 | 10 | 58 | > 51 → hi = 9 |
| 9 | 9 | 9 | 51 | found |

Answer **(A) [5, 8, 10, 9]**.

**Galti kahan hoti hai:** mid ko upar round karna: (0+11+1)//2 = 6 → 33 < 51 → lo = 7 → (7+11+1)//2 = 9 → found: (B). Ya `lo = mid` (bina +1) likh kar trace ko alag bana dena.

**Example 3 (NAT, medium):** Unsorted array of 30 distinct elements par linear search (left se). Probability 0.4 ki key absent hai; warna har position barabar likely. Expected comparisons?

**Soch:** mixture → $p\cdot n + (1-p)\frac{n+1}{2}$.

**Solution:**
1. Absent: 30 comparisons, probability 0.4 → 12.
2. Present: average (30 + 1)/2 = 15.5, probability 0.6 → 9.3.
3. Total = 12 + 9.3 = **21.3**.

**Galti kahan hoti hai:** present case me n/2 = 15 lena (→ 21.0), ya probability ulti laga dena (0.6·30 + 0.4·15.5 = 24.2).

**Example 4 (NAT, medium):** n = 50 ke liye `c += 1` kitni baar chalega?
```python
c = 0
i = n
while i >= 1:
    for j in range(i):
        c += 1
    i //= 2
```

**Soch:** halving outer, inner `range(i)` → i ki values jodo.

**Solution:**
1. i ki values: 50, 25, 12, 6, 3, 1 (phir 0, loop khatam). Har baar `//` neeche round.
2. c = 50 + 25 + 12 + 6 + 3 + 1 = **97**.
3. Order: geometric sum < 2n → Θ(n).

**Galti kahan hoti hai:** 25 // 2 ko 12.5 ya 13 lena, ya "outer log n, inner n → n log n" bol dena. Inner `range(i)` hai, `range(n)` nahi.

**Example 5 (NAT, medium):** n = 10 ke liye `c += 1` kitni baar?
```python
c = 0
for i in range(n):
    for j in range(i + 1, n):
        for k in range(j + 1, n):
            c += 1
```

**Soch:** i < j < k, sab 0..n−1 me → 3 alag numbers chunne ke tareeke.

**Solution:**
1. Har set {i, j, k} of 3 distinct indices ek hi baar, increasing order me gina jaata hai.
2. $\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{6} = 120$. Answer **120**.

**Galti kahan hoti hai:** $n^3/6 = 166.7$ ya $n^3 = 1000$ likh dena — wo sirf order hai, exact count nahi.

**Example 6 (MSQ, hard):** Kaunse statements true hain?
(A) $4^n = O(2^n)$
(B) $3^{\log_2 n} = n^{\log_2 3}$
(C) $(\log_2 n)^{20} = O(n^{0.1})$
(D) $n \log n = \Omega(n^{1.01})$

**Soch:** growth ladder, exponent constants, $a^{\log_b n}$ identity.

**Solution:**
1. (A) $4^n / 2^n = 2^n \to \infty$ → **false**.
2. (B) Dono ka $\log_2$: $\log_2 n \cdot \log_2 3$ = same → **true**.
3. (C) polylog < kisi bhi $n^{\varepsilon}$ → **true** (bahut bade n par).
4. (D) $n^{1.01} / (n\log n) = n^{0.01}/\log n \to \infty$, to $n\log n$ chhota hai → Ω **false**.
Answer **(B), (C)**.

**Galti kahan hoti hai:** (A) ko "4ⁿ aur 2ⁿ dono exponential hain" soch kar true kehna. Exponent ka multiplier (2n) order badal deta hai. (C) ko chhote n (jaise n = 1000) par check kar ke false bolna.

## Confusions clear karo

**Q:** Binary search me comparisons ⌊log₂ n⌋ + 1 hai ya ⌈log₂ n⌉?
**A:** `while lo <= hi` aur har probe ek comparison wale version me worst case $\lfloor \log_2 n \rfloor + 1$ hai. Ye $\lceil \log_2(n+1) \rceil$ ke barabar hai. Sirf $\lceil \log_2 n \rceil$ n = 8 par 3 deta hai, jabki sahi 4 hai.

**Q:** Θ(log n) me log ka base kyun nahi likhte?
**A:** $\log_a n = \log_b n / \log_b a$ — base badalne se sirf constant multiply hota hai, aur O/Θ constants ignore karte hain. Par exponent me base matter karta hai: $2^n$ aur $4^n$ alag hain.

**Q:** O aur Θ me farak? "Binary search O(n) hai" galat hai kya?
**A:** Technically sahi hai — O sirf upper bound hai, aur log n ≤ n. Par tight answer Θ(log n) hai. MCQ me "best describes" pooche to tight bound do.

**Q:** Do nested loops hamesha n² kyun nahi?
**A:** Agar inner variable double hota hai ya inner range outer ke saath chhoti hoti jaati hai, to count kam hota hai. Hamesha inner count likh kar sum karo.

**Q:** Chhote n par $(\log n)^{10}$, $\sqrt n$ se bada hai, phir bhi "chhota" kyun?
**A:** Asymptotic = n → ∞. Ek point ke baad $\sqrt n$ hamesha aage nikal jaata hai (lagbhag n ≈ 2¹⁴⁴ ke baad). Order sirf bahut bade n par decide hota hai.

**Q:** Linked list sorted ho to binary search ka time?
**A:** Comparisons log n ho sakte hain, par har mid tak chal kar pahunchna padta hai: n/2 + n/4 + … ≈ n steps → Θ(n). Linear search jitna hi.

## Khud try karo

**1.** Sorted array of 31 elements, binary search. Kitne keys exactly 5 comparisons me milte hain? Aur maximum comparisons?

<details><summary>Answer dekho</summary>

31 = $2^5 - 1$, perfect tree: levels 1..5 par 1, 2, 4, 8, 16 keys. Exactly 5 comparisons: **16** keys. Max = ⌊log₂ 31⌋ + 1 = 4 + 1 = **5**.

</details>

**2.** n = 8 ke liye `c += 1` kitni baar? Order kya hai?
```python
c = 0
for i in range(1, n + 1):
    j = 1
    while j <= i:
        c += 1
        j *= 2
```

<details><summary>Answer dekho</summary>

Har i ke liye inner = ⌊log₂ i⌋ + 1: i = 1..8 → 1, 2, 2, 3, 3, 3, 3, 4. Sum = **21**.
Order: $\sum_{i=1}^n (\lfloor \log_2 i \rfloor + 1) = \Theta(\log n!) = $ **Θ(n log n)**.

</details>

**3.** $f(n) = 2n^2 + 7n$. Smallest integer c jisse $f(n) \le c\,n^2$ for all n ≥ 5?

<details><summary>Answer dekho</summary>

$f/n^2 = 2 + 7/n$, jo n badhne par ghatta hai, to max n = 5 par: 2 + 1.4 = 3.4. Smallest integer c = **4**.

</details>

**4.** Increasing order me lagao: $f_1 = \sqrt n$, $f_2 = (\log n)^3$, $f_3 = n/\log n$, $f_4 = 2^{\log_2 n}$.

<details><summary>Answer dekho</summary>

$f_4 = n$. Order: $f_2 < f_1 < f_3 < f_4$ — polylog < $n^{0.5}$ < $n/\log n$ < n.

</details>

**5.** Array [5, 1, 9, 3, 7] (unsorted) par binary search (mid = (lo + hi) // 2) se 7 dhoondo. Milega?

<details><summary>Answer dekho</summary>

lo = 0, hi = 4, mid = 2 → 9 > 7 → hi = 1. mid = 0 → 5 < 7 → lo = 1. mid = 1 → 1 < 7 → lo = 2 > hi. **Absent** report hoga, jabki 7 index 4 par hai. Binary search ko sorted data chahiye.

</details>

## Ek page me

- Linear search: successful avg $\frac{n+1}{2}$, unsuccessful n; mixed = $p n + (1-p)\frac{n+1}{2}$.
- Binary search: sorted + O(1) indexing; mid = (lo + hi) // 2; `while lo <= hi`.
- Worst case $\lfloor \log_2 n \rfloor + 1$ comparisons (n = 100 → 7, n = 1000 → 10).
- $n = 2^k - 1$: $2^{j-1}$ keys need exactly j comparisons.
- Unsorted pe binary search key miss kar sakta hai; duplicates me leftmost guaranteed nahi; linked list pe Θ(n) time.
- Loops: inner count likho, phir sum; $\sum i = n(n+1)/2$; i < j < k → $\binom{n}{3}$.
- Doubling/halving → log; geometric sum = Θ(largest term) (outer doubling + inner `range(i)` = Θ(n)).
- $\sum n/i = \Theta(n\log n)$; $\log n! = \Theta(n\log n)$.
- O = upper (c, n₀, all n ≥ n₀), Ω = lower, Θ = dono; odd/even subsequence se Θ toot sakta hai.
- Ladder: 1 < log log n < log n < polylog < $n^{\varepsilon}$ < n < n log n < $n^{1+\varepsilon}$ < $n^k$ < $c^n$ < n! < $n^n$.
- $2^{n+1} = O(2^n)$, par $2^{2n} \ne O(2^n)$; $a^{\log_b n} = n^{\log_b a}$.

Revision ke liye **Short note** tab dekho.
