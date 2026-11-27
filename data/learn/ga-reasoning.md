# Analytical and logical reasoning

> **Time:** ~35 min · **Pehle aana chahiye:** kuch nahi (Venn diagram aur coordinate (x, y) ka basic idea madad karega) · **Day:** GA rotation me (har din ke page pe us din ka GA topic likha hota hai)

## Ye topic kyun?

GATE GA me reasoning ke 2–3 questions lagbhag pakke hain: ek "if / unless" wala logic statement, ek syllogism (All / Some / No), ek seating ya ranking puzzle, ek series, kabhi data sufficiency ya direction. Zyada tar 1-mark, kuch 2-mark. Yahan English ya maths kam, **sochne ka tareeka** zyada test hota hai. Har type ke liye ek mechanical method hai — diagram banao, rewrite karo, check karo. Ye lesson wahi methods sikhata hai.

## Picture se samjho

**Syllogism** ka matlab: kuch statements diye hain ("All A are B"), aur poocha hai kaunsa conclusion **zaroor** sach hai. Har statement ko circles (Venn diagram) se draw karo. Conclusion tabhi follow karta hai jab woh **har possible drawing** me sach ho.

<figure class="fig">
<svg viewBox="0 0 520 210" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="130" y="18" text-anchor="middle" fill="currentColor">Drawing 1</text>
<circle cx="120" cy="110" r="75" fill="none" style="stroke:var(--info)" stroke-width="2"/>
<circle cx="100" cy="110" r="35" fill="none" style="stroke:var(--mark)" stroke-width="2"/>
<circle cx="160" cy="110" r="45" fill="none" style="stroke:var(--good)" stroke-width="2"/>
<text x="85" y="114" text-anchor="middle" fill="currentColor">A</text>
<text x="180" y="114" text-anchor="middle" fill="currentColor">C</text>
<text x="120" y="50" text-anchor="middle" fill="currentColor">B</text>
<text x="130" y="200" text-anchor="middle" style="fill:var(--good)">A aur C milte hain</text>
<text x="390" y="18" text-anchor="middle" fill="currentColor">Drawing 2</text>
<circle cx="380" cy="110" r="75" fill="none" style="stroke:var(--info)" stroke-width="2"/>
<circle cx="345" cy="110" r="30" fill="none" style="stroke:var(--mark)" stroke-width="2"/>
<circle cx="450" cy="110" r="40" fill="none" style="stroke:var(--good)" stroke-width="2"/>
<text x="345" y="114" text-anchor="middle" fill="currentColor">A</text>
<text x="465" y="114" text-anchor="middle" fill="currentColor">C</text>
<text x="380" y="50" text-anchor="middle" fill="currentColor">B</text>
<text x="390" y="200" text-anchor="middle" style="fill:var(--bad)">A aur C bilkul alag</text>
</svg>
<figcaption>"All A are B" aur "Some B are C" — dono drawings in statements ko maanti hain. Par "Some A are C" sirf Drawing 1 me sach hai, isliye woh follow NAHI karta.</figcaption>
</figure>

Dono drawings me A poora B ke andar hai (All A are B ✔), aur C ka kuch hissa B me hai (Some B are C ✔). Drawing 2 me C, B ke us hisse se milta hai jahan A nahi hai. Ek bhi drawing jahan conclusion fail ho = conclusion follow nahi karta. "Ho sakta hai" ≠ "zaroor hai".

**Seating** puzzle me sabse pehle seats ko number do. Facing north ho toh tumhara left = page ka left.

<figure class="fig">
<svg viewBox="0 0 520 150" xmlns="http://www.w3.org/2000/svg" font-size="14">
<text x="260" y="20" text-anchor="middle" style="fill:var(--muted)">↑ sab NORTH ki taraf dekh rahe hain</text>
<rect x="60" y="40" width="70" height="50" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<rect x="140" y="40" width="70" height="50" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<rect x="220" y="40" width="70" height="50" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<rect x="300" y="40" width="70" height="50" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<rect x="380" y="40" width="70" height="50" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="95" y="72" text-anchor="middle" fill="currentColor">L</text>
<text x="175" y="72" text-anchor="middle" fill="currentColor">M</text>
<text x="255" y="72" text-anchor="middle" fill="currentColor">N</text>
<text x="335" y="72" text-anchor="middle" fill="currentColor">K</text>
<text x="415" y="72" text-anchor="middle" fill="currentColor">J</text>
<text x="95" y="110" text-anchor="middle" style="fill:var(--muted)">1</text>
<text x="175" y="110" text-anchor="middle" style="fill:var(--muted)">2</text>
<text x="255" y="110" text-anchor="middle" style="fill:var(--muted)">3</text>
<text x="335" y="110" text-anchor="middle" style="fill:var(--muted)">4</text>
<text x="415" y="110" text-anchor="middle" style="fill:var(--muted)">5</text>
<text x="40" y="140" fill="currentColor">← Left end</text>
<text x="480" y="140" text-anchor="end" fill="currentColor">Right end →</text>
</svg>
<figcaption>Seats 1 se 5, left se right. Pehle pakki clues (end, middle) bharo, phir relative clues (immediately right of, not next to).</figcaption>
</figure>

Puzzle: "L left end par. N middle me. K, N ke immediately right. J, L ke paas nahi." → L = 1, N = 3, K = 4. Bache seats 2 aur 5 J, M ke liye. J seat 2 par hota toh L ke paas — mana hai. Toh J = 5, M = 2. Final: **L M N K J**. Agar log **south** ki taraf dekh rahe hote, toh unka "right" page ka left hota — wahan sab clues ulte padhne padte.

