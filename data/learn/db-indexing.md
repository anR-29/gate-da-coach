# File organization and indexing

> **Time:** ~35 min · **Pehle aana chahiye:** keys (Day 36), floor/ceiling, $\log_2$, binary search ka idea · **Day:** 40

## Ye topic kyun?

Database ka data disk pe **blocks** me rehta hai, aur disk se ek block padhna (ek **block access**) RAM ke kaam se hazaaron guna slow hai. Isliye query ki speed ka asli naap hai: "kitne blocks padhne pade?" **Index** ek kitaab ke index jaisa hai jo seedha sahi page tak le jaata hai. GATE DA me yahan se pure numerical sawal aate hain (NAT, 1–2 marks): blocking factor, index kitne blocks lega, search me kitne accesses, B+ tree ka order aur height — saath me dense/sparse/B+/hash ke theory MCQ/MSQ.

## Picture se samjho

Ek sorted file socho jisme records key ke order me blocks me rakhe hain. **Sparse index** har block ke sirf pehle key ko yaad rakhta hai — jaise dictionary ke page ke upar likha pehla shabd. **Dense index** har record ka entry rakhta hai — zaroori jab file us column pe sorted hi na ho.

<figure class="fig">
<svg viewBox="0 0 620 230" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<defs><marker id="idxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<text x="150" y="20" text-anchor="middle" font-weight="bold">Sparse (primary)</text>
<rect x="20" y="45" width="60" height="30" fill="none" style="stroke:var(--info)"/><text x="50" y="65" text-anchor="middle">10</text>
<rect x="20" y="105" width="60" height="30" fill="none" style="stroke:var(--info)"/><text x="50" y="125" text-anchor="middle">30</text>
<rect x="20" y="165" width="60" height="30" fill="none" style="stroke:var(--info)"/><text x="50" y="185" text-anchor="middle">50</text>
<rect x="170" y="35" width="110" height="50" fill="none" stroke="currentColor"/><text x="225" y="56" text-anchor="middle">10</text><text x="225" y="78" text-anchor="middle">20</text>
<rect x="170" y="95" width="110" height="50" fill="none" stroke="currentColor"/><text x="225" y="116" text-anchor="middle">30</text><text x="225" y="138" text-anchor="middle">40</text>
<rect x="170" y="155" width="110" height="50" fill="none" stroke="currentColor"/><text x="225" y="176" text-anchor="middle">50</text><text x="225" y="198" text-anchor="middle">60</text>
<line x1="80" y1="60" x2="168" y2="51" stroke="currentColor" marker-end="url(#idxa)"/>
<line x1="80" y1="120" x2="168" y2="111" stroke="currentColor" marker-end="url(#idxa)"/>
<line x1="80" y1="180" x2="168" y2="171" stroke="currentColor" marker-end="url(#idxa)"/>
<line x1="310" y1="30" x2="310" y2="210" style="stroke:var(--muted)" stroke-dasharray="4 4"/>
<text x="470" y="20" text-anchor="middle" font-weight="bold">Dense (secondary)</text>
<rect x="340" y="30" width="60" height="180" fill="none" style="stroke:var(--mark)"/>
<line x1="340" y1="60" x2="400" y2="60" style="stroke:var(--mark)"/><line x1="340" y1="90" x2="400" y2="90" style="stroke:var(--mark)"/><line x1="340" y1="120" x2="400" y2="120" style="stroke:var(--mark)"/><line x1="340" y1="150" x2="400" y2="150" style="stroke:var(--mark)"/><line x1="340" y1="180" x2="400" y2="180" style="stroke:var(--mark)"/>
<text x="370" y="50" text-anchor="middle">5</text><text x="370" y="80" text-anchor="middle">17</text><text x="370" y="110" text-anchor="middle">29</text><text x="370" y="140" text-anchor="middle">42</text><text x="370" y="170" text-anchor="middle">63</text><text x="370" y="200" text-anchor="middle">88</text>
<rect x="500" y="35" width="100" height="50" fill="none" stroke="currentColor"/><text x="550" y="56" text-anchor="middle">42</text><text x="550" y="78" text-anchor="middle">17</text>
<rect x="500" y="95" width="100" height="50" fill="none" stroke="currentColor"/><text x="550" y="116" text-anchor="middle">88</text><text x="550" y="138" text-anchor="middle">5</text>
<rect x="500" y="155" width="100" height="50" fill="none" stroke="currentColor"/><text x="550" y="176" text-anchor="middle">63</text><text x="550" y="198" text-anchor="middle">29</text>
<line x1="400" y1="45" x2="530" y2="133" style="stroke:var(--mark)" marker-end="url(#idxa)"/>
<line x1="400" y1="75" x2="530" y2="73" style="stroke:var(--mark)" marker-end="url(#idxa)"/>
<line x1="400" y1="105" x2="530" y2="193" style="stroke:var(--mark)" marker-end="url(#idxa)"/>
<line x1="400" y1="135" x2="530" y2="51" style="stroke:var(--mark)" marker-end="url(#idxa)"/>
<line x1="400" y1="165" x2="530" y2="171" style="stroke:var(--mark)" marker-end="url(#idxa)"/>
<line x1="400" y1="195" x2="530" y2="111" style="stroke:var(--mark)" marker-end="url(#idxa)"/>
</svg>
<figcaption>Left: file key pe sorted hai, to har block ka ek entry kaafi (3 entries, 6 records). Right: file is column pe sorted nahi, to har record ka entry chahiye (6 entries).</figcaption>
</figure>

Dhyan do: sparse index tabhi chalta hai jab file **usi field** pe sorted ho — tabhi "30 aur 50 ke beech wala block" bolna meaningful hai. Right side me 29 kahin bhi ho sakta hai, isliye har value ka pointer chahiye.

Bade data ke liye index bhi bada ho jaata hai, to index ka index banate hain — yahi idea **B+ tree** hai: ek balanced tree jiske upar ke nodes sirf "raasta" dikhate hain aur neeche ke leaves me saari keys + record pointers hote hain, aur leaves ek doosre se linked hote hain.

