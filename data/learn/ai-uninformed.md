# Uninformed search: BFS, DFS, UCS, IDS

> **Time:** ~35 min · **Pehle aana chahiye:** graph aur tree (node, edge, path), queue aur stack ka idea, $b^d$ jaisi powers · **Day:** 57

## Ye topic kyun?

AI me bahut saari problems "start se goal tak raasta dhoondho" ban jaati hain — maze, route planning, puzzle. Uninformed search wo tarike hain jinke paas goal ke baare me koi hint (heuristic) nahi; bas graph ka structure aur edge costs. GATE DA yahan se trace-based sawaal poochta hai: BFS/DFS ka expansion order (MCQ), UCS ka path cost ya order (NAT/MCQ), goal test generation par ya expansion par (NAT), IDS ke node counts (NAT), aur completeness/optimality/complexity table (MSQ). Sab rule-following hai — rules ek baar pakke, marks pakke.

## Picture se samjho

Ye graph poore lesson me use hoga. Edges undirected hain aur numbers edge costs hain. Start $S$, goal $G$.

<figure class="fig">
<svg viewBox="0 0 480 230" xmlns="http://www.w3.org/2000/svg">
<line x1="50" y1="130" x2="150" y2="60" stroke="currentColor"/>
<line x1="50" y1="130" x2="150" y2="200" stroke="currentColor"/>
<line x1="150" y1="60" x2="270" y2="40" stroke="currentColor"/>
<line x1="150" y1="60" x2="270" y2="130" stroke="currentColor"/>
<line x1="150" y1="200" x2="270" y2="130" stroke="currentColor"/>
<line x1="150" y1="200" x2="420" y2="170" stroke="currentColor"/>
<line x1="270" y1="40" x2="390" y2="50" stroke="currentColor"/>
<line x1="270" y1="130" x2="420" y2="170" stroke="currentColor"/>
<line x1="390" y1="50" x2="420" y2="170" stroke="currentColor"/>
<circle cx="50" cy="130" r="16" style="fill:var(--info)"/><text x="45" y="135" style="fill:currentColor" font-size="14">S</text>
<circle cx="150" cy="60" r="16" style="fill:var(--muted)"/><text x="145" y="65" style="fill:currentColor" font-size="14">A</text>
<circle cx="150" cy="200" r="16" style="fill:var(--muted)"/><text x="145" y="205" style="fill:currentColor" font-size="14">B</text>
<circle cx="270" cy="40" r="16" style="fill:var(--muted)"/><text x="265" y="45" style="fill:currentColor" font-size="14">C</text>
<circle cx="270" cy="130" r="16" style="fill:var(--muted)"/><text x="265" y="135" style="fill:currentColor" font-size="14">D</text>
<circle cx="390" cy="50" r="16" style="fill:var(--muted)"/><text x="385" y="55" style="fill:currentColor" font-size="14">E</text>
<circle cx="420" cy="170" r="16" style="fill:var(--good)"/><text x="414" y="175" style="fill:currentColor" font-size="14">G</text>
<text x="86" y="86" style="fill:var(--mark)" font-size="13">1</text>
<text x="86" y="184" style="fill:var(--mark)" font-size="13">4</text>
<text x="205" y="40" style="fill:var(--mark)" font-size="13">2</text>
<text x="214" y="88" style="fill:var(--mark)" font-size="13">5</text>
<text x="204" y="150" style="fill:var(--mark)" font-size="13">1</text>
<text x="282" y="200" style="fill:var(--mark)" font-size="13">9</text>
<text x="326" y="36" style="fill:var(--mark)" font-size="13">3</text>
<text x="336" y="142" style="fill:var(--mark)" font-size="13">4</text>
<text x="412" y="104" style="fill:var(--mark)" font-size="13">4</text>
</svg>
<figcaption>Example graph: S–A 1, S–B 4, A–C 2, A–D 5, B–D 1, B–G 9, C–E 3, D–G 4, E–G 4.</figcaption>
</figure>

Dhyan do: teen alag "best" raaste hain. Sabse kam edges: S–B–G (2 edges, cost 13). Sabse kam cost: S–B–D–G (cost 9). Aur DFS jo pehle "andar tak" ghus jaata hai: S–A–C–E–G (cost 10). Har algorithm ka apna "best" hai — yahi is topic ki jaan hai.

Ab ek tree par BFS aur DFS ka farak, numbers = kis order me expand hua:

<figure class="fig">
<svg viewBox="0 0 440 230" xmlns="http://www.w3.org/2000/svg">
<line x1="220" y1="40" x2="120" y2="100" stroke="currentColor"/><line x1="220" y1="40" x2="320" y2="100" stroke="currentColor"/>
<line x1="120" y1="100" x2="70" y2="170" stroke="currentColor"/><line x1="120" y1="100" x2="170" y2="170" stroke="currentColor"/>
<line x1="320" y1="100" x2="270" y2="170" stroke="currentColor"/><line x1="320" y1="100" x2="370" y2="170" stroke="currentColor"/>
<circle cx="220" cy="40" r="15" style="fill:var(--muted)"/><text x="215" y="45" style="fill:currentColor" font-size="13">A</text>
<circle cx="120" cy="100" r="15" style="fill:var(--muted)"/><text x="115" y="105" style="fill:currentColor" font-size="13">B</text>
<circle cx="320" cy="100" r="15" style="fill:var(--muted)"/><text x="315" y="105" style="fill:currentColor" font-size="13">C</text>
<circle cx="70" cy="170" r="15" style="fill:var(--muted)"/><text x="65" y="175" style="fill:currentColor" font-size="13">D</text>
<circle cx="170" cy="170" r="15" style="fill:var(--muted)"/><text x="165" y="175" style="fill:currentColor" font-size="13">E</text>
<circle cx="270" cy="170" r="15" style="fill:var(--muted)"/><text x="265" y="175" style="fill:currentColor" font-size="13">F</text>
<circle cx="370" cy="170" r="15" style="fill:var(--good)"/><text x="365" y="175" style="fill:currentColor" font-size="13">G</text>
<text x="240" y="36" style="fill:var(--info)" font-size="12">1</text><text x="240" y="52" style="fill:var(--bad)" font-size="12">1</text>
<text x="88" y="96" style="fill:var(--info)" font-size="12">2</text><text x="88" y="112" style="fill:var(--bad)" font-size="12">2</text>
<text x="340" y="96" style="fill:var(--info)" font-size="12">3</text><text x="340" y="112" style="fill:var(--bad)" font-size="12">5</text>
<text x="38" y="196" style="fill:var(--info)" font-size="12">4</text><text x="50" y="196" style="fill:var(--bad)" font-size="12">3</text>
<text x="138" y="196" style="fill:var(--info)" font-size="12">5</text><text x="150" y="196" style="fill:var(--bad)" font-size="12">4</text>
<text x="238" y="196" style="fill:var(--info)" font-size="12">6</text><text x="250" y="196" style="fill:var(--bad)" font-size="12">6</text>
<text x="338" y="196" style="fill:var(--info)" font-size="12">7</text><text x="350" y="196" style="fill:var(--bad)" font-size="12">7</text>
<text x="20" y="222" style="fill:var(--info)" font-size="12">blue = BFS order (level by level)</text>
<text x="240" y="222" style="fill:var(--bad)" font-size="12">red = DFS order (pehle gehraai)</text>
</svg>
<figcaption>Same tree, do orders. BFS: A B C D E F G. DFS: A B D E C F G.</figcaption>
</figure>