**Directions** ko (x, y) coordinates me track karo: east = +x, north = +y.

<figure class="fig">
<svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg" font-size="13">
<circle cx="120" cy="100" r="4" fill="currentColor"/>
<text x="110" y="115" text-anchor="end" fill="currentColor">Start (0,0)</text>
<line x1="120" y1="100" x2="120" y2="16" style="stroke:var(--info)" stroke-width="2"/>
<polygon points="115,26 125,26 120,16" style="fill:var(--info)"/>
<text x="112" y="60" text-anchor="end" style="fill:var(--info)">7 N</text>
<line x1="120" y1="16" x2="192" y2="16" style="stroke:var(--info)" stroke-width="2"/>
<polygon points="182,11 182,21 192,16" style="fill:var(--info)"/>
<text x="156" y="12" text-anchor="middle" style="fill:var(--info)">6 E</text>
<line x1="192" y1="16" x2="192" y2="196" style="stroke:var(--info)" stroke-width="2"/>
<polygon points="187,186 197,186 192,196" style="fill:var(--info)"/>
<text x="200" y="110" style="fill:var(--info)">15 S</text>
<circle cx="192" cy="196" r="4" fill="currentColor"/>
<text x="200" y="208" fill="currentColor">End (6, −8)</text>
<line x1="120" y1="100" x2="192" y2="196" style="stroke:var(--mark)" stroke-width="2" stroke-dasharray="6 4"/>
<text x="140" y="170" text-anchor="end" style="fill:var(--mark)">10 km</text>
<text x="420" y="40" text-anchor="middle" fill="currentColor">N</text>
<text x="420" y="160" text-anchor="middle" fill="currentColor">S</text>
<text x="355" y="104" text-anchor="middle" fill="currentColor">W</text>
<text x="485" y="104" text-anchor="middle" fill="currentColor">E</text>
<line x1="420" y1="50" x2="420" y2="145" stroke="currentColor"/>
<line x1="365" y1="100" x2="475" y2="100" stroke="currentColor"/>
</svg>
<figcaption>7 km north, right mud kar 6 km, phir right mud kar 15 km. End point (6, −8): start se 10 km, south-east me.</figcaption>
</figure>

Total chala 7 + 6 + 15 = 28 km, par start se doori sirf 10 km hai ($\sqrt{6^2 + 8^2}$). Displacement ke liye path lengths **jodte nahi**, net (x, y) nikalte hain.

## Concept step-by-step

### 1. If–then aur uska contrapositive

**Idea:** "If P then Q" ($P \to Q$) ek vaada hai: jab bhi P hoga, Q hoga. Is vaade se kya-kya nikalta hai?

**Rule:**
| Form | Statement | Follow karta hai? |
|---|---|---|
| Original | $P \to Q$ | given |
| Contrapositive | $\neg Q \to \neg P$ | **haan, hamesha** |
| Converse | $Q \to P$ | nahi |
| Inverse | $\neg P \to \neg Q$ | nahi |

($\neg$ = "not".)

**Kyun contrapositive sahi:** Maan lo Q nahi hua. Agar P hota, toh vaade ke hisaab se Q hota — contradiction. Toh P bhi nahi hua.
**Kyun converse galat:** "If it rains, the ground is wet." Ground geela hai — par sprinkler se bhi ho sakta hai. Q hone se P sabit nahi hota.

**Example:** "If a student scores above 90, she gets a medal." Medal nahi mila → score 90 se upar nahi tha ✔ (contrapositive). Medal mila → score 90+ tha? Zaroori nahi (converse) ✘.

<figure class="fig">
<svg viewBox="0 0 460 166" xmlns="http://www.w3.org/2000/svg" font-size="13">
<circle cx="112" cy="84" r="70" style="fill:var(--info);fill-opacity:0.08;stroke:var(--info)" stroke-width="2"/>
<circle cx="94" cy="96" r="40" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)" stroke-width="2"/>
<text x="112" y="36" text-anchor="middle" style="fill:var(--info)">Medal (Q)</text>
<text x="94" y="100" text-anchor="middle" style="fill:var(--mark)">90+ (P)</text>
<circle cx="158" cy="74" r="4" style="fill:var(--bad);stroke:var(--bad)" stroke-width="1"/>
<circle cx="198" cy="140" r="4" style="fill:var(--good);stroke:var(--good)" stroke-width="1"/>
<line x1="164" y1="72" x2="224" y2="56" style="stroke:var(--bad)" stroke-width="1"/>
<line x1="204" y1="138" x2="224" y2="126" style="stroke:var(--good)" stroke-width="1"/>
<text x="230" y="52" style="fill:var(--bad)">medal mila, par 90+ nahi</text>
<text x="230" y="70" style="fill:var(--bad)">ho sakta hai → converse ✘</text>
<text x="230" y="122" style="fill:var(--good)">medal nahi mila →</text>
<text x="230" y="140" style="fill:var(--good)">90+ bhi nahi ✔</text>
<text x="230" y="158" style="fill:var(--good)">(contrapositive)</text>
</svg>
<figcaption>P (score 90+) ka gola poora Q (medal) ke andar hai. Jo Q ke bahar hai woh P ke bhi bahar hai — contrapositive sahi. Par Q ke andar hokar bhi P ke bahar ho sakte ho — converse galat.</figcaption>
</figure>

**Dhyan do:** Inverse aur converse aapas me equivalent hain — dono ek saath galat hote hain.

### 2. "Unless" aur "only if" ko if–then me badlo