<figure class="fig">
<svg viewBox="0 0 600 225" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="currentColor">
<defs><marker id="idxb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<rect x="230" y="20" width="140" height="40" fill="none" style="stroke:var(--info)"/>
<line x1="276" y1="20" x2="276" y2="60" style="stroke:var(--info)"/>
<line x1="323" y1="20" x2="323" y2="60" style="stroke:var(--info)"/>
<text x="276" y="15" text-anchor="middle" font-size="12">30</text>
<text x="323" y="15" text-anchor="middle" font-size="12">60</text>
<text x="253" y="45" text-anchor="middle" font-size="11">&lt;30</text>
<text x="300" y="45" text-anchor="middle" font-size="11">30–59</text>
<text x="347" y="45" text-anchor="middle" font-size="11">≥60</text>
<line x1="253" y1="60" x2="100" y2="128" stroke="currentColor" marker-end="url(#idxb)"/>
<line x1="300" y1="60" x2="300" y2="128" stroke="currentColor" marker-end="url(#idxb)"/>
<line x1="347" y1="60" x2="500" y2="128" stroke="currentColor" marker-end="url(#idxb)"/>
<text x="390" y="35" font-size="12" style="fill:var(--muted)">internal: keys + child pointers</text>
<rect x="30" y="130" width="140" height="40" fill="none" style="stroke:var(--good)"/>
<text x="100" y="155" text-anchor="middle">10   20</text>
<rect x="230" y="130" width="140" height="40" fill="none" style="stroke:var(--good)"/>
<text x="300" y="155" text-anchor="middle">30   40   50</text>
<rect x="430" y="130" width="140" height="40" fill="none" style="stroke:var(--good)"/>
<text x="500" y="155" text-anchor="middle">60   70</text>
<line x1="170" y1="150" x2="228" y2="150" style="stroke:var(--mark)" marker-end="url(#idxb)"/>
<line x1="370" y1="150" x2="428" y2="150" style="stroke:var(--mark)" marker-end="url(#idxb)"/>
<text x="199" y="143" text-anchor="middle" font-size="11" style="fill:var(--mark)">next</text>
<text x="399" y="143" text-anchor="middle" font-size="11" style="fill:var(--mark)">next</text>
<text x="300" y="200" text-anchor="middle" font-size="12" style="fill:var(--muted)">leaves: har key + record pointer; range query = ek leaf dhoondo, phir next-next chalo</text>
</svg>
<figcaption>B+ tree. Root ke 3 child pointers aur 2 keys (pointers = keys + 1). Saari keys leaves me, leaves linked.</figcaption>
</figure>

Dhyan do: root me 30 aur 60 dobara leaves me bhi hain — B+ tree me internal keys sirf signboard hain. Range query (30 se 65) ke liye ek baar neeche jao, phir "next" pointers pe chalo.

## Concept step-by-step

Running example: file me $r$ = 20,000 records, har record $R$ = 120 bytes, block size $B$ = 1024 bytes. Key 12 bytes, block pointer 8 bytes.

### 1. Blocking factor aur data blocks

**Blocking factor** (bfr) = ek block me kitne poore records aate hain. **Unspanned** (ek record do blocks me nahi toot-ta) me:

$$bfr = \left\lfloor \frac{B}{R} \right\rfloor, \qquad \text{data blocks } b = \left\lceil \frac{r}{bfr} \right\rceil$$

**Kyun floor aur ceiling?** Aadha record block me nahi aa sakta → neeche round (floor). Par aakhri aadha bhara block bhi ek block hai → upar round (ceiling).

**Example:** bfr = ⌊1024/120⌋ = ⌊8.53⌋ = 8. b = ⌈20000/8⌉ = **2500** blocks.

<figure class="fig">
<svg viewBox="0 0 480 104" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="20" y="16" font-weight="bold">1 block = 1024 bytes</text>
<rect x="20" y="24" width="50" height="30" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="45" y="44" text-anchor="middle">120</text><rect x="70" y="24" width="50" height="30" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="95" y="44" text-anchor="middle">120</text><rect x="120" y="24" width="50" height="30" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="145" y="44" text-anchor="middle">120</text><rect x="170" y="24" width="50" height="30" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="195" y="44" text-anchor="middle">120</text>
<rect x="220" y="24" width="50" height="30" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="245" y="44" text-anchor="middle">120</text><rect x="270" y="24" width="50" height="30" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="295" y="44" text-anchor="middle">120</text><rect x="320" y="24" width="50" height="30" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="345" y="44" text-anchor="middle">120</text><rect x="370" y="24" width="50" height="30" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="395" y="44" text-anchor="middle">120</text>
<rect x="420" y="24" width="27" height="30" style="fill:var(--bad);stroke:var(--bad)" fill-opacity="0.15" stroke-dasharray="4 3"/>
<text x="20" y="74">8 records × 120 = 960 bytes</text>
<text x="447" y="74" text-anchor="end" style="fill:var(--bad)">64 bytes khaali</text>
<text x="233" y="96" text-anchor="middle" font-weight="bold" style="fill:var(--good)">20000 records ÷ 8 = 2500 blocks</text>
</svg>
<figcaption>Ek block me 120 bytes ke 8 poore records aate hain; bache 64 bytes me 9va record nahi aata, isliye floor. Phir 20000 records ke liye 2500 blocks.</figcaption>
</figure>

Dhyan do: blocks aur levels me hamesha ceiling; capacity (bfr, order) me floor.

### 2. Bina index: linear vs binary search

- Unsorted (heap) file: worst case saare $b$ blocks padho; average ~$b/2$.
- Key pe sorted file: blocks pe binary search → $\lceil \log_2 b \rceil$ accesses.

**Example:** $\lceil \log_2 2500 \rceil$: $2^{11} = 2048 < 2500 \le 4096 = 2^{12}$ → **12** accesses.