Dhyan do: BFS pehle poora level khatam karta hai (B, C dono) phir neeche jaata hai. DFS B ke poore subtree (D, E) ko khatam karke hi C par aata hai. IDS in dono ka mix hai: limit 0 → A; limit 1 → A, B, C; limit 2 → A, B, D, E, C, F, G. Total 11 visits, aur root A teen baar.

## Concept step-by-step

### 1. Basic shabd: frontier, expand, generate, graph search

- **Generate** = kisi node ka successor (padosi/child) banaana.
- **Expand** = frontier se ek node nikaalo aur uske saare successors generate karo.
- **Frontier** = generate ho chuke par abhi expand na hue nodes ki list. Kaunsa node pehle niklega, yahi algorithm decide karta hai.
- **Tree search** vs **graph search:** graph search ek "reached/explored" set rakhta hai; jo node pehle se frontier me hai ya expand ho chuka hai, use dobara add nahi karte. Tree search ye nahi karta, to cycles me ghoom sakta hai.

<figure class="fig">
<svg viewBox="0 0 500 150" xmlns="http://www.w3.org/2000/svg">
<line x1="39" y1="75.7" x2="81" y2="46.3" stroke="currentColor"/><line x1="39" y1="88.3" x2="81" y2="117.7" stroke="currentColor"/><line x1="100.9" y1="38.2" x2="151.1" y2="29.8" stroke="currentColor"/><line x1="99.5" y1="45.5" x2="152.5" y2="76.5" stroke="currentColor"/><line x1="99.5" y1="118.5" x2="152.5" y2="87.5" stroke="currentColor"/><line x1="100.9" y1="122.8" x2="241.1" y2="107.2" stroke="currentColor"/><line x1="173" y1="28.9" x2="223" y2="33.1" stroke="currentColor"/><line x1="172.6" y1="84.8" x2="241.4" y2="103.2" stroke="currentColor"/><line x1="236.7" y1="44.7" x2="249.3" y2="95.3" stroke="currentColor"/>
<circle cx="30" cy="82" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="30" y="86" text-anchor="middle" style="fill:currentColor" font-size="12">S</text><circle cx="90" cy="40" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="90" y="44" text-anchor="middle" style="fill:currentColor" font-size="12">A</text><circle cx="90" cy="124" r="11" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)" stroke-width="1.5"/><text x="90" y="128" text-anchor="middle" style="fill:currentColor" font-size="12">B</text><circle cx="162" cy="28" r="11" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)" stroke-width="1.5"/><text x="162" y="32" text-anchor="middle" style="fill:currentColor" font-size="12">C</text><circle cx="162" cy="82" r="11" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)" stroke-width="1.5"/><text x="162" y="86" text-anchor="middle" style="fill:currentColor" font-size="12">D</text><circle cx="234" cy="34" r="11" style="fill:none;stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="234" y="38" text-anchor="middle" style="fill:var(--muted)" font-size="12">E</text><circle cx="252" cy="106" r="11" style="fill:none;stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="252" y="110" text-anchor="middle" style="fill:var(--muted)" font-size="12">G</text>
<circle cx="296" cy="34" r="9" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="312" y="38" style="fill:currentColor" font-size="12">expand ho chuke: S, A</text>
<circle cx="296" cy="68" r="9" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)" stroke-width="1.5"/><text x="312" y="72" style="fill:currentColor" font-size="12">frontier: B, C, D</text>
<circle cx="296" cy="102" r="9" style="fill:none;stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="312" y="106" style="fill:currentColor" font-size="12">abhi bane hi nahi: E, G</text>
<text x="287" y="136" style="fill:currentColor" font-size="11">agla kaun? → algorithm</text>
</svg>
<figcaption>S aur A expand ho chuke (neele); unke banaye hue (generate) par abhi expand na hue nodes B, C, D = frontier (orange). Algorithms me farak bas itna hai ki frontier se agla node kaun sa niklega.</figcaption>
</figure>

Har question me do cheezein likhi hoti hain: **tie rule** (aksar alphabetical / left-to-right) aur **goal test kab** (generation par ya expansion par). Inhe literally follow karo.

Trace template: har step ek line — `expand X → frontier [..]`.

Dhyan do: "expansion order" aur "returned path" alag cheezein hain. Path sirf goal se parent pointers peeche follow karke milta hai.

### 2. BFS (breadth-first search)

Frontier = **FIFO queue** (jo pehle aaya, pehle niklega). Level by level chalta hai.

Upar wale graph par BFS (graph search, alphabetical, goal test on expansion):
1. expand S → frontier [A, B]
2. expand A → [B, C, D]
3. expand B → [C, D, G] (D pehle se queue me, skip)
4. expand C → [D, G, E]
5. expand D → [G, E] (G pehle se queue me)
6. pop G → goal. Expansion order: **S, A, B, C, D, G**. Path (parents): G ← B ← S = S–B–G, cost 13.

<figure class="fig">
<svg viewBox="0 0 500 160" xmlns="http://www.w3.org/2000/svg">
<line x1="39" y1="75.7" x2="81" y2="46.3" stroke="currentColor"/><line x1="39" y1="88.3" x2="81" y2="117.7" style="stroke:var(--good)" stroke-width="3.5"/><line x1="100.9" y1="38.2" x2="151.1" y2="29.8" stroke="currentColor"/><line x1="99.5" y1="45.5" x2="152.5" y2="76.5" stroke="currentColor"/><line x1="99.5" y1="118.5" x2="152.5" y2="87.5" stroke="currentColor"/><line x1="100.9" y1="122.8" x2="241.1" y2="107.2" style="stroke:var(--good)" stroke-width="3.5"/><line x1="173" y1="28.9" x2="223" y2="33.1" stroke="currentColor"/><line x1="172.6" y1="84.8" x2="241.4" y2="103.2" stroke="currentColor"/><line x1="236.7" y1="44.7" x2="249.3" y2="95.3" stroke="currentColor"/>
<circle cx="30" cy="82" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="30" y="86" text-anchor="middle" style="fill:currentColor" font-size="12">S</text><circle cx="90" cy="40" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="90" y="44" text-anchor="middle" style="fill:currentColor" font-size="12">A</text><circle cx="90" cy="124" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="90" y="128" text-anchor="middle" style="fill:currentColor" font-size="12">B</text><circle cx="162" cy="28" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="162" y="32" text-anchor="middle" style="fill:currentColor" font-size="12">C</text><circle cx="162" cy="82" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="162" y="86" text-anchor="middle" style="fill:currentColor" font-size="12">D</text><circle cx="234" cy="34" r="11" style="fill:none;stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="234" y="38" text-anchor="middle" style="fill:var(--muted)" font-size="12">E</text><circle cx="252" cy="106" r="11" style="fill:var(--good);fill-opacity:0.35;stroke:var(--good)" stroke-width="2.5"/><text x="252" y="110" text-anchor="middle" style="fill:currentColor" font-size="12">G</text>
<text x="30" y="108" text-anchor="middle" style="fill:var(--mark)" font-size="12" font-weight="bold">1</text><text x="90" y="24" text-anchor="middle" style="fill:var(--mark)" font-size="12" font-weight="bold">2</text><text x="90" y="150" text-anchor="middle" style="fill:var(--mark)" font-size="12" font-weight="bold">3</text><text x="162" y="12" text-anchor="middle" style="fill:var(--mark)" font-size="12" font-weight="bold">4</text><text x="177" y="73" style="fill:var(--mark)" font-size="12" font-weight="bold">5</text><text x="252" y="132" text-anchor="middle" style="fill:var(--mark)" font-size="12" font-weight="bold">6</text>
<text x="296" y="22" style="fill:currentColor" font-size="12" font-weight="bold">expand → queue (FIFO)</text>
<text x="296" y="44" style="fill:currentColor" font-size="12">1. S → [A, B]</text><text x="296" y="64" style="fill:currentColor" font-size="12">2. A → [B, C, D]</text><text x="296" y="84" style="fill:currentColor" font-size="12">3. B → [C, D, G]</text><text x="296" y="104" style="fill:currentColor" font-size="12">4. C → [D, G, E]</text><text x="296" y="124" style="fill:currentColor" font-size="12">5. D → [G, E]</text><text x="296" y="144" style="fill:var(--good)" font-size="12">6. G nikla = goal</text>
</svg>
<figcaption>Orange numbers = expansion order S, A, B, C, D, G: queue me jo pehle aaya wahi pehle nikla (level by level). Mila path S–B–G (moti line) sabse kam edges wala hai, par sabse sasta nahi (cost 13).</figcaption>
</figure>