**Idea:** "unless" = "if not". Isse rewrite karo, phir step 1 lagao.

**Rule:**
- "A unless B" → $\neg B \to A$.
- "Not A unless B" → $\neg B \to \neg A$, jiska contrapositive $A \to B$.
- "A only if B" → $A \to B$ (B zaroori hai A ke liye).

**Example 1:** "The match will be played unless it rains." → $\neg\text{rain} \to \text{played}$. Match **nahi** hua → contrapositive: baarish hui ✔.
**Example 2:** "The server will not restart unless the admin approves." → $\text{restart} \to \text{approved}$. Server restart hua → admin ne approve kiya tha ✔. Admin ne approve kiya → restart hoga? **Nahi** (converse).

<figure class="fig">
<svg viewBox="0 0 440 102" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="220" y="16" text-anchor="middle" style="fill:var(--muted)">Not A unless B  =  A → B</text>
<rect x="20" y="34" width="130" height="40" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="2" rx="6"/>
<rect x="290" y="34" width="130" height="40" style="fill:var(--mark);fill-opacity:0.12;stroke:var(--mark)" stroke-width="2" rx="6"/>
<text x="85" y="59" text-anchor="middle" fill="currentColor">Restart hua</text>
<text x="355" y="59" text-anchor="middle" fill="currentColor">Admin approve</text>
<line x1="158" y1="46" x2="275" y2="46" style="stroke:var(--good)" stroke-width="2"/>
<polygon points="282,46 273,50.5 273,41.5" style="fill:var(--good);stroke:var(--good)" stroke-width="1"/>
<text x="220" y="38" text-anchor="middle" style="fill:var(--good)">zaroor ✔</text>
<line x1="282" y1="64" x2="165" y2="64" style="stroke:var(--bad)" stroke-width="2" stroke-dasharray="5 4"/>
<polygon points="158,64 167,59.5 167,68.5" style="fill:var(--bad);stroke:var(--bad)" stroke-width="1"/>
<text x="220" y="82" text-anchor="middle" style="fill:var(--bad)">pakka nahi ✘</text>
<text x="85" y="94" text-anchor="middle" style="fill:var(--muted)">A</text>
<text x="355" y="94" text-anchor="middle" style="fill:var(--muted)">B (zaroori shart)</text>
</svg>
<figcaption>Arrow sirf ek taraf pakka hai: restart hua toh approval zaroor tha. Approval hone se restart pakka nahi, kyunki approval sirf zaroori shart hai.</figcaption>
</figure>

**Dhyan do:** Approval yahan **necessary** condition hai, sufficient nahi. "Approve hua toh restart hoga" sabse common trap hai.

### 3. Syllogisms: Venn diagram

**Idea:** Har category ek circle hai.
- **All A are B:** A ka circle poora B ke andar.
- **No A is B:** A aur B alag, overlap nahi.
- **Some A are B:** kam se kam thoda overlap (A poora B me ho sakta hai, ho bhi na).
- **Some A are not B:** A ka kuch hissa B ke bahar.

<figure class="fig">
<svg viewBox="0 0 500 122" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="60" y="16" text-anchor="middle" fill="currentColor">All A are B</text>
<text x="175" y="16" text-anchor="middle" fill="currentColor">No A is B</text>
<text x="290" y="16" text-anchor="middle" fill="currentColor">Some A are B</text>
<text x="420" y="16" text-anchor="middle" fill="currentColor">Some A are not B</text>
<circle cx="60" cy="62" r="34" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<circle cx="52" cy="68" r="17" style="fill:var(--mark);fill-opacity:0.2;stroke:var(--mark)" stroke-width="2"/>
<text x="52" y="72.5" text-anchor="middle" fill="currentColor">A</text>
<text x="78" y="48" text-anchor="middle" fill="currentColor">B</text>
<circle cx="148" cy="62" r="24" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<circle cx="202" cy="62" r="24" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="148" y="66.5" text-anchor="middle" fill="currentColor">A</text>
<text x="202" y="66.5" text-anchor="middle" fill="currentColor">B</text>
<circle cx="274" cy="62" r="26" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<circle cx="306" cy="62" r="26" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="262" y="66.5" text-anchor="middle" fill="currentColor">A</text>
<text x="318" y="66.5" text-anchor="middle" fill="currentColor">B</text>
<circle cx="290" cy="62" r="4" style="fill:var(--good);stroke:var(--good)" stroke-width="1"/>
<circle cx="404" cy="62" r="26" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<circle cx="436" cy="62" r="26" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="398" y="56" text-anchor="middle" fill="currentColor">A</text>
<text x="448" y="66.5" text-anchor="middle" fill="currentColor">B</text>
<circle cx="394" cy="72" r="4" style="fill:var(--good);stroke:var(--good)" stroke-width="1"/>
<text x="60" y="114" text-anchor="middle" style="fill:var(--muted)">A poora B me</text>
<text x="175" y="114" text-anchor="middle" style="fill:var(--muted)">overlap zero</text>
<text x="290" y="114" text-anchor="middle" style="fill:var(--good)">• kam se kam ek</text>
<text x="420" y="114" text-anchor="middle" style="fill:var(--good)">• B ke bahar</text>
</svg>
<figcaption>Chaar statements, chaar tasveerein. Hara bindu (•) ka matlab: us hisse me kam se kam ek cheez zaroor hai; baaki hisson ke baare me kuch pakka nahi.</figcaption>
</figure>

**Method:** (1) Har statement ka circle banao. (2) Conclusion ko todne ki koshish karo — ek aisi drawing banao jo statements maane par conclusion ko galat kare. (3) Ban gayi → "does not follow". Nahi ban saki → "follows".