<figure class="fig">
<svg viewBox="0 0 500 110" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="8" y="24">linear worst</text><rect x="112" y="10" width="280" height="18" rx="3" style="fill:var(--bad);stroke:var(--bad)" fill-opacity="0.15"/><text x="398" y="24">2500 blocks</text>
<text x="8" y="50">linear avg</text><rect x="112" y="36" width="140" height="18" rx="3" style="fill:var(--mark);stroke:var(--mark)" fill-opacity="0.15"/><text x="258" y="50">1250 blocks</text>
<text x="8" y="76">binary</text><rect x="112" y="62" width="3" height="18" style="fill:var(--good);stroke:var(--good)" fill-opacity="1"/><text x="121" y="76" font-weight="bold" style="fill:var(--good)">12 blocks</text>
<text x="250" y="102" text-anchor="middle" style="fill:var(--muted)">har access pe aadha: 2500 → 1250 → 625 → … → 1 (12 baar)</text>
</svg>
<figcaption>Bina sorting ke 2500 blocks tak padhne pad sakte hain. Sorted file pe har access bache hue blocks ko aadha kar deta hai, to sirf 12 accesses.</figcaption>
</figure>

Dhyan do: $\log_2 2500 \approx 11.3$ ko 11 mat likho; ceiling = 12.

### 3. Primary index (sparse)

File **ordering key** (jis key pe sorted hai, aur values unique) pe index. Har data block ka ek entry: (block ka pehla key, block pointer). Isliye **sparse**.

- Entries = data blocks = $b$.
- Index entry size = key + pointer = 12 + 8 = 20 bytes → index bfr = ⌊1024/20⌋ = 51.
- Index blocks = ⌈2500/51⌉ = ⌈49.02⌉ = **50**.

Single-level index pe search: index pe binary search + 1 data block = $\lceil \log_2 50 \rceil + 1 = 6 + 1 = 7$ accesses (12 se kaafi kam).

<figure class="fig">
<svg viewBox="0 0 460 158" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<defs><marker id="db-indexing-s3-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<text x="90" y="16" text-anchor="middle" font-weight="bold">index: 1 entry/block</text><text x="355" y="16" text-anchor="middle" font-weight="bold">2500 data blocks</text>
<rect x="30" y="26" width="120" height="28" rx="6" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="90" y="45" text-anchor="middle">key 1</text><rect x="290" y="26" width="130" height="28" rx="6" fill="none" stroke="currentColor"/><text x="355" y="45" text-anchor="middle">rec 1–8</text>
<rect x="30" y="62" width="120" height="28" rx="6" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="90" y="81" text-anchor="middle">key 9</text><rect x="290" y="62" width="130" height="28" rx="6" fill="none" stroke="currentColor"/><text x="355" y="81" text-anchor="middle">rec 9–16</text>
<rect x="30" y="98" width="120" height="28" rx="6" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="90" y="117" text-anchor="middle">key 17</text><rect x="290" y="98" width="130" height="28" rx="6" fill="none" stroke="currentColor"/><text x="355" y="117" text-anchor="middle">rec 17–24</text>
<line x1="150" y1="40" x2="288" y2="40" style="stroke:var(--info)" marker-end="url(#db-indexing-s3-arrow)"/><line x1="150" y1="76" x2="288" y2="76" style="stroke:var(--info)" marker-end="url(#db-indexing-s3-arrow)"/><line x1="150" y1="112" x2="288" y2="112" style="stroke:var(--info)" marker-end="url(#db-indexing-s3-arrow)"/>
<text x="230" y="150" text-anchor="middle" style="fill:var(--muted)">2500 entries ÷ 51 = 50 index blocks; search 6 + 1 = 7</text>
</svg>
<figcaption>Sparse index: har data block ka sirf pehla key index me hai (key 1, 9, 17, …). Isliye entries = 2500 blocks, 20000 records nahi.</figcaption>
</figure>

Dhyan do: sparse = entries per **block**, dense = entries per **record**.

### 4. Clustering index

File kisi **non-key** field pe sorted ho (jaise `dept`, jisme repeat values hain). Har **distinct value** ka ek entry, jo us value ke pehle block ko point kare.

**Example:** 400 alag depts → 400 entries → ⌈400/51⌉ = **8** index blocks.

<figure class="fig">
<svg viewBox="0 0 440 158" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<defs><marker id="db-indexing-s4-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<text x="86" y="16" text-anchor="middle" font-weight="bold">index: 1 entry/dept</text><text x="315" y="16" text-anchor="middle" font-weight="bold">file dept pe sorted</text>
<rect x="46" y="26" width="80" height="28" rx="6" style="fill:var(--mark);stroke:var(--mark)" fill-opacity="0.15"/><text x="86" y="45" text-anchor="middle">CS</text><rect x="240" y="26" width="150" height="28" rx="6" fill="none" stroke="currentColor"/><text x="315" y="45" text-anchor="middle">CS, CS, CS</text>
<rect x="46" y="62" width="80" height="28" rx="6" style="fill:var(--mark);stroke:var(--mark)" fill-opacity="0.15"/><text x="86" y="81" text-anchor="middle">EE</text><rect x="240" y="62" width="150" height="28" rx="6" fill="none" stroke="currentColor"/><text x="315" y="81" text-anchor="middle">CS, EE, EE</text>
<rect x="46" y="98" width="80" height="28" rx="6" style="fill:var(--mark);stroke:var(--mark)" fill-opacity="0.15"/><text x="86" y="117" text-anchor="middle">ME</text><rect x="240" y="98" width="150" height="28" rx="6" fill="none" stroke="currentColor"/><text x="315" y="117" text-anchor="middle">EE, ME, ME</text>
<line x1="126" y1="40" x2="238" y2="40" style="stroke:var(--mark)" marker-end="url(#db-indexing-s4-arrow)"/><line x1="126" y1="76" x2="238" y2="76" style="stroke:var(--mark)" marker-end="url(#db-indexing-s4-arrow)"/><line x1="126" y1="112" x2="238" y2="112" style="stroke:var(--mark)" marker-end="url(#db-indexing-s4-arrow)"/>
<text x="220" y="150" text-anchor="middle" style="fill:var(--muted)">400 depts → 400 entries → 8 index blocks</text>
</svg>
<figcaption>Clustering index: har alag dept ka ek hi entry, jo us dept ke pehle block ko point karta hai (EE doosre block se shuru). Records 20000 hon, entries sirf 400.</figcaption>
</figure>