BFS hamesha **sabse kam edges** wala path deta hai. Ye sabse sasta tabhi hai jab har edge ka cost barabar ho — yahan nahi hai (13 vs best 9).

Dhyan do: BFS order me DFS jaisa "S, A, C, …" likhna sabse common trap hai.

### 3. Goal test: generation par ya expansion par?

- **On generation:** jaise hi goal generate hua (uske parent ko expand karte waqt), ruk jao. Goal kabhi expand nahi hota.
- **On expansion:** goal frontier me intezaar karta hai; jab wo pop hota hai tab ruko.

Upar ke graph par BFS, test on generation: S expand → A, B. A expand → C, D. B expand → D skip, **G generate → stop**. Expanded nodes: S, A, B = **3** (test on expansion me 5 + goal pop).

<figure class="fig">
<svg viewBox="0 0 500 150" xmlns="http://www.w3.org/2000/svg">
<line x1="37.2" y1="73.3" x2="70.8" y2="49.7" stroke="currentColor"/><line x1="37.2" y1="84.7" x2="70.8" y2="108.3" stroke="currentColor"/><line x1="88.9" y1="42.4" x2="129.1" y2="35.6" stroke="currentColor"/><line x1="87.6" y1="49" x2="130.4" y2="74" stroke="currentColor"/><line x1="87.6" y1="109" x2="130.4" y2="84" stroke="currentColor"/><line x1="88.9" y1="112.9" x2="204.1" y2="100.1" stroke="currentColor"/><line x1="149" y1="34.8" x2="189" y2="38.2" stroke="currentColor"/><line x1="148.7" y1="81.6" x2="204.3" y2="96.4" stroke="currentColor"/><line x1="201.4" y1="48.7" x2="211.6" y2="89.3" stroke="currentColor"/>
<circle cx="29" cy="79" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="29" y="83" text-anchor="middle" style="fill:currentColor" font-size="12">S</text><circle cx="79" cy="44" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="79" y="48" text-anchor="middle" style="fill:currentColor" font-size="12">A</text><circle cx="79" cy="114" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="79" y="118" text-anchor="middle" style="fill:currentColor" font-size="12">B</text><circle cx="139" cy="34" r="10" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)" stroke-width="1.5"/><text x="139" y="38" text-anchor="middle" style="fill:currentColor" font-size="12">C</text><circle cx="139" cy="79" r="10" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)" stroke-width="1.5"/><text x="139" y="83" text-anchor="middle" style="fill:currentColor" font-size="12">D</text><circle cx="199" cy="39" r="10" style="fill:none;stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="199" y="43" text-anchor="middle" style="fill:var(--muted)" font-size="12">E</text><circle cx="214" cy="99" r="10" style="fill:var(--good);fill-opacity:0.35;stroke:var(--good)" stroke-width="2.5"/><text x="214" y="103" text-anchor="middle" style="fill:currentColor" font-size="12">G</text>
<line x1="287.2" y1="73.3" x2="320.8" y2="49.7" stroke="currentColor"/><line x1="287.2" y1="84.7" x2="320.8" y2="108.3" stroke="currentColor"/><line x1="338.9" y1="42.4" x2="379.1" y2="35.6" stroke="currentColor"/><line x1="337.6" y1="49" x2="380.4" y2="74" stroke="currentColor"/><line x1="337.6" y1="109" x2="380.4" y2="84" stroke="currentColor"/><line x1="338.9" y1="112.9" x2="454.1" y2="100.1" stroke="currentColor"/><line x1="399" y1="34.8" x2="439" y2="38.2" stroke="currentColor"/><line x1="398.7" y1="81.6" x2="454.3" y2="96.4" stroke="currentColor"/><line x1="451.4" y1="48.7" x2="461.6" y2="89.3" stroke="currentColor"/>
<circle cx="279" cy="79" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="279" y="83" text-anchor="middle" style="fill:currentColor" font-size="12">S</text><circle cx="329" cy="44" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="329" y="48" text-anchor="middle" style="fill:currentColor" font-size="12">A</text><circle cx="329" cy="114" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="329" y="118" text-anchor="middle" style="fill:currentColor" font-size="12">B</text><circle cx="389" cy="34" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="389" y="38" text-anchor="middle" style="fill:currentColor" font-size="12">C</text><circle cx="389" cy="79" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="389" y="83" text-anchor="middle" style="fill:currentColor" font-size="12">D</text><circle cx="449" cy="39" r="10" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)" stroke-width="1.5"/><text x="449" y="43" text-anchor="middle" style="fill:currentColor" font-size="12">E</text><circle cx="464" cy="99" r="10" style="fill:var(--good);fill-opacity:0.35;stroke:var(--good)" stroke-width="2.5"/><text x="464" y="103" text-anchor="middle" style="fill:currentColor" font-size="12">G</text>
<line x1="249" y1="8" x2="249" y2="144" style="stroke:var(--muted)" stroke-dasharray="3 4"/>
<text x="124" y="16" text-anchor="middle" style="fill:currentColor" font-size="12" font-weight="bold">generation par test: 3 expand</text><text x="374" y="16" text-anchor="middle" style="fill:currentColor" font-size="12" font-weight="bold">expansion par test: 5 + G pop</text>
<text x="124" y="142" text-anchor="middle" style="fill:currentColor" font-size="11">B expand hote hi G bana → stop</text><text x="374" y="142" text-anchor="middle" style="fill:currentColor" font-size="11">C, D bhi expand, phir G pop</text>
</svg>
<figcaption>Left: G ke bante hi (B ko expand karte waqt) ruk gaye, sirf S, A, B expand hue (neele). Right: G queue me apni baari ka intezaar karta hai, to C aur D bhi expand hote hain.</figcaption>
</figure>

BFS ke liye early test safe hai (pehla generate hua goal already shallowest). Lekin late test me poora agla level generate hota hai: worst case $O(b^{d+1})$ instead of $O(b^d)$.

Tiny example: $b = 3$, goal depth $d = 2$ par last node. Early test: generated (root sahit) $1 + 3 + 9 = 13$. Late test: goal se pehle ke 8 depth-2 nodes bhi expand honge, $8 \times 3 = 24$ aur → $13 + 24 = 37$.

Dhyan do: UCS ke liye test **hamesha expansion (pop) par** — warna optimality toot jaati hai (step 5).

### 4. DFS (depth-first search)