**Example:** "All analysts are graduates. Some graduates are managers." I: Some analysts are managers — upar Drawing 2 jaisa case me fail ✘. II: Some managers are graduates — "Some graduates are managers" ko ulta padha, same baat ✔. Answer: **only II**.

**Dhyan do:** "Ho sakta hai" (possible) ko "zaroor" (certain) mat samjho. GATE "must follow" poochta hai.

### 4. Conversions aur ek pakka combination

**Rule:**
- "Some A are B" ⇔ "Some B are A" (overlap dono taraf se same).
- "No A is B" ⇔ "No B is A".
- "All A are B" ⇏ "All B are A" (sab doctors graduates hain, sab graduates doctors nahi). Haan, "Some B are A" nikalta hai (agar A khaali nahi).
- **No A is B + Some C are A ⇒ Some C are not B.** Kyun: jo C, A me hain, woh B me nahi ho sakte (A aur B alag hain). Toh woh C "not B" hain.

**Example:** "No sensor is cheap. Some devices are sensors." → Some devices are not cheap ✔. "No device is cheap" ✘ — baaki devices (jo sensor nahi) cheap ho sakte hain.

<figure class="fig">
<svg viewBox="0 0 500 142" xmlns="http://www.w3.org/2000/svg" font-size="13">
<circle cx="80" cy="74" r="42" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<circle cx="232" cy="74" r="42" style="fill:none;stroke:var(--bad)" stroke-width="2"/>
<circle cx="156" cy="74" r="60" style="fill:var(--mark);fill-opacity:0.1;stroke:var(--mark)" stroke-width="2"/>
<text x="66" y="78" text-anchor="middle" style="fill:var(--info)">Sensor</text>
<text x="247" y="78" text-anchor="middle" style="fill:var(--bad)">Cheap</text>
<text x="156" y="36" text-anchor="middle" style="fill:var(--mark)">Device</text>
<circle cx="109" cy="74" r="4" style="fill:var(--good);stroke:var(--good)" stroke-width="1"/>
<circle cx="203" cy="74" r="4" style="fill:none;stroke:var(--bad)" stroke-width="2"/>
<text x="292" y="40" style="fill:var(--good)">● device jo sensor hai</text>
<text x="292" y="58" style="fill:var(--good)">→ cheap nahi (pakka) ✔</text>
<text x="292" y="94" style="fill:var(--bad)">○ device jo sensor nahi</text>
<text x="292" y="112" style="fill:var(--bad)">→ cheap ho sakta hai</text>
<text x="292" y="130" style="fill:var(--bad)">No device is cheap ✘</text>
</svg>
<figcaption>Sensor aur Cheap ke gole alag hain. Jo device sensor ke andar hai woh cheap nahi ho sakta; baaki device Cheap wale gole me ja sakte hain, isliye 'No device is cheap' follow nahi karta.</figcaption>
</figure>

**Dhyan do:** "Some" ko "all" ya "no" me upgrade mat karo. Sirf overlap wale hisse ke baare me pata hai.

### 5. Ranking / ordering

**Idea:** Har comparison ko ek line par arrow ki tarah lagao, sabse bada upar.

**Method:** Har clue ko ">" me likho, phir ek chain banao.

**Example:** "A is taller than B. C is shorter than B. D is taller than A." → A > B, B > C, D > A → **D > A > B > C**. Second tallest = A.

**Rank formula:** Agar koi upar se $r_1$-th aur neeche se $r_2$-th hai, toh total $= r_1 + r_2 - 1$ (woh khud dono ginti me aata hai, isliye ek baar ghatao).

<figure class="fig">
<svg viewBox="0 0 480 148" xmlns="http://www.w3.org/2000/svg" font-size="13">
<rect x="102" y="20" width="36" height="80" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<text x="120" y="15" text-anchor="middle" fill="currentColor" font-weight="bold">D</text>
<text x="120" y="120" text-anchor="middle" fill="currentColor">1</text>
<text x="120" y="140" text-anchor="middle" fill="currentColor">4</text>
<rect x="167" y="38" width="36" height="62" style="fill:var(--mark);fill-opacity:0.35;stroke:var(--mark)" stroke-width="2"/>
<text x="185" y="33" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">A</text>
<text x="185" y="120" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">2</text>
<text x="185" y="140" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">3</text>
<rect x="232" y="56" width="36" height="44" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<text x="250" y="51" text-anchor="middle" fill="currentColor" font-weight="bold">B</text>
<text x="250" y="120" text-anchor="middle" fill="currentColor">3</text>
<text x="250" y="140" text-anchor="middle" fill="currentColor">2</text>
<rect x="297" y="74" width="36" height="26" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<text x="315" y="69" text-anchor="middle" fill="currentColor" font-weight="bold">C</text>
<text x="315" y="120" text-anchor="middle" fill="currentColor">4</text>
<text x="315" y="140" text-anchor="middle" fill="currentColor">1</text>
<text x="152.5" y="96" text-anchor="middle" style="fill:var(--muted)">></text>
<text x="217.5" y="96" text-anchor="middle" style="fill:var(--muted)">></text>
<text x="282.5" y="96" text-anchor="middle" style="fill:var(--muted)">></text>
<text x="10" y="120" style="fill:var(--muted)">upar se</text>
<text x="10" y="140" style="fill:var(--muted)">neeche se</text>
<text x="352" y="40" fill="currentColor">D > A > B > C</text>
<text x="352" y="76" style="fill:var(--mark)">A: 2 + 3 − 1</text>
<text x="352" y="94" style="fill:var(--mark)">= 4 log ✔</text>
</svg>
<figcaption>Sabse lamba left me: D > A > B > C. A upar se 2nd aur neeche se 3rd hai; A dono ginti me aata hai, isliye total = 2 + 3 − 1 = 4.</figcaption>
</figure>