Dhyan do: clustering index key field pe nahi hota; key field pe ho to wo primary index hai.

### 5. Secondary index (dense)

Kisi bhi **non-ordering** field pe. File us field pe sorted nahi, isliye har record ka entry: **dense**.

**Example:** 20,000 entries → ⌈20000/51⌉ = ⌈392.2⌉ = **393** index blocks.

<figure class="fig">
<svg viewBox="0 0 460 144" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<defs><marker id="db-indexing-s5-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<text x="60" y="16" text-anchor="middle" font-weight="bold">index (sorted)</text><text x="225" y="16" text-anchor="middle" font-weight="bold">file (unsorted)</text>
<rect x="20" y="24" width="60" height="112" fill="none" style="stroke:var(--mark)"/><line x1="20" y1="52" x2="80" y2="52" style="stroke:var(--mark)"/><line x1="20" y1="80" x2="80" y2="80" style="stroke:var(--mark)"/><line x1="20" y1="108" x2="80" y2="108" style="stroke:var(--mark)"/>
<text x="50" y="43" text-anchor="middle">5</text><text x="50" y="71" text-anchor="middle">17</text><text x="50" y="99" text-anchor="middle">29</text><text x="50" y="127" text-anchor="middle">42</text>
<rect x="180" y="30" width="90" height="44" fill="none" stroke="currentColor"/><text x="225" y="48" text-anchor="middle">42</text><text x="225" y="68" text-anchor="middle">17</text>
<rect x="180" y="86" width="90" height="44" fill="none" stroke="currentColor"/><text x="225" y="104" text-anchor="middle">29</text><text x="225" y="124" text-anchor="middle">5</text>
<line x1="80" y1="38" x2="196" y2="119" style="stroke:var(--mark)" marker-end="url(#db-indexing-s5-arrow)"/><line x1="80" y1="66" x2="196" y2="64" style="stroke:var(--mark)" marker-end="url(#db-indexing-s5-arrow)"/>
<line x1="80" y1="94" x2="196" y2="100" style="stroke:var(--mark)" marker-end="url(#db-indexing-s5-arrow)"/><line x1="80" y1="122" x2="196" y2="45" style="stroke:var(--mark)" marker-end="url(#db-indexing-s5-arrow)"/>
<text x="296" y="50">har record ka</text><text x="296" y="68">ek entry: dense</text>
<text x="296" y="100" style="fill:var(--mark)">20000 entries</text><text x="296" y="118" font-weight="bold" style="fill:var(--mark)">÷ 51 = 393 blocks</text>
</svg>
<figcaption>File is field pe sorted nahi hai, to arrows cross karte hain aur har record ko apna entry chahiye. Isliye 20000 entries aur 393 index blocks (sparse primary me sirf 50 the).</figcaption>
</figure>

**Ek file pe kitne?** File ka physical order ek hi ho sakta hai, isliye **zyada se zyada ek** primary *ya* clustering index. Secondary indexes jitne chaho.

Dhyan do: secondary index hamesha dense hota hai; sparse ke liye sorted order chahiye jo sirf ek field ka ho sakta hai.

### 6. Multilevel index

Index khud bada hai to uske blocks pe ek aur sparse index banao, phir uska, … jab tak top level **ek block** me na aa jaaye. Har level pe entries = neeche wale level ke blocks, aur divide by index bfr.

**Search cost = levels + 1** (har level ka ek block, phir ek data block).

**Example (sparse primary):** level 1: ⌈2500/51⌉ = 50 blocks → level 2: ⌈50/51⌉ = 1. Levels = 2 → accesses = 2 + 1 = **3**.

**Example (dense secondary):** level 1: 393 → level 2: ⌈393/51⌉ = 8 → level 3: 1. Levels = 3 → accesses = **4**.

<figure class="fig">
<svg viewBox="0 0 500 142" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="120" y="16" text-anchor="middle" font-weight="bold">sparse primary</text>
<rect x="100" y="48" width="40" height="20" rx="3" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.15"/><text x="120" y="63" text-anchor="middle">1</text>
<rect x="60" y="72" width="120" height="20" rx="3" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="120" y="87" text-anchor="middle">50</text>
<rect x="20" y="96" width="200" height="20" rx="3" fill="none" stroke="currentColor"/><text x="120" y="111" text-anchor="middle">2500 data blocks</text>
<text x="120" y="134" text-anchor="middle" style="fill:var(--muted)">2 levels + 1 = 3 accesses</text>
<line x1="245" y1="8" x2="245" y2="138" style="stroke:var(--muted)" stroke-dasharray="4 4"/>
<text x="370" y="16" text-anchor="middle" font-weight="bold">dense secondary</text>
<rect x="350" y="24" width="40" height="20" rx="3" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.15"/><text x="370" y="39" text-anchor="middle">1</text>
<rect x="330" y="48" width="80" height="20" rx="3" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="370" y="63" text-anchor="middle">8</text>
<rect x="290" y="72" width="160" height="20" rx="3" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="370" y="87" text-anchor="middle">393</text>
<rect x="260" y="96" width="220" height="20" rx="3" fill="none" stroke="currentColor"/><text x="370" y="111" text-anchor="middle">2500 data blocks</text>
<text x="370" y="134" text-anchor="middle" style="fill:var(--muted)">3 levels + 1 = 4 accesses</text>
</svg>
<figcaption>Rangi bars index levels ke blocks hain: har level neeche wale ko 51 se divide karta hai, jab tak upar 1 block bache. Search = har level ka 1 block + 1 data block: 3 aur 4 accesses.</figcaption>
</figure>