Frontier = **LIFO stack** (ya recursion). Newest node ka pehla successor, jitna gehra ja sake.

Upar ke graph par recursive DFS (alphabetical, visited skip, stop when G visited):
S → A (A < B) → C (A ke unvisited: C, D; C pehla) → E (C ke: A visited, E) → G (E ke: C visited, G). Visit order: **S, A, C, E, G**. Path S–A–C–E–G, cost $1 + 2 + 3 + 4 = 10$.

<figure class="fig">
<svg viewBox="0 0 500 160" xmlns="http://www.w3.org/2000/svg">
<line x1="39" y1="75.7" x2="81" y2="46.3" style="stroke:var(--good)" stroke-width="3.5"/><line x1="39" y1="88.3" x2="81" y2="117.7" stroke="currentColor"/><line x1="100.9" y1="38.2" x2="151.1" y2="29.8" style="stroke:var(--good)" stroke-width="3.5"/><line x1="99.5" y1="45.5" x2="152.5" y2="76.5" stroke="currentColor"/><line x1="99.5" y1="118.5" x2="152.5" y2="87.5" stroke="currentColor"/><line x1="100.9" y1="122.8" x2="241.1" y2="107.2" stroke="currentColor"/><line x1="173" y1="28.9" x2="223" y2="33.1" style="stroke:var(--good)" stroke-width="3.5"/><line x1="172.6" y1="84.8" x2="241.4" y2="103.2" stroke="currentColor"/><line x1="236.7" y1="44.7" x2="249.3" y2="95.3" style="stroke:var(--good)" stroke-width="3.5"/>
<circle cx="30" cy="82" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="30" y="86" text-anchor="middle" style="fill:currentColor" font-size="12">S</text><circle cx="90" cy="40" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="90" y="44" text-anchor="middle" style="fill:currentColor" font-size="12">A</text><circle cx="90" cy="124" r="11" style="fill:none;stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="90" y="128" text-anchor="middle" style="fill:var(--muted)" font-size="12">B</text><circle cx="162" cy="28" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="162" y="32" text-anchor="middle" style="fill:currentColor" font-size="12">C</text><circle cx="162" cy="82" r="11" style="fill:none;stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="162" y="86" text-anchor="middle" style="fill:var(--muted)" font-size="12">D</text><circle cx="234" cy="34" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="234" y="38" text-anchor="middle" style="fill:currentColor" font-size="12">E</text><circle cx="252" cy="106" r="11" style="fill:var(--good);fill-opacity:0.35;stroke:var(--good)" stroke-width="2.5"/><text x="252" y="110" text-anchor="middle" style="fill:currentColor" font-size="12">G</text>
<text x="30" y="108" text-anchor="middle" style="fill:var(--mark)" font-size="12" font-weight="bold">1</text><text x="90" y="24" text-anchor="middle" style="fill:var(--mark)" font-size="12" font-weight="bold">2</text><text x="162" y="12" text-anchor="middle" style="fill:var(--mark)" font-size="12" font-weight="bold">3</text><text x="234" y="18" text-anchor="middle" style="fill:var(--mark)" font-size="12" font-weight="bold">4</text><text x="252" y="132" text-anchor="middle" style="fill:var(--mark)" font-size="12" font-weight="bold">5</text>
<text x="296" y="22" style="fill:currentColor" font-size="12" font-weight="bold">stack (LIFO): naya upar</text>
<rect x="304" y="126" width="50" height="20" style="fill:var(--info);fill-opacity:0.25;stroke:var(--info)"/><text x="329" y="141" text-anchor="middle" style="fill:currentColor" font-size="12">S</text><rect x="304" y="106" width="50" height="20" style="fill:var(--info);fill-opacity:0.25;stroke:var(--info)"/><text x="329" y="121" text-anchor="middle" style="fill:currentColor" font-size="12">A</text><rect x="304" y="86" width="50" height="20" style="fill:var(--info);fill-opacity:0.25;stroke:var(--info)"/><text x="329" y="101" text-anchor="middle" style="fill:currentColor" font-size="12">C</text><rect x="304" y="66" width="50" height="20" style="fill:var(--info);fill-opacity:0.25;stroke:var(--info)"/><text x="329" y="81" text-anchor="middle" style="fill:currentColor" font-size="12">E</text><rect x="304" y="46" width="50" height="20" style="fill:var(--good);fill-opacity:0.25;stroke:var(--good)"/><text x="329" y="61" text-anchor="middle" style="fill:currentColor" font-size="12">G</text>
<text x="362" y="61" style="fill:var(--good)" font-size="12">← yahin se niklo</text><text x="362" y="141" style="fill:currentColor" font-size="11">← sabse purana</text>
<text x="360" y="100" style="fill:currentColor" font-size="11">cost 1+2+3+4 = 10</text>
</svg>
<figcaption>Orange numbers = visit order S, A, C, E, G: DFS har baar sabse naye node (stack ka top) se aur gehra jaata hai. Mila path S–A–C–E–G ka cost 10 hai, sabse sasta (9) nahi.</figcaption>
</figure>

Properties:
- **Optimal nahi** — pehla mila goal le leta hai, chahe gehra ya mehenga ho.
- **Tree-search DFS** cycle me ya infinite path par hamesha chal sakta hai → complete nahi.
- **Graph-search DFS** finite graph par ruk jaata hai (har node ek baar).
- Time $O(b^m)$ ($m$ = max depth), space sirf $O(bm)$: current path ke har node ke $b$ children.

Tiny example (memory): $b = 4$, $m = 3$: root + har level ke 4 children $= 1 + 4\times3 = 13$ nodes max.

Dhyan do: stack use karte waqt children ko ulte order me push karo, taaki alphabetical pehla upar rahe. Ulta push karoge to order reverse ho jaayega (tie-order trap).

### 5. UCS (uniform-cost search)

Frontier = **priority queue on path cost $g(n)$** (start se total cost, last edge nahi). Sabse kam $g$ wala pehle.

Do zaroori rules:
1. Agar frontier me pada node kisi **sasti** path se dobara mile, uska $g$ (aur parent) update karo.
2. Goal test **pop par**.

Trace (alphabetical ties):
1. pop S(0) → A:1, B:4
2. pop A(1) → C:3, D:6
3. pop C(3) → E:6. Frontier: B4, D6, E6
4. pop B(4) → D: $\min(6, 4+1) = 5$ **update**; G:13
5. pop D(5) → G: $\min(13, 5+4) = 9$ **update**
6. pop E(6) → G via E $= 10 > 9$, no change
7. pop G(9) → goal.

Order: **S, A, C, B, D, E, G**. Path S–B–D–G, cost **9** = sabse sasta.