**Dhyan do:** "Shorter than" ko ulta karke likho (C < B matlab B > C). Jaldi me direction ulti ho jaati hai.

### 6. Seating arrangement

**Idea:** Pehle **absolute** clues (end, middle, "third from right"), phir **relative** clues (immediately left of, not adjacent), phir "not" clues se options kaato.

**Rule:**
- Linear row, $n$ seats: "k-th from right" = seat $n - k + 1$ from left.
- Facing north: left = page left. Facing south: left = page **right** (ulta).
- Circular table, sab centre ki taraf: clockwise ek fixed direction lo aur ek person ko fix karke baaki rakho.

**Example:** 6 seats, "T third from the right" → seat $6 - 3 + 1 = 4$.

<figure class="fig">
<svg viewBox="0 0 440 132" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="390" y="14" text-anchor="end" style="fill:var(--mark)">← right se gino</text>
<rect x="40" y="42" width="50" height="40" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<rect x="100" y="42" width="50" height="40" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<rect x="160" y="42" width="50" height="40" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<rect x="220" y="42" width="50" height="40" style="fill:var(--mark);fill-opacity:0.2;stroke:var(--mark)" stroke-width="2"/>
<rect x="280" y="42" width="50" height="40" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<rect x="340" y="42" width="50" height="40" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="65" y="100" text-anchor="middle" style="fill:var(--muted)">1</text>
<text x="125" y="100" text-anchor="middle" style="fill:var(--muted)">2</text>
<text x="185" y="100" text-anchor="middle" style="fill:var(--muted)">3</text>
<text x="245" y="100" text-anchor="middle" style="fill:var(--muted)">4</text>
<text x="305" y="100" text-anchor="middle" style="fill:var(--muted)">5</text>
<text x="365" y="100" text-anchor="middle" style="fill:var(--muted)">6</text>
<text x="365" y="34" text-anchor="middle" style="fill:var(--mark)">1st</text>
<text x="305" y="34" text-anchor="middle" style="fill:var(--mark)">2nd</text>
<text x="245" y="34" text-anchor="middle" style="fill:var(--mark)">3rd</text>
<text x="245" y="67" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">T</text>
<text x="185" y="67" text-anchor="middle" style="fill:var(--bad)">✘</text>
<text x="8" y="100" style="fill:var(--muted)" font-size="12">seat</text>
<text x="220" y="124" text-anchor="middle" fill="currentColor">seat = 6 − 3 + 1 = 4 (left se); seat 3 galat</text>
</svg>
<figcaption>Seats ko left se 1 se 6 number do. Right se teesri seat = 6 − 3 + 1 = 4, wahan T. T ko seat 3 par rakhna (left se ginna) galti hai.</figcaption>
</figure>

**Dhyan do:** Answer dene se pehle seats 1…n left se number kar lo; "second from right" ko left se ginna common galti hai.

### 7. Number aur letter series

**Idea:** Pattern dhoondhne ki ek fixed list:
1. Differences (aur differences ke differences).
2. Ratios (×2, ×3, ya ×2 + 1).
3. Alternate terms (do series mili hui).
4. Squares/cubes ± kuch: $n^2 + 1$, $n^3 - 1$.
5. Factorials: 1, 2, 6, 24, 120 → agla $6! = 720$.

**Letters:** A = 1, B = 2, …, Z = 26. 26 se upar gaya toh 26 ghatao (wrap).

**Example:** D, H, L, P, ? → 4, 8, 12, 16 → +4 → 20 = **T**.
Wrap: X, A, D, G, ? → 24, 1(=27−26), 4, 7 → +3 → 10 = **J**.

<figure class="fig">
<svg viewBox="0 0 460 150" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="50" y="44" text-anchor="middle" fill="currentColor">D = 4</text>
<text x="140" y="44" text-anchor="middle" fill="currentColor">H = 8</text>
<text x="230" y="44" text-anchor="middle" fill="currentColor">L = 12</text>
<text x="320" y="44" text-anchor="middle" fill="currentColor">P = 16</text>
<text x="410" y="44" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">T = 20</text>
<path d="M62 27Q95 9 128 27" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<path d="M152 27Q185 9 218 27" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<path d="M242 27Q275 9 308 27" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<path d="M332 27Q365 9 398 27" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<text x="95" y="13" text-anchor="middle" style="fill:var(--info)" font-size="12">+4</text>
<text x="185" y="13" text-anchor="middle" style="fill:var(--info)" font-size="12">+4</text>
<text x="275" y="13" text-anchor="middle" style="fill:var(--info)" font-size="12">+4</text>
<text x="365" y="13" text-anchor="middle" style="fill:var(--info)" font-size="12">+4</text>
<text x="50" y="118" text-anchor="middle" fill="currentColor">X = 24</text>
<text x="140" y="118" text-anchor="middle" fill="currentColor">A = 27 − 26 = 1</text>
<text x="230" y="118" text-anchor="middle" fill="currentColor">D = 4</text>
<text x="320" y="118" text-anchor="middle" fill="currentColor">G = 7</text>
<text x="410" y="118" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">J = 10</text>
<path d="M62 101Q95 83 128 101" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<path d="M152 101Q185 83 218 101" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<path d="M242 101Q275 83 308 101" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<path d="M332 101Q365 83 398 101" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<text x="95" y="87" text-anchor="middle" style="fill:var(--info)" font-size="12">+3</text>
<text x="185" y="87" text-anchor="middle" style="fill:var(--info)" font-size="12">+3</text>
<text x="275" y="87" text-anchor="middle" style="fill:var(--info)" font-size="12">+3</text>
<text x="365" y="87" text-anchor="middle" style="fill:var(--info)" font-size="12">+3</text>
<line x1="20" y1="62" x2="440" y2="62" style="stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
<text x="230" y="142" text-anchor="middle" style="fill:var(--muted)">26 ke upar gaya → 26 ghatao (wrap)</text>
</svg>
<figcaption>Letters ko number me badlo aur gap dekho: +4 se T (20), +3 se J (10). X ke baad 27 aaya toh 26 ghata kar A = 1 (wrap).</figcaption>
</figure>