Dhyan do: aakhri "+1" (data block) bhoolna classic galti hai.

### 7. B+ tree node ka order

**Order p** = internal node ke maximum child pointers. Internal node me p pointers aur **p − 1** keys (do pointers ke beech ek key — figure dekho):

$$p \cdot P_{block} + (p-1)\cdot K \le B$$

**Example:** $8p + 12(p - 1) \le 1024$ → $20p \le 1036$ → $p \le 51.8$ → **p = 51**.

**Leaf node:** har key ke saath **record pointer** $P_r$, aur ek **next-leaf** pointer:

$$n\,(K + P_r) + P_{next} \le B$$

**Example** ($P_r$ = 10, $P_{next}$ = 8): $22n + 8 \le 1024$ → $n \le 46.18$ → **n = 46**.

<figure class="fig">
<svg viewBox="0 0 500 122" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<defs><marker id="db-indexing-s7-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<text x="8" y="14">internal: 51 pointers × 8 + 50 keys × 12 = 1008 ≤ 1024</text>
<rect x="20" y="22" width="24" height="28" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="32" y="41" text-anchor="middle">P</text><rect x="44" y="22" width="36" height="28" style="fill:var(--mark);stroke:var(--mark)" fill-opacity="0.15"/><text x="62" y="41" text-anchor="middle">K</text><rect x="80" y="22" width="24" height="28" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="92" y="41" text-anchor="middle">P</text><rect x="104" y="22" width="36" height="28" style="fill:var(--mark);stroke:var(--mark)" fill-opacity="0.15"/><text x="122" y="41" text-anchor="middle">K</text><rect x="140" y="22" width="24" height="28" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="152" y="41" text-anchor="middle">P</text>
<text x="184" y="41" text-anchor="middle">…</text><rect x="204" y="22" width="36" height="28" style="fill:var(--mark);stroke:var(--mark)" fill-opacity="0.15"/><text x="222" y="41" text-anchor="middle">K</text><rect x="240" y="22" width="24" height="28" style="fill:var(--info);stroke:var(--info)" fill-opacity="0.15"/><text x="252" y="41" text-anchor="middle">P</text>
<text x="280" y="41" style="fill:var(--muted)">pointers = keys + 1</text>
<text x="8" y="78">leaf: 46 × (key 12 + rec ptr 10) + next 8 = 1020 ≤ 1024</text>
<rect x="20" y="86" width="36" height="28" style="fill:var(--mark);stroke:var(--mark)" fill-opacity="0.15"/><text x="38" y="105" text-anchor="middle">K</text><rect x="56" y="86" width="30" height="28" style="fill:var(--muted);stroke:var(--muted)" fill-opacity="0.15"/><text x="71" y="105" text-anchor="middle">Pr</text><rect x="86" y="86" width="36" height="28" style="fill:var(--mark);stroke:var(--mark)" fill-opacity="0.15"/><text x="104" y="105" text-anchor="middle">K</text><rect x="122" y="86" width="30" height="28" style="fill:var(--muted);stroke:var(--muted)" fill-opacity="0.15"/><text x="137" y="105" text-anchor="middle">Pr</text>
<text x="172" y="105" text-anchor="middle">…</text><rect x="192" y="86" width="36" height="28" style="fill:var(--mark);stroke:var(--mark)" fill-opacity="0.15"/><text x="210" y="105" text-anchor="middle">K</text><rect x="228" y="86" width="30" height="28" style="fill:var(--muted);stroke:var(--muted)" fill-opacity="0.15"/><text x="243" y="105" text-anchor="middle">Pr</text><rect x="262" y="86" width="44" height="28" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.15"/><text x="284" y="105" text-anchor="middle">next</text>
<line x1="306" y1="100" x2="340" y2="100" style="stroke:var(--good)" marker-end="url(#db-indexing-s7-arrow)"/><text x="346" y="105" style="fill:var(--good)">agla leaf</text>
</svg>
<figcaption>Internal node me pointers (P) aur keys (K) ek ke baad ek: 51 pointers ke beech 50 keys. Leaf me har key ke saath record pointer (Pr), aur ant me ek next pointer: 46 keys.</figcaption>
</figure>

**B-tree** (B+ nahi) me har internal node bhi har key ke saath data pointer rakhta hai:

$$p \cdot P_{block} + (p-1)(K + P_r) \le B$$

**Example:** $8p + 22(p-1) \le 1024$ → $30p \le 1046$ → **p = 34**. B+ tree (51) se kam — isliye B+ tree ka fanout zyada aur height kam hoti hai.

Dhyan do: p pointers ke saath p keys nahi, **p − 1** keys. Aur leaf me next pointer gino.

### 8. B+ tree: maximum aur minimum keys, height

Tree me $h$ levels (root se leaves tak), fanout p, leaf capacity m.

**Maximum:** har node full. Root ke p children, unke $p^2$, … leaf level pe $p^{h-1}$ leaves, har ek me m keys:

$$\text{max keys} = p^{h-1}\cdot m$$

**Minimum:** root ke kam se kam **2** children; baaki internal nodes ke kam se kam $\lceil p/2 \rceil$; har leaf me kam se kam $\lceil m/2 \rceil$ keys:

$$\text{min keys} = 2\cdot\lceil p/2\rceil^{\,h-2}\cdot\lceil m/2\rceil$$

**Kyun root alag?** Root ko half-full hone ki shart nahi; tree ki shuruaat me root ke bas 2 children hote hain.

**Toy example:** p = 4, m = 3, h = 3. Max = $4^2 \cdot 3 = 48$. Min = $2 \cdot 2 \cdot 2 = 8$.