<figure class="fig">
<svg viewBox="0 0 500 170" xmlns="http://www.w3.org/2000/svg">
<line x1="39" y1="77.7" x2="81" y2="48.3" stroke="currentColor"/><line x1="39" y1="90.3" x2="81" y2="119.7" style="stroke:var(--good)" stroke-width="3.5"/><line x1="100.9" y1="40.2" x2="151.1" y2="31.8" stroke="currentColor"/><line x1="99.5" y1="47.5" x2="152.5" y2="78.5" stroke="currentColor"/><line x1="99.5" y1="120.5" x2="152.5" y2="89.5" style="stroke:var(--good)" stroke-width="3.5"/><line x1="100.9" y1="124.8" x2="241.1" y2="109.2" stroke="currentColor"/><line x1="173" y1="30.9" x2="223" y2="35.1" stroke="currentColor"/><line x1="172.6" y1="86.8" x2="241.4" y2="105.2" style="stroke:var(--good)" stroke-width="3.5"/><line x1="236.7" y1="46.7" x2="249.3" y2="97.3" stroke="currentColor"/>
<text x="54.3" y="58.8" text-anchor="middle" style="fill:currentColor" font-size="11">1</text><text x="54.3" y="117.2" text-anchor="middle" style="fill:currentColor" font-size="11">4</text><text x="124.4" y="30.1" text-anchor="middle" style="fill:currentColor" font-size="11">2</text><text x="131" y="58.4" text-anchor="middle" style="fill:currentColor" font-size="11">5</text><text x="121" y="100.4" text-anchor="middle" style="fill:currentColor" font-size="11">1</text><text x="172.1" y="130.9" text-anchor="middle" style="fill:currentColor" font-size="11">9</text><text x="198.8" y="27" text-anchor="middle" style="fill:currentColor" font-size="11">3</text><text x="209.6" y="90.3" text-anchor="middle" style="fill:currentColor" font-size="11">4</text><text x="233.3" y="78.4" text-anchor="middle" style="fill:currentColor" font-size="11">4</text>
<circle cx="30" cy="84" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="30" y="88" text-anchor="middle" style="fill:currentColor" font-size="12">S</text><circle cx="90" cy="42" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="90" y="46" text-anchor="middle" style="fill:currentColor" font-size="12">A</text><circle cx="90" cy="126" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="90" y="130" text-anchor="middle" style="fill:currentColor" font-size="12">B</text><circle cx="162" cy="30" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="162" y="34" text-anchor="middle" style="fill:currentColor" font-size="12">C</text><circle cx="162" cy="84" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="162" y="88" text-anchor="middle" style="fill:currentColor" font-size="12">D</text><circle cx="234" cy="36" r="11" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="234" y="40" text-anchor="middle" style="fill:currentColor" font-size="12">E</text><circle cx="252" cy="108" r="11" style="fill:var(--good);fill-opacity:0.35;stroke:var(--good)" stroke-width="2.5"/><text x="252" y="112" text-anchor="middle" style="fill:currentColor" font-size="12">G</text>
<text x="30" y="110" text-anchor="middle" style="fill:var(--mark)" font-size="11" font-weight="bold">g=0</text><text x="90" y="26" text-anchor="middle" style="fill:var(--mark)" font-size="11" font-weight="bold">g=1</text><text x="162" y="14" text-anchor="middle" style="fill:var(--mark)" font-size="11" font-weight="bold">g=3</text><text x="90" y="152" text-anchor="middle" style="fill:var(--mark)" font-size="11" font-weight="bold">g=4</text><text x="177" y="75" style="fill:var(--mark)" font-size="11" font-weight="bold">g=5</text><text x="234" y="20" text-anchor="middle" style="fill:var(--mark)" font-size="11" font-weight="bold">g=6</text><text x="252" y="134" text-anchor="middle" style="fill:var(--mark)" font-size="11" font-weight="bold">g=9</text>
<text x="288" y="20" style="fill:currentColor" font-size="11" font-weight="bold">sabse kam g pop → frontier</text>
<text x="288" y="40" style="fill:currentColor" font-size="12">pop S(0) → A1 B4</text><text x="288" y="59" style="fill:currentColor" font-size="12">pop A(1) → C3 B4 D6</text><text x="288" y="78" style="fill:currentColor" font-size="12">pop C(3) → B4 D6 E6</text><text x="288" y="97" style="fill:currentColor" font-size="12">pop B(4) → D5 E6 G13</text><text x="288" y="116" style="fill:currentColor" font-size="12">pop D(5) → E6 G9</text><text x="288" y="135" style="fill:currentColor" font-size="12">pop E(6) → G9</text><text x="288" y="154" style="fill:var(--good)" font-size="12">pop G(9) = goal, cost 9</text>
</svg>
<figcaption>Har node ke paas g = start se ab tak ka sabse sasta cost; frontier se hamesha sabse kam g wala nikalta hai: S, A, C, B, D, E, G. G pehle 13 par bana tha, D ke raaste 9 ho gaya, isliye goal test pop par hi karo.</figcaption>
</figure>

**Kyun optimal?** Har step cost $\ge \varepsilon > 0$ hai, to $g$ path ke saath badhta hi hai. UCS nodes ko badhte $g$ order me pop karta hai; jab G pop hua, frontier me sab nodes ka $g \ge 9$ — unse aage koi bhi path 9 se sasta nahi ho sakta.

**Test on generation kyun galat:** step 4 me G cost 13 ke saath generate hua. Wahan rukte to 13 return hota, jabki 9 possible hai.

Negative edges ho to UCS optimal nahi (baad me mila negative edge pehle pop hue path ko sasta bana sakta hai). Saare costs equal ho to UCS = BFS jaisa (depth order).

Time/space: $O(b^{1 + \lfloor C^*/\varepsilon\rfloor})$, $C^*$ = optimal cost — jitni depth tak cost $< C^*$ wale paths ja sakte hain.

Dhyan do: frontier ko last edge weight se sort karna galat; hamesha total $g$.

### 6. Depth-limited search aur IDS

**DLS (limit $\ell$):** DFS jo depth $\ell$ se neeche nahi jaata. Agar $\ell < d$ ($d$ = shallowest goal depth), goal milega hi nahi.

**IDS (iterative deepening):** DLS with $\ell = 0, 1, 2, \dots$ — har iteration **root se naye sire se**. Pehli baar jis limit par goal mile, wahi shallowest goal hai.

- BFS jaisi guarantees: complete (finite $b$), optimal for unit costs.
- DFS jaisi memory: $O(bd)$.
- Time $O(b^d)$ — upar ke levels baar-baar bante hain par wo chhote hain.

Generated nodes (root count nahi, worst case): level $i$ ke nodes $d - i + 1$ iterations me bante hain:
$$N_{IDS} = d\,b + (d-1)\,b^2 + \dots + 1\cdot b^d = \sum_{i=1}^{d}(d - i + 1)\,b^i$$
$$N_{BFS} = b + b^2 + \dots + b^d$$
$b = 10$, $d = 5$: $N_{IDS} = 50 + 400 + 3000 + 20000 + 100000 = 123{,}450$; $N_{BFS} = 111{,}110$ → sirf ~11% zyada. General ratio $\approx b/(b-1)$.

Root $d + 1$ baar visit hota hai (limits $0..d$). Limit $\ell$ ki ek poori iteration complete tree me $\sum_{i=0}^{\ell} b^i$ nodes visit karti hai.

Tiny example: complete binary tree, goal depth 2 par last node: visits $= 1 + 3 + 7 = 11$ (upar wali picture se match ✓).