**Dhyan do:** Agar differences badh rahe hain (3, 4, 5, 6), toh agla difference 7 hai — pichhla gap repeat mat karo.

### 8. Data sufficiency

**Idea:** Answer nikalna zaroori nahi; sirf batana hai ki diye gaye statements se **ek unique** answer nikal sakta hai ya nahi.

**Method:** (1) Statement I akela. (2) Statement II akela. (3) Dono saath. Har step me sab possible values list karo; agar do alag answers bachte hain → sufficient nahi.

**Example:** Integer $x$ kya hai? I: $x^2 = 16$ → $x = 4$ ya $-4$ (do values) ✘. II: $x > 0$ → bahut values ✘. Saath: $x = 4$ ✔. Answer: **both together, neither alone**.

<figure class="fig">
<svg viewBox="0 0 460 118" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="8" y="28" fill="currentColor">I: x² = 16</text>
<text x="8" y="60" fill="currentColor">II: x > 0</text>
<text x="8" y="92" fill="currentColor">I + II</text>
<path d="M146.7 14V98M293.3 14V98" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="110" y1="24" x2="330" y2="24" stroke="currentColor" stroke-width="1.5"/>
<line x1="110" y1="56" x2="330" y2="56" stroke="currentColor" stroke-width="1.5"/>
<line x1="110" y1="88" x2="330" y2="88" stroke="currentColor" stroke-width="1.5"/>
<circle cx="146.7" cy="24" r="5" style="fill:var(--mark);stroke:var(--mark)" stroke-width="1"/>
<circle cx="293.3" cy="24" r="5" style="fill:var(--mark);stroke:var(--mark)" stroke-width="1"/>
<line x1="225" y1="56" x2="330" y2="56" style="stroke:var(--info)" stroke-width="6"/>
<circle cx="220" cy="56" r="5" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<circle cx="293.3" cy="88" r="6" style="fill:var(--good);stroke:var(--good)" stroke-width="1"/>
<text x="342" y="28" style="fill:var(--bad)">2 values ✘</text>
<text x="342" y="60" style="fill:var(--bad)">bahut values ✘</text>
<text x="342" y="92" style="fill:var(--good)" font-weight="bold">sirf x = 4 ✔</text>
<text x="146.7" y="112" text-anchor="middle" style="fill:var(--muted)">−4</text>
<text x="220" y="112" text-anchor="middle" style="fill:var(--muted)">0</text>
<text x="293.3" y="112" text-anchor="middle" style="fill:var(--muted)">4</text>
</svg>
<figcaption>I akela do bindu deta hai (−4 aur 4), II akela 0 ke right wali poori line. Dono saath me sirf ek bindu bachta hai: x = 4.</figcaption>
</figure>

**Dhyan do:** Negative root bhoolna. $x^2 = 16$ ke do answer hain.

### 9. Directions

**Idea:** Turns ko yaad rakhna mushkil hai; coordinates aasaan hain.

**Rule:** North = +y, East = +x. Right turn: N → E → S → W → N (clockwise). Left turn ulta. Doori $= \sqrt{x^2 + y^2}$. Direction = x aur y ke signs se (x > 0, y < 0 → south-east).

**Example:** Upar wali figure: (0,7) → (6,7) → (6,−8). Doori $\sqrt{36 + 64} = 10$ km, south-east.