<figure class="fig">
<svg viewBox="0 0 520 144" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="125" y="14" text-anchor="middle" font-weight="bold">minimum: 2 × 2 × 2 = 8 keys</text>
<rect x="105" y="24" width="40" height="20" rx="3" fill="none" style="stroke:var(--info)"/><rect x="45" y="62" width="40" height="20" rx="3" fill="none" style="stroke:var(--info)"/><rect x="165" y="62" width="40" height="20" rx="3" fill="none" style="stroke:var(--info)"/>
<line x1="125" y1="44" x2="65" y2="62" stroke="currentColor"/><line x1="125" y1="44" x2="185" y2="62" stroke="currentColor"/><line x1="65" y1="82" x2="35" y2="100" stroke="currentColor"/><line x1="65" y1="82" x2="95" y2="100" stroke="currentColor"/><line x1="185" y1="82" x2="155" y2="100" stroke="currentColor"/><line x1="185" y1="82" x2="215" y2="100" stroke="currentColor"/>
<rect x="17" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="29" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="41" y="100" width="12" height="16" fill="none" style="stroke:var(--muted)" stroke-dasharray="2 2"/>
<rect x="77" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="89" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="101" y="100" width="12" height="16" fill="none" style="stroke:var(--muted)" stroke-dasharray="2 2"/>
<rect x="137" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="149" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="161" y="100" width="12" height="16" fill="none" style="stroke:var(--muted)" stroke-dasharray="2 2"/>
<rect x="197" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="209" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="221" y="100" width="12" height="16" fill="none" style="stroke:var(--muted)" stroke-dasharray="2 2"/>
<text x="125" y="136" text-anchor="middle" style="fill:var(--muted)">har leaf aadha bhara: 2 keys</text>
<line x1="252" y1="6" x2="252" y2="140" style="stroke:var(--muted)" stroke-dasharray="4 4"/>
<text x="390" y="14" text-anchor="middle" font-weight="bold">maximum: 4 × 4 × 3 = 48 keys</text>
<rect x="370" y="24" width="40" height="20" rx="3" fill="none" style="stroke:var(--info)"/><rect x="280" y="62" width="40" height="20" rx="3" fill="none" style="stroke:var(--info)"/><rect x="340" y="62" width="40" height="20" rx="3" fill="none" style="stroke:var(--info)"/><rect x="400" y="62" width="40" height="20" rx="3" fill="none" style="stroke:var(--info)"/><rect x="460" y="62" width="40" height="20" rx="3" fill="none" style="stroke:var(--info)"/>
<line x1="390" y1="44" x2="300" y2="62" stroke="currentColor"/><line x1="390" y1="44" x2="360" y2="62" stroke="currentColor"/><line x1="390" y1="44" x2="420" y2="62" stroke="currentColor"/><line x1="390" y1="44" x2="480" y2="62" stroke="currentColor"/>
<path d="M300,82 L279,100 M300,82 L293,100 M300,82 L307,100 M300,82 L321,100" fill="none" stroke="currentColor"/><rect x="273" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="287" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="301" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="315" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/>
<path d="M360,82 L339,100 M360,82 L353,100 M360,82 L367,100 M360,82 L381,100" fill="none" stroke="currentColor"/><rect x="333" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="347" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="361" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="375" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/>
<path d="M420,82 L399,100 M420,82 L413,100 M420,82 L427,100 M420,82 L441,100" fill="none" stroke="currentColor"/><rect x="393" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="407" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="421" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="435" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/>
<path d="M480,82 L459,100 M480,82 L473,100 M480,82 L487,100 M480,82 L501,100" fill="none" stroke="currentColor"/><rect x="453" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="467" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="481" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/><rect x="495" y="100" width="12" height="16" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.5"/>
<text x="390" y="136" text-anchor="middle" style="fill:var(--muted)">16 leaves, har ek me 3 keys</text>
</svg>
<figcaption>Same height 3 (p = 4, m = 3). Sabse khaali tree: root ke 2 children, har node ke 2, har leaf me 2 keys = 8. Sabse bhara tree: 16 full leaves × 3 = 48 keys.</figcaption>
</figure>

**Running example:** p = 51, m = 46, h = 3: max = $51^2 \cdot 46 = 119{,}646$; min = $2 \cdot 26 \cdot 23 = 1196$.

**N keys ke liye minimum levels:** leaves = ⌈N/m⌉, phir baar-baar ⌈÷p⌉ jab tak 1. 20,000 keys: ⌈20000/46⌉ = 435 leaves → ⌈435/51⌉ = 9 → 1. **3 levels**.

Dhyan do: B-tree ka formula ($p^h - 1$ keys, kyunki har node me keys hain) B+ tree pe mat lagao.

### 9. B+ tree vs B-tree vs hash

| | B+ tree | B-tree | Hash index |
|---|---|---|---|
| Data pointers | sirf leaves | har node | bucket me |
| Fanout | zyada | kam | — |
| Equality search | height jitne accesses | kabhi upar hi mil jaaye | expected ~constant |
| Range / sorted scan | badhiya (linked leaves) | mushkil | **nahi** |
| Key kitni baar | internal + leaf (repeat ho sakti) | ek baar | — |

**Kyun hash range nahi kar sakta?** Hash function pass-pass values ko random buckets me phenkta hai (50000 aur 50001 kahin bhi). "40,000 se 60,000" ke liye saare buckets dekhne padenge.