<figure class="fig">
<svg viewBox="0 0 480 150" xmlns="http://www.w3.org/2000/svg">
<line x1="73.1" y1="37.3" x2="52.9" y2="58.7" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="86.9" y1="37.3" x2="107.1" y2="58.7" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="41.7" y1="75" x2="33.3" y2="93" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="50.3" y1="75" x2="58.7" y2="93" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="109.7" y1="75" x2="101.3" y2="93" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="118.3" y1="75" x2="126.7" y2="93" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<circle cx="80" cy="30" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="80" y="34" text-anchor="middle" style="fill:currentColor" font-size="11">A</text><circle cx="46" cy="66" r="10" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="46" y="70" text-anchor="middle" style="fill:var(--muted)" font-size="11">B</text><circle cx="114" cy="66" r="10" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="114" y="70" text-anchor="middle" style="fill:var(--muted)" font-size="11">C</text><circle cx="29" cy="102" r="10" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="29" y="106" text-anchor="middle" style="fill:var(--muted)" font-size="11">D</text><circle cx="63" cy="102" r="10" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="63" y="106" text-anchor="middle" style="fill:var(--muted)" font-size="11">E</text><circle cx="97" cy="102" r="10" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="97" y="106" text-anchor="middle" style="fill:var(--muted)" font-size="11">F</text><circle cx="131" cy="102" r="10" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="131" y="106" text-anchor="middle" style="fill:var(--muted)" font-size="11">G</text>
<line x1="8" y1="48" x2="152" y2="48" style="stroke:var(--bad)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="80" y="142" text-anchor="middle" style="fill:currentColor" font-size="12" font-weight="bold">limit 0: 1 visit</text>
<line x1="233.1" y1="37.3" x2="212.9" y2="58.7" stroke="currentColor"/><line x1="246.9" y1="37.3" x2="267.1" y2="58.7" stroke="currentColor"/><line x1="201.7" y1="75" x2="193.3" y2="93" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="210.3" y1="75" x2="218.7" y2="93" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="269.7" y1="75" x2="261.3" y2="93" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="278.3" y1="75" x2="286.7" y2="93" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<circle cx="240" cy="30" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="240" y="34" text-anchor="middle" style="fill:currentColor" font-size="11">A</text><circle cx="206" cy="66" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="206" y="70" text-anchor="middle" style="fill:currentColor" font-size="11">B</text><circle cx="274" cy="66" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="274" y="70" text-anchor="middle" style="fill:currentColor" font-size="11">C</text><circle cx="189" cy="102" r="10" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="189" y="106" text-anchor="middle" style="fill:var(--muted)" font-size="11">D</text><circle cx="223" cy="102" r="10" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="223" y="106" text-anchor="middle" style="fill:var(--muted)" font-size="11">E</text><circle cx="257" cy="102" r="10" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="257" y="106" text-anchor="middle" style="fill:var(--muted)" font-size="11">F</text><circle cx="291" cy="102" r="10" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="291" y="106" text-anchor="middle" style="fill:var(--muted)" font-size="11">G</text>
<line x1="168" y1="84" x2="312" y2="84" style="stroke:var(--bad)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="240" y="142" text-anchor="middle" style="fill:currentColor" font-size="12" font-weight="bold">limit 1: 3 visits</text>
<line x1="393.1" y1="37.3" x2="372.9" y2="58.7" stroke="currentColor"/><line x1="406.9" y1="37.3" x2="427.1" y2="58.7" stroke="currentColor"/><line x1="361.7" y1="75" x2="353.3" y2="93" stroke="currentColor"/><line x1="370.3" y1="75" x2="378.7" y2="93" stroke="currentColor"/><line x1="429.7" y1="75" x2="421.3" y2="93" stroke="currentColor"/><line x1="438.3" y1="75" x2="446.7" y2="93" stroke="currentColor"/>
<circle cx="400" cy="30" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="400" y="34" text-anchor="middle" style="fill:currentColor" font-size="11">A</text><circle cx="366" cy="66" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="366" y="70" text-anchor="middle" style="fill:currentColor" font-size="11">B</text><circle cx="434" cy="66" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="434" y="70" text-anchor="middle" style="fill:currentColor" font-size="11">C</text><circle cx="349" cy="102" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="349" y="106" text-anchor="middle" style="fill:currentColor" font-size="11">D</text><circle cx="383" cy="102" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="383" y="106" text-anchor="middle" style="fill:currentColor" font-size="11">E</text><circle cx="417" cy="102" r="10" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1.5"/><text x="417" y="106" text-anchor="middle" style="fill:currentColor" font-size="11">F</text><circle cx="451" cy="102" r="10" style="fill:var(--good);fill-opacity:0.3;stroke:var(--good)" stroke-width="1.5"/><text x="451" y="106" text-anchor="middle" style="fill:currentColor" font-size="11">G</text>
<line x1="328" y1="120" x2="472" y2="120" style="stroke:var(--bad)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="400" y="142" text-anchor="middle" style="fill:currentColor" font-size="12" font-weight="bold">limit 2: 7 visits</text>
</svg>
<figcaption>Har iteration root se dobara shuru hoti hai aur laal limit line se neeche nahi jaati. Visits 1 + 3 + 7 = 11 (G limit 2 par mila), aur root A teeno baar visit hua.</figcaption>
</figure>

Dhyan do: limit 0 wali iteration mat bhoolna, aur sirf aakhri iteration mat gino.

### 7. Properties ki table

| Strategy | Complete? | Optimal? | Time | Space |
|---|---|---|---|---|
| BFS | haan (finite $b$) | sirf unit costs | $O(b^d)$ | $O(b^d)$ |
| UCS | haan (costs $\ge\varepsilon$) | haan | $O(b^{1+\lfloor C^*/\varepsilon\rfloor})$ | same |
| DFS | nahi (infinite depth / tree-search cycles) | nahi | $O(b^m)$ | $O(bm)$ |
| DLS ($\ell$) | nahi agar $\ell < d$ | nahi | $O(b^\ell)$ | $O(b\ell)$ |
| IDS | haan (finite $b$) | sirf unit costs | $O(b^d)$ | $O(bd)$ |

Memory ka feel: $b = 10$, $d = 6$, 1 KB/node: BFS $\approx 10^6$ nodes ≈ 1 GB; IDS $\approx bd = 60$ nodes ≈ 60 KB.