<figure class="fig">
<svg viewBox="0 0 480 160" xmlns="http://www.w3.org/2000/svg" font-size="13">
<line x1="70" y1="80" x2="70" y2="31" style="stroke:var(--info)" stroke-width="2"/>
<polygon points="70,24 74.5,33 65.5,33" style="fill:var(--info);stroke:var(--info)" stroke-width="1"/>
<line x1="70" y1="24" x2="111" y2="24" style="stroke:var(--info)" stroke-width="2"/>
<polygon points="118,24 109,28.5 109,19.5" style="fill:var(--info);stroke:var(--info)" stroke-width="1"/>
<line x1="118" y1="24" x2="118" y2="137" style="stroke:var(--info)" stroke-width="2"/>
<polygon points="118,144 113.5,135 122.5,135" style="fill:var(--info);stroke:var(--info)" stroke-width="1"/>
<line x1="70" y1="80" x2="118" y2="144" style="stroke:var(--mark)" stroke-width="2" stroke-dasharray="6 4"/>
<circle cx="70" cy="80" r="4" style="fill:currentColor;stroke:currentColor" stroke-width="1"/>
<circle cx="118" cy="144" r="4" style="fill:currentColor;stroke:currentColor" stroke-width="1"/>
<text x="62" y="84" text-anchor="end" fill="currentColor">(0,0)</text>
<text x="62" y="28" text-anchor="end" fill="currentColor">(0,7)</text>
<text x="126" y="28" fill="currentColor">(6,7)</text>
<text x="126" y="148" fill="currentColor">(6,−8)</text>
<text x="62" y="56" text-anchor="end" style="fill:var(--info)">7 N</text>
<text x="94" y="18" text-anchor="middle" style="fill:var(--info)">6 E</text>
<text x="126" y="92" style="fill:var(--info)">15 S</text>
<text x="86" y="122" text-anchor="end" style="fill:var(--mark)" font-weight="bold">10 km</text>
<line x1="250" y1="44" x2="250" y2="100" style="stroke:var(--muted)" stroke-width="1.5"/>
<line x1="222" y1="72" x2="278" y2="72" style="stroke:var(--muted)" stroke-width="1.5"/>
<text x="250" y="38" text-anchor="middle" fill="currentColor">N</text>
<text x="250" y="116" text-anchor="middle" fill="currentColor">S</text>
<text x="212" y="76.5" text-anchor="middle" fill="currentColor">W</text>
<text x="288" y="76.5" text-anchor="middle" fill="currentColor">E</text>
<path d="M256.2 53A20 20 0 0 1 269 65.8" style="fill:none;stroke:var(--good)" stroke-width="2"/>
<polygon points="269.9,68.7 263.7,62.3 271.3,59.8" style="fill:var(--good);stroke:var(--good)" stroke-width="1"/>
<text x="318" y="36" style="fill:var(--good)">Right turn:</text>
<text x="318" y="54" style="fill:var(--good)">N → E → S → W</text>
<text x="318" y="90" fill="currentColor">x = +6, y = −8</text>
<text x="318" y="108" style="fill:var(--mark)">√(36 + 64) = 10 km</text>
<text x="318" y="126" style="fill:var(--mark)">south-east</text>
</svg>
<figcaption>Har mod par bas (x, y) likhte jao: (0,7) → (6,7) → (6,−8). Start se seedhi doori 10 km hai, 28 km nahi; x plus aur y minus, yaani south-east.</figcaption>
</figure>

**Dhyan do:** 28 km (sab jodna) displacement nahi hai.

## Solved examples

**Example 1 (MCQ, 1 mark, easy):** Rule: *The library will not issue a book unless the reader shows an ID card.* Which statement must be true?
(A) If a reader shows an ID card, a book is issued.
(B) If a book was issued, the reader showed an ID card.
(C) If no ID card is shown, a book may still be issued.
(D) If a book was not issued, no ID card was shown.

**Soch:** "Not A unless B" → $A \to B$.

**Solution:**
1. A = book issued, B = ID shown. Rule: issued → ID shown.
2. (B) yahi hai ✔.
3. (A) converse (ID → issued) ✘. (D) inverse ✘. (C) rule ke ulta ✘.
4. Answer: **(B)**.

**Galti kahan hoti hai:** (A) — ID ko sufficient maan lena. ID zaroori hai, par ho sakta hai book available hi na ho.

**Example 2 (MCQ, 1 mark, easy):** Statements: All coders are thinkers. No thinker is lazy.
Conclusions: I. No coder is lazy. II. Some lazy people are coders.
(A) Only I follows (B) Only II follows (C) Both follow (D) Neither follows

**Soch:** All + No → Venn.

**Solution:**
1. Coders circle, thinkers circle ke andar.
2. Lazy circle, thinkers se bilkul alag → coders se bhi alag.
3. I: No coder is lazy ✔ (har drawing me).
4. II: Some lazy are coders — lazy aur coders me overlap ho hi nahi sakta ✘.
5. Answer: **(A)**.

**Galti kahan hoti hai:** "Neither" chunna kyunki I direct statement nahi hai — par woh do statements se zaroor nikalta hai.

**Example 3 (MSQ, 2 marks, medium):** Six friends P, Q, R, S, T, U sit in a row facing north. R is at the left end. T is third from the right. P sits immediately to the right of R. U is not adjacent to T. Q sits somewhere to the right of S. Which statements are correct? (Select all that apply.)
(A) S sits between P and T.
(B) Q is second from the right.
(C) U is immediately to the right of T.
(D) P is third from the left.

**Soch:** Seating → seats 1–6, absolute clues pehle.

**Solution:**
1. R = 1 (left end). P = 2 (immediately right of R).
2. T third from right → $6 - 3 + 1 = 4$.
3. Khali seats: 3, 5, 6 for Q, S, U.
4. U, T (4) ke paas nahi → U ≠ 3, U ≠ 5 → U = 6.
5. Q, S ke right me → S = 3, Q = 5.
6. Arrangement: **R P S T Q U**.
7. (A) S = 3, P = 2, T = 4 ✔. (B) Q = 5 = second from right ✔. (C) Seat 5 par Q hai ✘. (D) P = 2 ✘.
8. Answer: **(A) and (B)**.

**Galti kahan hoti hai:** T ko seat 3 rakhna ("third" ko left se ginna). Tab poora arrangement badal jaata hai.

**Example 4 (NAT, 1 mark, medium):** Find the next term: 3, 10, 29, 66, 127, ?

**Soch:** Differences 7, 19, 37, 61 — badh rahe hain, cubes ke paas lagte hain.

**Solution:**
1. Cubes: 1, 8, 27, 64, 125. Har term = cube + 2.
2. Agla: $6^3 + 2 = 216 + 2 = $ **218**.
3. Check with differences: 7, 19, 37, 61, next 91 (second differences 12, 18, 24, 30). $127 + 91 = 218$ ✔.