<figure class="fig">
<svg viewBox="0 0 450 120" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<defs><marker id="db-indexing-s9-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<text x="8" y="14">B+ tree leaves: 30–60 = 2 leaves, next se chalo</text>
<rect x="20" y="22" width="80" height="26" rx="3" fill="none" style="stroke:var(--good)"/><text x="60" y="40" text-anchor="middle">10, 20</text><rect x="130" y="22" width="80" height="26" rx="3" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.15"/><text x="170" y="40" text-anchor="middle">30, 40</text><rect x="240" y="22" width="80" height="26" rx="3" style="fill:var(--good);stroke:var(--good)" fill-opacity="0.15"/><text x="280" y="40" text-anchor="middle">50, 60</text><rect x="350" y="22" width="80" height="26" rx="3" fill="none" style="stroke:var(--good)"/><text x="390" y="40" text-anchor="middle">70, 80</text>
<line x1="100" y1="35" x2="128" y2="35" style="stroke:var(--mark)" marker-end="url(#db-indexing-s9-arrow)"/><line x1="210" y1="35" x2="238" y2="35" style="stroke:var(--mark)" marker-end="url(#db-indexing-s9-arrow)"/><line x1="320" y1="35" x2="348" y2="35" style="stroke:var(--mark)" marker-end="url(#db-indexing-s9-arrow)"/>
<text x="8" y="78">hash buckets: 30–60 ki keys har bucket me</text>
<rect x="20" y="86" width="80" height="26" rx="3" style="fill:var(--bad);stroke:var(--bad)" fill-opacity="0.15" stroke-dasharray="4 3"/><text x="60" y="104" text-anchor="middle">40, 70</text><rect x="130" y="86" width="80" height="26" rx="3" style="fill:var(--bad);stroke:var(--bad)" fill-opacity="0.15" stroke-dasharray="4 3"/><text x="170" y="104" text-anchor="middle">10, 60</text><rect x="240" y="86" width="80" height="26" rx="3" style="fill:var(--bad);stroke:var(--bad)" fill-opacity="0.15" stroke-dasharray="4 3"/><text x="280" y="104" text-anchor="middle">30, 80</text><rect x="350" y="86" width="80" height="26" rx="3" style="fill:var(--bad);stroke:var(--bad)" fill-opacity="0.15" stroke-dasharray="4 3"/><text x="390" y="104" text-anchor="middle">20, 50</text>
</svg>
<figcaption>B+ tree me range ki keys pass-pass ke linked leaves me milti hain (2 leaves). Hash me wahi keys 30, 40, 50, 60 chaar alag buckets me bikhri hain, isliye saare buckets padhne padte hain.</figcaption>
</figure>

Dhyan do: B+ tree me search hamesha leaf tak jaata hai; B-tree me key internal node pe hi mil sakti hai.

## Solved examples

**Example 1 (NAT, easy):** Ek file key pe sorted hai aur 6000 blocks leti hai, koi index nahi. Binary search ke worst case me kitne block accesses?

**Soch:** sorted + no index → $\lceil \log_2 b \rceil$.

**Solution:**
1. $2^{12} = 4096 < 6000 \le 8192 = 2^{13}$.
2. $\lceil \log_2 6000 \rceil$ = **13**.

**Galti kahan hoti hai:** $\log_2 6000 \approx 12.55$ ko 12 likh dena (floor). Ya records ki ginti pe log lena — search **blocks** pe hoti hai.

**Example 2 (NAT, medium):** B+ tree, block 2048 bytes, key 16 bytes, child (block) pointer 8 bytes. Internal node me maximum kitne child pointers?

**Soch:** "internal node, maximum child pointers" → $pP + (p-1)K \le B$.

**Solution:**
1. $8p + 16(p - 1) \le 2048$.
2. $24p - 16 \le 2048$ → $24p \le 2064$ → $p \le 86$.
3. **p = 86**. Check: $8 \cdot 86 + 16 \cdot 85 = 688 + 1360 = 2048$ — block exactly bhar gaya.

**Galti kahan hoti hai:** $8p + 16p \le 2048$ likhna (p pointers ke saath p keys le liye) → $p \le 85.33$ → 85. Ek kam aaya, kyunki asal me keys p − 1 hain.

**Example 3 (NAT, medium):** 40,000 records, 250 bytes each (unspanned), 4096-byte blocks, file key pe sorted. Multilevel sparse primary index, entry 20 bytes, top level ek block tak. Ek record dhoondhne me kitne block accesses?

**Soch:** bfr → data blocks → index bfr → levels → +1.

**Solution:**
1. bfr = ⌊4096/250⌋ = 16. Data blocks = ⌈40000/16⌉ = 2500.
2. Index bfr = ⌊4096/20⌋ = 204.
3. Level 1 entries = 2500 (sparse) → ⌈2500/204⌉ = 13 blocks.
4. Level 2: ⌈13/204⌉ = 1 block. Levels = 2.
5. Accesses = 2 + 1 = **3**.

**Galti kahan hoti hai:** 2 bolna (data block bhool gaye). Ya sparse index me 40,000 entries le lena (dense samajh ke) — tab bhi yahan 197 → 1 = 2 levels aata, par bade numbers me level badh jaata hai (Khud try 2 dekho).

**Example 4 (NAT, hard):** B+ tree: internal node max 6 children, leaf max 5 keys. Root ke alawa har node kam se kam half full (internal ≥ ⌈6/2⌉ = 3 children, leaf ≥ ⌈5/2⌉ = 3 keys); root ke ≥ 2 children. Exactly 4 levels wale tree me minimum kitni keys?

**Soch:** minimum → root 2, baaki ⌈p/2⌉, leaves ⌈m/2⌉.

**Solution:**
1. Level 1 (root): 2 children.
2. Level 2: 2 nodes × 3 = 6 children.
3. Level 3: 6 nodes × 3 = 18 leaves (level 4).
4. Leaves: 18 × 3 = **54** keys.
5. Formula: $2 \cdot 3^{4-2} \cdot 3 = 54$ ✓. (Max hota $6^3 \cdot 5 = 1080$.)

**Galti kahan hoti hai:** root ko bhi 3 children dena → $3^3 \cdot 3 = 81$. Root ki minimum shart sirf 2 hai.

**Example 5 (MSQ, medium):** Ek data file `emp_id` (key) pe physically sorted hai. Kaun se statements sahi hain?
(A) `emp_id` pe sparse primary index ban sakta hai.
(B) `salary` pe index sparse ho sakta hai, kyunki salary bhi numeric hai.
(C) `dept` pe ek clustering index aur `emp_id` pe primary index dono saath ban sakte hain.
(D) `name` aur `salary` dono pe alag-alag dense secondary indexes ban sakte hain.

**Soch:** physical order ek hi → sparse sirf ordering field pe; secondary jitne chaho.