<figure class="fig">
<svg viewBox="0 0 480 146" xmlns="http://www.w3.org/2000/svg">
<line x1="113.9" y1="23.5" x2="74.1" y2="46.5" stroke="currentColor"/><line x1="126.1" y1="23.5" x2="165.9" y2="46.5" stroke="currentColor"/><line x1="63.4" y1="55.3" x2="46.6" y2="74.7" stroke="currentColor"/><line x1="72.6" y1="55.3" x2="89.4" y2="74.7" stroke="currentColor"/><line x1="167.4" y1="55.3" x2="150.6" y2="74.7" stroke="currentColor"/><line x1="176.6" y1="55.3" x2="193.4" y2="74.7" stroke="currentColor"/><line x1="39.2" y1="86.4" x2="31.8" y2="103.6" stroke="currentColor"/><line x1="44.8" y1="86.4" x2="52.2" y2="103.6" stroke="currentColor"/><line x1="91.2" y1="86.4" x2="83.8" y2="103.6" stroke="currentColor"/><line x1="96.8" y1="86.4" x2="104.2" y2="103.6" stroke="currentColor"/><line x1="143.2" y1="86.4" x2="135.8" y2="103.6" stroke="currentColor"/><line x1="148.8" y1="86.4" x2="156.2" y2="103.6" stroke="currentColor"/><line x1="195.2" y1="86.4" x2="187.8" y2="103.6" stroke="currentColor"/><line x1="200.8" y1="86.4" x2="208.2" y2="103.6" stroke="currentColor"/>
<circle cx="120" cy="20" r="6" style="fill:var(--muted);fill-opacity:0.3;stroke:var(--muted)"/><circle cx="68" cy="50" r="6" style="fill:var(--muted);fill-opacity:0.3;stroke:var(--muted)"/><circle cx="172" cy="50" r="6" style="fill:var(--muted);fill-opacity:0.3;stroke:var(--muted)"/><circle cx="42" cy="80" r="6" style="fill:var(--muted);fill-opacity:0.3;stroke:var(--muted)"/><circle cx="94" cy="80" r="6" style="fill:var(--muted);fill-opacity:0.3;stroke:var(--muted)"/><circle cx="146" cy="80" r="6" style="fill:var(--muted);fill-opacity:0.3;stroke:var(--muted)"/><circle cx="198" cy="80" r="6" style="fill:var(--muted);fill-opacity:0.3;stroke:var(--muted)"/><circle cx="29" cy="110" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/><circle cx="55" cy="110" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/><circle cx="81" cy="110" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/><circle cx="107" cy="110" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/><circle cx="133" cy="110" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/><circle cx="159" cy="110" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/><circle cx="185" cy="110" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/><circle cx="211" cy="110" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/>
<line x1="353.9" y1="23.5" x2="314.1" y2="46.5" stroke="currentColor"/><line x1="366.1" y1="23.5" x2="405.9" y2="46.5" stroke="currentColor"/><line x1="303.4" y1="55.3" x2="286.6" y2="74.7" stroke="currentColor"/><line x1="312.6" y1="55.3" x2="329.4" y2="74.7" stroke="currentColor"/><line x1="407.4" y1="55.3" x2="390.6" y2="74.7" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="416.6" y1="55.3" x2="433.4" y2="74.7" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="279.2" y1="86.4" x2="271.8" y2="103.6" stroke="currentColor"/><line x1="284.8" y1="86.4" x2="292.2" y2="103.6" stroke="currentColor"/><line x1="331.2" y1="86.4" x2="323.8" y2="103.6" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="336.8" y1="86.4" x2="344.2" y2="103.6" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="383.2" y1="86.4" x2="375.8" y2="103.6" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="388.8" y1="86.4" x2="396.2" y2="103.6" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="435.2" y1="86.4" x2="427.8" y2="103.6" style="stroke:var(--muted)" stroke-dasharray="3 3"/><line x1="440.8" y1="86.4" x2="448.2" y2="103.6" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<circle cx="360" cy="20" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/><circle cx="308" cy="50" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/><circle cx="412" cy="50" r="7" style="fill:var(--mark);fill-opacity:0.25;stroke:var(--mark)" stroke-width="1.5"/><circle cx="282" cy="80" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/><circle cx="334" cy="80" r="7" style="fill:var(--mark);fill-opacity:0.25;stroke:var(--mark)" stroke-width="1.5"/><circle cx="386" cy="80" r="6" style="fill:none;stroke:var(--muted)" stroke-dasharray="3 3"/><circle cx="438" cy="80" r="6" style="fill:none;stroke:var(--muted)" stroke-dasharray="3 3"/><circle cx="269" cy="110" r="7" style="fill:var(--mark);fill-opacity:0.85;stroke:var(--mark)"/><circle cx="295" cy="110" r="7" style="fill:var(--mark);fill-opacity:0.25;stroke:var(--mark)" stroke-width="1.5"/><circle cx="321" cy="110" r="6" style="fill:none;stroke:var(--muted)" stroke-dasharray="3 3"/><circle cx="347" cy="110" r="6" style="fill:none;stroke:var(--muted)" stroke-dasharray="3 3"/><circle cx="373" cy="110" r="6" style="fill:none;stroke:var(--muted)" stroke-dasharray="3 3"/><circle cx="399" cy="110" r="6" style="fill:none;stroke:var(--muted)" stroke-dasharray="3 3"/><circle cx="425" cy="110" r="6" style="fill:none;stroke:var(--muted)" stroke-dasharray="3 3"/><circle cx="451" cy="110" r="6" style="fill:none;stroke:var(--muted)" stroke-dasharray="3 3"/>
<text x="120" y="138" text-anchor="middle" style="fill:currentColor" font-size="12" font-weight="bold">BFS: poora level = O(b^d)</text><text x="360" y="138" text-anchor="middle" style="fill:currentColor" font-size="12" font-weight="bold">DFS: path + siblings = O(bm)</text>
<line x1="240" y1="8" x2="240" y2="142" style="stroke:var(--muted)" stroke-dasharray="3 4"/>
</svg>
<figcaption>Orange nodes = jo is waqt memory me rakhne padte hain: BFS ko poora aakhri level (yahan 8 = 2³), DFS ko sirf current path aur uske siblings (yahan 1 + 2×3 = 7). IDS ki memory bhi DFS jaisi chhoti hai.</figcaption>
</figure>

Dhyan do: DFS ka **time** $O(b^m)$, **space** $O(bm)$ — inhe swap karna classic trap. IDS space $O(bd)$, $O(b^d)$ nahi.

## Solved examples

Examples 1–4 upar wale graph (S–A 1, S–B 4, A–C 2, A–D 5, B–D 1, B–G 9, C–E 3, D–G 4, E–G 4) par hain.

**Example 1 (MCQ, easy):** BFS graph search from $S$ to $G$, successors generated alphabetically, a node already in the frontier or expanded is not added again, goal test on expansion (the goal counts as expanded). The expansion order is
(A) S, A, C, E, G (B) S, A, B (C) S, A, B, C, D, G (D) S, B, G

**Soch:** BFS = FIFO queue; test on expansion → G pop hone tak chalo.

**Solution:**
1. S → queue [A, B].
2. A → [B, C, D].
3. B → D skip → [C, D, G].
4. C → [D, G, E].
5. D → G already queued → [G, E].
6. G pop → goal.

**Answer: (C).**

**Galti kahan hoti hai:** (A) DFS order hai. (B) goal test on generation wala stop hai. (D) returned path hai, expansion order nahi.

**Example 2 (NAT, medium):** Uniform-cost graph search runs from $S$ to $G$ on the same graph (ties alphabetical, frontier costs lowered when a cheaper path appears, goal test when popped). The cost of the returned path is ______.

**Soch:** UCS → min $g$ pop, updates, goal on pop.

**Solution:**
1. Pop S(0): A1, B4.
2. Pop A(1): C3, D6.
3. Pop C(3): E6.
4. Pop B(4): D $\min(6, 5) = 5$; G13.
5. Pop D(5): G $\min(13, 9) = 9$.
6. Pop E(6): G via E = 10, no change.
7. Pop G(9) → stop. Path S–B–D–G.

**Answer: 9.**

**Galti kahan hoti hai:** D ka update miss karna (D 6 par atka) → G $= \min(13, 10, 10) = 10$. Ya B expand karte hi G (13) par ruk jaana.

**Example 3 (MSQ, medium):** On the same graph, which statements are correct?
- (A) Recursive DFS (alphabetical, visited nodes skipped, stop when $G$ is visited) returns a path of cost 10.
- (B) UCS with the goal test applied when a node is **generated** returns a path of cost 13.
- (C) UCS (goal test on pop) expands E before D.
- (D) BFS returns a different path when the goal test is on expansion than when it is on generation.

**Soch:** har option ka mini-trace.

**Solution:**
1. (A) S → A → C → E → G; cost $1 + 2 + 3 + 4 = 10$ ✓.
2. (B) Pops: S, A, C, B; B ko expand karte waqt G (g = 13) generate → stop → 13 ✓.
3. (C) D pop $g = 5$, E pop $g = 6$ → D pehle ✗.
4. (D) Dono me G ka parent B hi hai → same path S–B–G ✗.

**Answer: (A), (B).**