**Galti kahan hoti hai:** Last difference 61 repeat karna → 188. Ya second difference 24 repeat karna → $127 + 85 = 212$.

**Example 5 (MCQ, 2 marks, hard):** What is the value of $x$?
I. $x^2 - 5x + 6 = 0$  II. $x$ is a prime number.
(A) I alone is sufficient (B) II alone is sufficient (C) Both together are sufficient, neither alone (D) Not sufficient even together

**Soch:** Data sufficiency → har step me possible values list karo.

**Solution:**
1. I: $(x - 2)(x - 3) = 0$ → $x = 2$ ya $3$ ✘.
2. II: infinite primes ✘.
3. Saath: 2 aur 3 **dono** prime hain → abhi bhi do values ✘.
4. Answer: **(D)**.

**Galti kahan hoti hai:** (C) — lagta hai "prime" ek root hata dega. Har root check karo; dono prime hain.

**Example 6 (NAT, 2 marks, hard):** A woman walks 6 km east, turns left and walks 10 km, turns left again and walks 12 km, then turns left and walks 2 km. How far (in km) is she from the starting point?

**Soch:** Directions → coordinates.

**Solution:**
1. Start (0, 0). 6 km east → (6, 0).
2. Left from east = north. 10 km → (6, 10).
3. Left from north = west. 12 km → (−6, 10).
4. Left from west = south. 2 km → (−6, 8).
5. Doori $= \sqrt{36 + 64} = $ **10**. (Direction: north-west.)

**Galti kahan hoti hai:** Left turn ko right samajhna (east ke baad south) → bilkul alag point. Ya 6 + 10 + 12 + 2 = 30 jodna.

## Confusions clear karo

**Q:** "Only if" aur "if" me farak?
**A:** "A if B" = $B \to A$. "A only if B" = $A \to B$. "only if" ke baad wali cheez **zaroori** condition hai.

**Q:** Syllogism me "possibility" wale conclusions ("Some A may be C")?
**A:** "May / can be" conclusions tab follow karte hain jab koi drawing aisi ho jisme woh sach ho aur statements use **mana na karein**. GATE me usually "must follow" hi poocha jaata hai — wording dekho.

**Q:** "All A are B" se "Some A are B" nikalta hai?
**A:** Haan (maan kar ki A khaali nahi hai). Aur usse "Some B are A" bhi.

**Q:** Circular seating me left/right kaise?
**A:** Agar sab centre ki taraf dekh rahe hain, toh kisi ka right = anticlockwise direction (upar se dekhne par). Ek baar ek person ko fix karke uske hisaab se banao, phir saare clues usi convention se.

**Q:** Data sufficiency me answer bhi nikalna padega?
**A:** Nahi. Sirf itna dekho ki value unique hai ya nahi. Isse time bachta hai.

**Q:** Letter series me Z ke baad?
**A:** Wrap: Z = 26, agla A = 27 − 26 = 1. Ulta jaate hue A se pehle Z (0 → 26).

## Khud try karo

**1.** *Unless the fee is paid, the result will be withheld.* The result was not withheld. What follows?

<details><summary>Answer dekho</summary>

Rewrite: $\neg\text{paid} \to \text{withheld}$. Contrapositive: $\neg\text{withheld} \to \text{paid}$. Result withheld nahi hua → **fee paid thi**.

</details>

**2.** Find the next letter: C, F, J, O, U, ?

<details><summary>Answer dekho</summary>

Positions 3, 6, 10, 15, 21. Gaps 3, 4, 5, 6 → next 7. $21 + 7 = 28 → 28 - 26 = 2$ = **B**.

</details>

**3.** Is $x > y$? I. $x - y = 3$. II. $x^2 > y^2$.

<details><summary>Answer dekho</summary>

I: $x - y = 3 > 0$ → $x > y$ ✔ **I alone sufficient**. II: $x = -5, y = 1$ → $x^2 > y^2$ par $x < y$; $x = 5, y = 1$ → $x > y$. Do answers → II alone ✘.

</details>

**4.** In a queue, Meena is 7th from the front and 18th from the back. How many people are in the queue?

<details><summary>Answer dekho</summary>

Meena ke aage 6 log, peeche 17 log, aur khud Meena. Total $= 6 + 17 + 1 = 24$. Formula: front rank + back rank − 1 $= 7 + 18 - 1 = $ **24**. (25 likhna = Meena ko do baar ginna.)

</details>

## Ek page me

- $P \to Q$ ≡ sirf contrapositive $\neg Q \to \neg P$; converse aur inverse follow nahi karte.
- "A unless B" = $\neg B \to A$; "Not A unless B" = $A \to B$; "A only if B" = $A \to B$.
- Necessary condition ≠ sufficient condition.
- Syllogism: Venn banao; conclusion tabhi follow jab **har** drawing me sach ho.
- Some A are B ⇔ Some B are A; No A is B ⇔ No B is A; All A are B ⇏ All B are A.
- No A is B + Some C are A ⇒ Some C are not B.
- Ranking: sab clues ">" me likh kar ek chain banao.
- Seating: seats 1…n left se; absolute clues pehle; k-th from right = $n - k + 1$; facing south → left/right ulte.
- Series: differences, ratios, alternate terms, $n^2 / n^3 \pm c$, factorials; letters A = 1 … Z = 26, wrap −26.
- Data sufficiency: I alone, II alone, together; do values bachi = not sufficient; negative roots mat bhoolo.
- Directions: (x, y) track karo; doori $= \sqrt{x^2 + y^2}$, path lengths mat jodo.

Revision ke liye **Short note** tab dekho.