**Solution:**
1. (A) file `emp_id` pe sorted → sparse primary ✓.
2. (B) file salary pe sorted nahi → secondary → dense hi hoga ✗.
3. (C) clustering index ke liye file `dept` pe sorted honi chahiye; file ek saath do orders me nahi ho sakti ✗.
4. (D) secondary indexes kitne bhi ✓.
5. Answer **(A), (D)**.

**Galti kahan hoti hai:** (C) tick karna — "clustering aur primary alag cheezein hain" sochna. Dono file ki physical ordering pe depend karte hain, aur ordering ek hi hai.

**Example 6 (MCQ, hard):** B+ tree: internal fanout 100, leaf me 99 keys. 10,00,000 (one million) keys index karne ke liye minimum kitne levels (leaf level samet)?
(A) 2 (B) 3 (C) 4 (D) 5

**Soch:** minimum levels → sab nodes full → leaves = ⌈N/m⌉, phir ⌈÷p⌉.

**Solution:**
1. Leaves = ⌈1000000/99⌉ = ⌈10101.01⌉ = 10102.
2. Upar: ⌈10102/100⌉ = 102.
3. Upar: ⌈102/100⌉ = 2.
4. Upar: ⌈2/100⌉ = 1 (root).
5. Levels = 4 (10102, 102, 2, 1). Answer **(C)**.

**Galti kahan hoti hai:** $\log_{100} 10^6 = 3$ seedha likh dena → (B). Leaf me 100 nahi 99 keys hain, aur har step pe ceiling se 102 → 2 bachta hai, jiske liye ek aur root chahiye.

## Confusions clear karo

**Q:** Order p ka matlab pointers hai ya keys?
**A:** Is lesson (aur GATE ke zyada sawalon) me p = maximum child pointers, keys = p − 1. Agar sawal "order" ko alag define kare (jaise max keys), to wahi definition follow karo — sawal dhyan se padho.

**Q:** Leaf me record pointer aur block pointer ka size alag kyun?
**A:** Record pointer ko block + us block me position batani padti hai, isliye aksar bada hota hai. Sawal jo sizes de, wahi lagao.

**Q:** Primary index aur primary key same cheez hai?
**A:** Nahi. Primary index = file ki **ordering key field** pe sparse index. Table ki primary key kisi aur column pe ho sakti hai; agar file us pe sorted nahi, to us pe index secondary hoga.

**Q:** Multilevel index me pehla level dense ho sakta hai?
**A:** Haan (secondary index me pehla level dense hota hai). Upar ke saare levels sparse hote hain kyunki neeche wala index sorted hai.

**Q:** Spanned records me kya badalta hai?
**A:** Record do blocks me toot sakta hai, to bfr = B/R (fraction allowed) aur blocks = ⌈r·R/B⌉. Jab tak sawal "spanned" na bole, unspanned (floor) maan lo.

**Q:** Hash index kab B+ tree se behtar?
**A:** Sirf equality queries (`salary = 50000`) ke liye — expected ~1–2 accesses. Range, ORDER BY, prefix search me B+ tree.

## Khud try karo

**1.** B-tree (B+ nahi), block 2048 bytes, child pointer 10 bytes, key 14 bytes, data pointer 12 bytes. Maximum order p?

<details><summary>Answer dekho</summary>

$10p + (14 + 12)(p - 1) \le 2048$ → $36p \le 2074$ → $p \le 57.6$ → **p = 57**.

</details>

**2.** 1,00,000 records, 100 bytes each, block 2048 bytes, index entry 16 bytes. (a) sorted key pe multilevel sparse primary index, (b) non-ordering key pe multilevel dense secondary index — dono me accesses?

<details><summary>Answer dekho</summary>

bfr = ⌊2048/100⌋ = 20 → 5000 data blocks. Index bfr = ⌊2048/16⌋ = 128.
(a) 5000 → ⌈5000/128⌉ = 40 → 1. 2 levels → **3** accesses.
(b) 100000 → ⌈100000/128⌉ = 782 → ⌈782/128⌉ = 7 → 1. 3 levels → **4** accesses.

</details>

**3.** B+ tree leaf: block 2048 bytes, key 14 bytes, record pointer 12 bytes, next pointer 10 bytes. Max keys per leaf?

<details><summary>Answer dekho</summary>

$26n + 10 \le 2048$ → $n \le 78.38$ → **78**.

</details>

**4.** B+ tree, internal max 4 children, leaf max 3 keys, 3 levels. Max aur min keys?

<details><summary>Answer dekho</summary>

Max = $4^2 \cdot 3$ = **48**. Min = $2 \cdot \lceil 4/2 \rceil \cdot \lceil 3/2 \rceil = 2 \cdot 2 \cdot 2$ = **8**.

</details>

## Ek page me

- bfr = ⌊B/R⌋ (unspanned); data blocks = ⌈r/bfr⌉.
- Sorted file, no index: binary search = ⌈log₂ b⌉ block accesses.
- Primary index: ordering key pe, sparse, entries = data blocks.
- Clustering index: ordering non-key field pe, entries = distinct values.
- Secondary index: non-ordering field pe, dense, entries = records. Ek file: ≤ 1 primary/clustering, secondary kitne bhi.
- Multilevel: ⌈entries/ibfr⌉ baar-baar jab tak 1; accesses = levels + 1.
- B+ internal: $pP + (p-1)K \le B$. Leaf: $n(K + P_r) + P_{next} \le B$. B-tree: $pP + (p-1)(K + P_r) \le B$.
- Max keys (h levels) = $p^{h-1} m$; min = $2\lceil p/2\rceil^{h-2}\lceil m/2\rceil$ (root ≥ 2).
- Min levels for N: leaves ⌈N/m⌉, phir ⌈÷p⌉ tak 1.
- B+ tree: data sirf linked leaves me → zyada fanout, range queries badhiya. Hash: sirf equality.
- Capacity me floor, blocks/levels/log me ceiling.

Revision ke liye **Short note** tab dekho.