**Galti kahan hoti hai:** (C) ko DFS ki tarah "C ke baad seedha E" sochkar sahi maan lena — UCS global minimum $g$ pop karta hai, aur update ke baad $g(D) = 5 < 6 = g(E)$. (D) ko "goal test badla to path badla" sochkar sahi maanna — BFS me dono baar G ka parent B hi hai.

**Example 4 (NAT, medium):** BFS graph search on the same graph (alphabetical) with the goal test applied **when a node is generated**, stopping at that moment. How many nodes are expanded?

**Soch:** test on generation → goal ke parent ke expansion ke beech me ruk jao.

**Solution:**
1. Expand S → A, B (koi goal nahi).
2. Expand A → C, D.
3. Expand B → D skip, G generate → goal → stop.
4. Expanded: S, A, B = 3.

**Answer: 3.**

**Galti kahan hoti hai:** G ko bhi "expanded" gin lena → 4; ya on-expansion wala count 6 dena.

**Example 5 (NAT, hard):** In the worst case, iterative deepening search with branching factor $b = 2$ and shallowest goal depth $d = 4$ generates $N = d\,b + (d-1)b^2 + \dots + 1\cdot b^d$ nodes (root not counted). Find $N$. How many does BFS (goal test on generation) generate?

**Soch:** IDS formula: level $i$ ka weight $(d - i + 1)$.

**Solution:**
1. $i = 1$: $4 \times 2 = 8$.
2. $i = 2$: $3 \times 4 = 12$.
3. $i = 3$: $2 \times 8 = 16$.
4. $i = 4$: $1 \times 16 = 16$.
5. $N = 8 + 12 + 16 + 16 = 52$.
6. BFS: $2 + 4 + 8 + 16 = 30$. (Ratio $52/30 \approx 1.73$; $b = 2$ chhota hai, to overhead zyada — bound $b/(b-1) = 2$ ki taraf.)

**Answer: 52** (BFS: 30).

**Galti kahan hoti hai:** weights ulte lagana ($1\cdot b + 2b^2 + \dots$) → $2 + 8 + 24 + 64 = 98$; ya sirf last iteration ginna → 30.

**Example 6 (NAT, hard):** BFS runs on a complete tree with branching factor 3. The only goal is the **last** node at depth 2 (left-to-right). The goal test is applied **when a node is expanded**, and expanding a node generates all its children. Counting the root, how many nodes are generated when the search stops?

**Soch:** late goal test → goal se pehle ke saare same-level nodes expand honge → ek extra level ka kaam.

**Solution:**
1. Depth 0–2 ke saare nodes generate honge: $1 + 3 + 9 = 13$.
2. Depth 2 par goal last (9th) hai; usse pehle ke 8 nodes pop hokar expand honge, har ek 3 children: $8 \times 3 = 24$.
3. Phir goal pop → stop. Total $= 13 + 24 = 37$.

**Answer: 37.**

**Galti kahan hoti hai:** generation-test wala count 13 dena; ya goal ke children bhi jod dena → 40.

## Confusions clear karo

**Q:** BFS aur UCS me kya farak hai?
**A:** BFS edges ginta hai (depth), UCS total cost $g$. Saare edge costs barabar hon to dono same order dete hain; warna BFS sasta path miss kar sakta hai.

**Q:** "Expanded" aur "visited/generated" me kya farak?
**A:** Generated = frontier me aaya. Expanded = frontier se nikla aur uske bachche bane. Goal test on generation me goal generate hota hai par expand nahi hota.

**Q:** Graph search me "already in frontier" wale ko skip karna UCS me bhi?
**A:** UCS me skip nahi, **compare** karo: naya $g$ chhota ho to update. BFS/DFS me bas skip.

**Q:** IDS itna repeat karta hai, phir bhi efficient kyun?
**A:** Tree ke zyaadatar nodes sabse neeche wale level par hote hain (jaise $b = 10$ me ~90%), jo sirf ek baar bante hain. Upar ke chhote levels ka repeat sasta hai.

**Q:** Tree me DFS aur BFS alag path de sakte hain?
**A:** Ek hi goal node ke liye nahi — tree me har node ka root se ek hi path hai. Farak sirf expansion order aur kitne nodes expand hue, usme hai (aur agar kai goals hon to kaunsa mila).

**Q:** DFS kab complete hai?
**A:** Finite graph par graph-search (visited set) ke saath. Infinite depth ya tree-search on cycles me nahi.

**Q:** UCS me tie ho to?
**A:** Question ka tie rule (aksar alphabetical). Tie sirf order badalta hai; returned cost optimal hi rehti hai.

## Khud try karo

1. Upar wale graph par BFS (test on expansion) kitne nodes expand karta hai, goal sahit? Aur returned path ki cost?

<details><summary>Answer dekho</summary>

S, A, B, C, D, G = 6 expansions. Path S–B–G, cost $4 + 9 = 13$.

</details>

2. IDS, goal depth 6: root kitni baar visit hota hai? Aur complete binary tree me limit 3 ki ek poori iteration kitne nodes visit karti hai?

<details><summary>Answer dekho</summary>

Root: limits 0..6 → 7 baar. Limit 3 iteration: $1 + 2 + 4 + 8 = 15$ nodes.

</details>

3. Edges: S–A 2, S–B 3, A–G 6, B–C 1, C–G 2. UCS (goal on pop) ka order aur cost?

<details><summary>Answer dekho</summary>

Pop S(0): A2, B3. Pop A(2): G8. Pop B(3): C4. Pop C(4): G $\min(8, 6) = 6$ update. Pop G(6). Order S, A, B, C, G; path S–B–C–G, cost 6. (Goal on generation hota to 8 milta.)

</details>

4. DFS tree search, $b = 3$, max depth $m = 6$, memory me root + current path ke har node ke saare $b$ children. Max nodes stored?

<details><summary>Answer dekho</summary>

$1 + b\,m = 1 + 3 \times 6 = 19$. Ye $O(bm)$ hai.

</details>

5. Step costs alag-alag positive hain aur cheapest path chahiye. BFS, DFS, IDS, UCS me se kaun guaranteed hai?

<details><summary>Answer dekho</summary>

Sirf UCS (goal test on pop, costs $\ge \varepsilon > 0$). BFS/IDS fewest-edges dete hain; DFS kuch guarantee nahi karta.

</details>

## Ek page me

- Expand = frontier se nikaalo + successors generate karo; tie rule aur goal-test point literally follow karo.
- BFS = FIFO, level by level, fewest edges; optimal sirf equal costs par.
- DFS = LIFO/recursion, gehraai pehle; optimal nahi; tree-search cycles me fas sakta hai; graph-search finite graph par rukta hai.
- UCS = min $g$ (total cost); frontier me sasta path mile to update; goal test pop par → optimal (costs $\ge\varepsilon>0$).
- Goal test on generation: goal ka parent expand hote hi stop. BFS ke liye safe; UCS ke liye galat. Late test BFS: $O(b^{d+1})$.
- Graph search: frontier/expanded node dobara add nahi (UCS me compare + update).
- IDS: limits $0..d$, har baar root se; root $d+1$ baar; $N = \sum_{i=1}^{d}(d-i+1)b^i$; overhead ~$b/(b-1)$.
- Time/space: BFS $O(b^d)$/$O(b^d)$; DFS $O(b^m)$/$O(bm)$; IDS $O(b^d)$/$O(bd)$; UCS $O(b^{1+\lfloor C^*/\varepsilon\rfloor})$.
- Returned path ≠ expansion order; tree me har node ka ek hi path.

Revision ke liye **Short note** tab dekho.
