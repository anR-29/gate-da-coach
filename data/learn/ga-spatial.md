# Spatial and figure reasoning

> **Time:** ~35 min · **Pehle aana chahiye:** kuch nahi (graph paper wala (x, y) idea aur $\binom{n}{2}$ madad karega) · **Day:** GA rotation me (har din ke page pe us din ka GA topic likha hota hai)

## Ye topic kyun?

GATE GA me ab har paper me 1–2 "figure" wale questions aate hain: kaagaz mod kar chhed (hole) karna, shape ko ghumana (rotation) ya mirror image, cube ka net ya dice, map colouring, triangles/squares ginna, aur cube ko kaatne par kaunsi shape banegi. 1-mark aur 2-mark dono. Ye questions "imagination" jaise lagte hain, par har ek ka ek **mechanical rule** hai — reflection, coordinates ka swap, formula se ginti. Ye lesson wahi rules deta hai taaki tum dimaag me ghumane ki jagah kaagaz par check kar sako.

## Picture se samjho

**Paper folding:** Kaagaz ko beech se modo aur chhed karo. Kholne par chhed crease (mod ki line) ke doosri taraf **reflect** hota hai — jaise aaine me.

<figure class="fig">
<svg viewBox="0 0 520 170" xmlns="http://www.w3.org/2000/svg" font-size="12">
<rect x="20" y="40" width="100" height="100" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="70" y1="40" x2="70" y2="140" stroke="currentColor" stroke-dasharray="5 4"/>
<path d="M40 30 Q70 10 100 30" fill="none" style="stroke:var(--info)" stroke-width="2"/>
<polygon points="100,30 90,27 95,20" style="fill:var(--info)"/>
<text x="70" y="160" text-anchor="middle" fill="currentColor">1. left ko right par modo</text>
<line x1="135" y1="90" x2="175" y2="90" stroke="currentColor"/>
<polygon points="175,85 185,90 175,95" fill="currentColor"/>
<rect x="200" y="40" width="50" height="100" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="200" y1="40" x2="200" y2="140" stroke="currentColor" stroke-dasharray="5 4" stroke-width="2"/>
<circle cx="215" cy="70" r="5" style="fill:var(--mark)"/>
<text x="225" y="160" text-anchor="middle" fill="currentColor">2. chhed (crease se 15)</text>
<line x1="265" y1="90" x2="305" y2="90" stroke="currentColor"/>
<polygon points="305,85 315,90 305,95" fill="currentColor"/>
<rect x="340" y="40" width="100" height="100" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="390" y1="40" x2="390" y2="140" stroke="currentColor" stroke-dasharray="5 4"/>
<circle cx="405" cy="70" r="5" style="fill:var(--mark)"/>
<circle cx="375" cy="70" r="5" style="fill:var(--mark)"/>
<text x="390" y="160" text-anchor="middle" fill="currentColor">3. kholo: do chhed</text>
<text x="458" y="74" style="fill:var(--muted)">same</text>
<text x="458" y="88" style="fill:var(--muted)">height,</text>
<text x="458" y="102" style="fill:var(--muted)">mirror</text>
</svg>
<figcaption>Chhed crease se jitni doori par tha, kholne par crease ke doosri taraf utni hi doori par naya chhed. Height same rehti hai.</figcaption>
</figure>

Dhyan do: chhed **reflect** hua hai, khisak (translate) nahi. Agar ek aur fold hota (upar se neeche), toh har chhed fir se reflect hota → 4 chhed. Har fold chhedon ki ginti ko double kar sakta hai: $k$ folds → ek punch se $2^k$ chhed tak.

**Rotation vs mirror:** Ek "L" shape ko 3 × 3 grid par dekho. Ek **khaas cell** (yahan L ka paon, highlighted) ko follow karo.

<figure class="fig">
<svg viewBox="0 0 520 170" xmlns="http://www.w3.org/2000/svg" font-size="12">
<path d="M20 40h90v90h-90zM50 40v90M80 40v90M20 70h90M20 100h90" fill="none" style="stroke:var(--muted)"/>
<rect x="20" y="40" width="30" height="30" style="fill:var(--info);opacity:0.6"/>
<rect x="20" y="70" width="30" height="30" style="fill:var(--info);opacity:0.6"/>
<rect x="20" y="100" width="30" height="30" style="fill:var(--info);opacity:0.6"/>
<rect x="50" y="100" width="30" height="30" style="fill:var(--mark)"/>
<text x="65" y="155" text-anchor="middle" fill="currentColor">Original</text>
<path d="M200 40h90v90h-90zM230 40v90M260 40v90M200 70h90M200 100h90" fill="none" style="stroke:var(--muted)"/>
<rect x="200" y="40" width="30" height="30" style="fill:var(--info);opacity:0.6"/>
<rect x="230" y="40" width="30" height="30" style="fill:var(--info);opacity:0.6"/>
<rect x="260" y="40" width="30" height="30" style="fill:var(--info);opacity:0.6"/>
<rect x="200" y="70" width="30" height="30" style="fill:var(--mark)"/>
<text x="245" y="155" text-anchor="middle" fill="currentColor">90° clockwise</text>
<path d="M380 40h90v90h-90zM410 40v90M440 40v90M380 70h90M380 100h90" fill="none" style="stroke:var(--muted)"/>
<rect x="440" y="40" width="30" height="30" style="fill:var(--info);opacity:0.6"/>
<rect x="440" y="70" width="30" height="30" style="fill:var(--info);opacity:0.6"/>
<rect x="440" y="100" width="30" height="30" style="fill:var(--info);opacity:0.6"/>
<rect x="410" y="100" width="30" height="30" style="fill:var(--mark)"/>
<text x="425" y="155" text-anchor="middle" fill="currentColor">Vertical mirror</text>
<text x="155" y="90" text-anchor="middle" fill="currentColor">→</text>
<text x="335" y="90" text-anchor="middle" style="fill:var(--muted)">vs</text>
<text x="260" y="20" text-anchor="middle" style="fill:var(--muted)">left column (upar se neeche) → top row (right se left)</text>
</svg>
<figcaption>Rotation me khada bar leta ho jaata hai (rows ↔ columns). Mirror me bar khada hi rehta hai, sirf left-right palat jaata hai.</figcaption>
</figure>

Original me bar left column me khada hai aur paon neeche-right ki taraf. 90° clockwise ghumane par bar **top row** me let gaya aur paon neeche ki taraf aa gaya. Mirror me bar abhi bhi khada hai, bas right column me, aur paon left ki taraf. Agar kisi option me bar khada hai, toh woh rotation ho hi nahi sakta — turant kaat do.

**Cube net:** Chhe squares ka flat kaagaz jo mod kar cube banta hai.

<figure class="fig">
<svg viewBox="0 0 520 170" xmlns="http://www.w3.org/2000/svg" font-size="16">
<rect x="100" y="10" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="60" y="50" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="100" y="50" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="140" y="50" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="180" y="50" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="100" y="90" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="120" y="36" text-anchor="middle" fill="currentColor">5</text>
<text x="80" y="76" text-anchor="middle" fill="currentColor">1</text>
<text x="120" y="76" text-anchor="middle" fill="currentColor">2</text>
<text x="160" y="76" text-anchor="middle" fill="currentColor">3</text>
<text x="200" y="76" text-anchor="middle" fill="currentColor">4</text>
<text x="120" y="116" text-anchor="middle" fill="currentColor">6</text>
<text x="140" y="155" text-anchor="middle" style="fill:var(--good)" font-size="13">Opposite: 1–3, 2–4, 5–6</text>
<rect x="320" y="30" width="30" height="30" style="fill:var(--bad);opacity:0.35;stroke:var(--bad)"/>
<rect x="350" y="30" width="30" height="30" style="fill:var(--bad);opacity:0.35;stroke:var(--bad)"/>
<rect x="320" y="60" width="30" height="30" style="fill:var(--bad);opacity:0.35;stroke:var(--bad)"/>
<rect x="350" y="60" width="30" height="30" style="fill:var(--bad);opacity:0.35;stroke:var(--bad)"/>
<rect x="380" y="60" width="30" height="30" fill="none" stroke="currentColor"/>
<rect x="410" y="60" width="30" height="30" fill="none" stroke="currentColor"/>
<text x="380" y="125" text-anchor="middle" style="fill:var(--bad)" font-size="13">2 × 2 block → cube nahi banega</text>
</svg>
<figcaption>Left: valid net. Ek seedhi line me ek chhod kar wale squares opposite hote hain. Right: 2 × 2 block wala net fold nahi hota (chaar squares ek kone par mil kar flat reh jaate hain).</figcaption>
</figure>

Row 1-2-3-4 me: 1 aur 3 ke beech ek square (2) hai → 1 opposite 3. Isi tarah 2 opposite 4. Column 5-2-6 me 5 opposite 6. Sabse **door** wala square opposite nahi hota (1 aur 4 door hain par adjacent bante hain, kyunki row ghoom kar band hoti hai).

## Concept step-by-step

### 1. Map colouring

**Idea:** Jo do regions ek **line** share karte hain (sirf ek point nahi), unko alag colour chahiye. Minimum kitne colours?

**Method:** (1) Har region ke adjacent regions ki list banao (sirf shared boundary line). (2) Ring dhoondo — regions jo ek gol chain me ek doosre ko chhoote hain. (3) Rule:
- Ring of **even** length → 2 colours kaafi (A, B, A, B, …).
- Ring of **odd** length → 3 colours.
- Ek region (hub) jo poori ring ko chhoota hai → +1 colour.

**Kyun odd ring me 3:** Do colours alternate karo: 1st A, 2nd B, 3rd A, … Odd ring me last region bhi A milta hai, par woh 1st (A) ko chhoota hai — clash. Isliye teesra colour.

**Example:** 5 regions ki ring + beech me ek circle jo sabko chhoota hai: ring (odd) → 3, hub → **4**. Agar ring 6 ki hoti → 2 + 1 = **3**.

<figure class="fig">
<svg viewBox="0 0 460 170" xmlns="http://www.w3.org/2000/svg" font-size="13">
<path d="M115 12A60 60 0 0 1 167 42L135.8 60A24 24 0 0 0 115 48ZM167 102A60 60 0 0 1 115 132L115 96A24 24 0 0 0 135.8 84ZM63 102A60 60 0 0 1 63 42L94.2 60A24 24 0 0 0 94.2 84Z" style="fill:var(--info);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<path d="M167 42A60 60 0 0 1 167 102L135.8 84A24 24 0 0 0 135.8 60ZM115 132A60 60 0 0 1 63 102L94.2 84A24 24 0 0 0 115 96ZM63 42A60 60 0 0 1 115 12L115 48A24 24 0 0 0 94.2 60Z" style="fill:var(--good);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<circle cx="115" cy="72" r="24" style="fill:var(--mark);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<text x="136" y="40.1" text-anchor="middle" fill="currentColor">1</text>
<text x="157" y="76.5" text-anchor="middle" fill="currentColor">2</text>
<text x="136" y="112.9" text-anchor="middle" fill="currentColor">1</text>
<text x="94" y="112.9" text-anchor="middle" fill="currentColor">2</text>
<text x="73" y="76.5" text-anchor="middle" fill="currentColor">1</text>
<text x="94" y="40.1" text-anchor="middle" fill="currentColor">2</text>
<text x="115" y="76.5" text-anchor="middle" fill="currentColor">3</text>
<text x="115" y="160" text-anchor="middle" fill="currentColor">6 ki ring: 2 + hub 1 = 3</text>
<path d="M345 12A60 60 0 0 1 402.1 53.5L367.8 64.6A24 24 0 0 0 345 48ZM380.3 120.5A60 60 0 0 1 309.7 120.5L330.9 91.4A24 24 0 0 0 359.1 91.4Z" style="fill:var(--info);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<path d="M402.1 53.5A60 60 0 0 1 380.3 120.5L359.1 91.4A24 24 0 0 0 367.8 64.6ZM309.7 120.5A60 60 0 0 1 287.9 53.5L322.2 64.6A24 24 0 0 0 330.9 91.4Z" style="fill:var(--good);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<path d="M287.9 53.5A60 60 0 0 1 345 12L345 48A24 24 0 0 0 322.2 64.6Z" style="fill:var(--mark);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<circle cx="345" cy="72" r="24" style="fill:var(--bad);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<text x="369.7" y="42.5" text-anchor="middle" fill="currentColor">1</text>
<text x="384.9" y="89.5" text-anchor="middle" fill="currentColor">2</text>
<text x="345" y="118.5" text-anchor="middle" fill="currentColor">1</text>
<text x="305.1" y="89.5" text-anchor="middle" fill="currentColor">2</text>
<text x="320.3" y="42.5" text-anchor="middle" fill="currentColor">3</text>
<text x="345" y="76.5" text-anchor="middle" fill="currentColor">4</text>
<text x="345" y="160" text-anchor="middle" fill="currentColor">5 ki ring: 3 + hub 1 = 4</text>
</svg>
<figcaption>Number = colour. Even ring (6) me 1, 2 baari-baari se chal jaate hain. Odd ring (5) me aakhri region dono padosiyon se takrata hai, isliye colour 3. Hub sabko chhoota hai, uska colour alag: +1.</figcaption>
</figure>

**Dhyan do:** Diagonal regions jo sirf ek kone (point) par milte hain, adjacent **nahi** hain — woh same colour le sakte hain.

### 2. Cube nets

**Rule:**
- Net me edge share karne wale squares cube par **adjacent** hote hain.
- Seedhi line (row ya column) me **ek chhod kar** wale squares **opposite** hote hain.
- Net me **2 × 2 block** ho, ya **5 ya zyada** squares ek line me hon → cube nahi banta.

**Kyun 5 in a row nahi:** Ek line ke 4 squares cube ke 4 side faces ki ring bana dete hain; 5th square pehle wale par overlap karega.

**Example:** Upar wala cross net: 1↔3, 2↔4, 5↔6.

<figure class="fig">
<svg viewBox="0 0 440 148" xmlns="http://www.w3.org/2000/svg" font-size="13">
<rect x="30" y="48" width="34" height="34" style="fill:var(--info);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<rect x="64" y="48" width="34" height="34" style="fill:var(--good);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<rect x="98" y="48" width="34" height="34" style="fill:var(--info);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<rect x="132" y="48" width="34" height="34" style="fill:var(--good);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<rect x="64" y="14" width="34" height="34" style="fill:var(--mark);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<rect x="64" y="82" width="34" height="34" style="fill:var(--mark);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<text x="47" y="71" text-anchor="middle" fill="currentColor" font-size="16">1</text>
<text x="81" y="71" text-anchor="middle" fill="currentColor" font-size="16">2</text>
<text x="115" y="71" text-anchor="middle" fill="currentColor" font-size="16">3</text>
<text x="149" y="71" text-anchor="middle" fill="currentColor" font-size="16">4</text>
<text x="81" y="37" text-anchor="middle" fill="currentColor" font-size="16">5</text>
<text x="81" y="105" text-anchor="middle" fill="currentColor" font-size="16">6</text>
<text x="98" y="138" text-anchor="middle" fill="currentColor">same colour = opposite</text>
<rect x="255" y="24" width="26" height="26" style="fill:var(--bad);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<text x="268" y="42" text-anchor="middle" fill="currentColor">1</text>
<rect x="281" y="24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="294" y="42" text-anchor="middle" fill="currentColor">2</text>
<rect x="307" y="24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="320" y="42" text-anchor="middle" fill="currentColor">3</text>
<rect x="333" y="24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="346" y="42" text-anchor="middle" fill="currentColor">4</text>
<rect x="359" y="24" width="26" height="26" style="fill:var(--bad);fill-opacity:0.35" stroke="currentColor" stroke-width="1.5"/>
<text x="372" y="42" text-anchor="middle" fill="currentColor">5</text>
<rect x="281" y="50" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="320" y="100" text-anchor="middle" fill="currentColor" font-size="12">4 squares = side faces ki ring</text>
<text x="320" y="118" text-anchor="middle" style="fill:var(--bad)" font-size="12">5th wala 1st par chadhega ✘</text>
</svg>
<figcaption>Left: ek line me ek chhod kar wale squares opposite hain (1–3, 2–4, 5–6), same colour se dikhaye. Right: 5 squares ek line me ho toh 5th wala 1st ke upar aa jaata hai, cube nahi banta.</figcaption>
</figure>

**Dhyan do:** "Sabse door wala opposite" galat hai. Alternate rule use karo.

### 3. Dice views

**Idea:** Do views me **top face same** ho, toh die sirf vertical axis par ghooma hai. Tab chaar side faces ek **ring** banate hain.

**Method:** Har view se "front → right" ka order padho. Ring me jodo. Ring me do step door wale faces opposite.

**Example:** View 1: top 1, front 2, right 3. View 2: top 1, front 3, right 6. Ring: 2 → 3 → 6 → ? Toh 2 aur 6 do step door → **2 opposite 6**.

<figure class="fig">
<svg viewBox="0 0 480 130" xmlns="http://www.w3.org/2000/svg" font-size="13">
<path d="M20 45h50v50h-50zM20 45l20-20h50l-20 20M70 95l20-20V25" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="55" y="40" text-anchor="middle" style="fill:var(--muted)" font-size="16">1</text>
<text x="45" y="76" text-anchor="middle" style="fill:var(--mark)" font-size="16">2</text>
<text x="80" y="65" text-anchor="middle" style="fill:var(--info)" font-size="16">3</text>
<text x="55" y="115" text-anchor="middle" fill="currentColor" font-size="12">View 1</text>
<path d="M130 45h50v50h-50zM130 45l20-20h50l-20 20M180 95l20-20V25" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="165" y="40" text-anchor="middle" style="fill:var(--muted)" font-size="16">1</text>
<text x="155" y="76" text-anchor="middle" style="fill:var(--info)" font-size="16">3</text>
<text x="190" y="65" text-anchor="middle" style="fill:var(--mark)" font-size="16">6</text>
<text x="165" y="115" text-anchor="middle" fill="currentColor" font-size="12">View 2</text>
<line x1="222" y1="62" x2="240" y2="62" stroke="currentColor" stroke-width="2"/>
<polygon points="240,57 250,62 240,67" fill="currentColor"/>
<rect x="262" y="42" width="40" height="36" rx="5" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)" stroke-width="2"/>
<text x="282" y="66" text-anchor="middle" fill="currentColor" font-size="16">2</text>
<text x="309" y="65" text-anchor="middle" fill="currentColor">→</text>
<rect x="316" y="42" width="40" height="36" rx="5" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="336" y="66" text-anchor="middle" fill="currentColor" font-size="16">3</text>
<text x="363" y="65" text-anchor="middle" fill="currentColor">→</text>
<rect x="370" y="42" width="40" height="36" rx="5" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)" stroke-width="2"/>
<text x="390" y="66" text-anchor="middle" fill="currentColor" font-size="16">6</text>
<text x="417" y="65" text-anchor="middle" fill="currentColor">→</text>
<rect x="424" y="42" width="40" height="36" rx="5" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="444" y="66" text-anchor="middle" fill="currentColor" font-size="16">?</text>
<path d="M282 40Q336 12 390 40" fill="none" style="stroke:var(--mark)" stroke-width="2"/>
<text x="336" y="14" text-anchor="middle" style="fill:var(--mark)">do step door = opposite</text>
<text x="363" y="100" text-anchor="middle" fill="currentColor" font-size="12">top same → side faces ki ring</text>
<text x="363" y="120" text-anchor="middle" style="fill:var(--mark)" font-size="14">2 opposite 6</text>
</svg>
<figcaption>Dono views me top 1 hai. Front → right padho: 2 → 3, phir 3 → 6. Ring 2 → 3 → 6 → ? ban gayi; ring me do step door wale faces (2 aur 6) opposite hain.</figcaption>
</figure>

**Dhyan do:** "Opposite faces ka sum 7" sirf standard die par hota hai. Question me "not a standard die" ho toh ye rule bilkul mat lagao.

### 4. Paper folding and punching

**Rule:** Kholte waqt folds ko **ulte order** me kholo (aakhri fold pehle). Har kholne par har chhed crease ke across reflect hota hai: crease se same doori, doosri taraf. $k$ folds → ek punch se max $2^k$ chhed.

**Example:** Square ko left-onto-right modo (crease beech me, vertical), phir top-onto-bottom (crease horizontal). Ek chhed karo. Pehle horizontal fold kholo → 2 chhed (upar-neeche mirror). Phir vertical kholo → 4 chhed, chaaron quadrant me ek-ek, symmetric.

<figure class="fig">
<svg viewBox="0 0 480 140" xmlns="http://www.w3.org/2000/svg" font-size="13">
<rect x="35" y="20" width="90" height="90" fill="none" style="stroke:var(--muted)" stroke-dasharray="3 4"/>
<rect x="80" y="65" width="45" height="45" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="98" cy="92" r="5" style="fill:var(--mark)"/>
<text x="80" y="130" text-anchor="middle" fill="currentColor" font-size="12">1. do fold, 1 punch</text>
<line x1="139" y1="65" x2="173" y2="65" stroke="currentColor"/>
<polygon points="173,60 183,65 173,70" fill="currentColor"/>
<rect x="195" y="20" width="90" height="90" fill="none" style="stroke:var(--muted)" stroke-dasharray="3 4"/>
<rect x="240" y="20" width="45" height="90" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="240" y1="65" x2="285" y2="65" stroke="currentColor" stroke-dasharray="5 4"/>
<circle cx="258" cy="92" r="5" style="fill:var(--mark)"/>
<circle cx="258" cy="38" r="5" style="fill:var(--info)"/>
<text x="240" y="130" text-anchor="middle" fill="currentColor" font-size="12">2. upar kholo: 2</text>
<line x1="299" y1="65" x2="333" y2="65" stroke="currentColor"/>
<polygon points="333,60 343,65 333,70" fill="currentColor"/>
<rect x="355" y="20" width="90" height="90" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="355" y1="65" x2="445" y2="65" stroke="currentColor" stroke-dasharray="5 4"/>
<line x1="400" y1="20" x2="400" y2="110" stroke="currentColor" stroke-dasharray="5 4"/>
<circle cx="418" cy="92" r="5" style="fill:var(--mark)"/>
<circle cx="418" cy="38" r="5" style="fill:var(--info)"/>
<circle cx="382" cy="92" r="5" style="fill:var(--info)"/>
<circle cx="382" cy="38" r="5" style="fill:var(--info)"/>
<text x="400" y="130" text-anchor="middle" fill="currentColor" font-size="12">3. left kholo: 4</text>
</svg>
<figcaption>Orange = asli punch, blue = reflection se bane chhed. Aakhri fold pehle kholo: chhed horizontal crease ke paar reflect hua (2). Phir pehla fold kholo: dono chhed vertical crease ke paar reflect hue (4).</figcaption>
</figure>

**Diagonal fold:** Bottom-left aadha top-right par moda (crease = diagonal). Chhed $(a, b)$ par ho toh doosra chhed $(b, a)$ par — diagonal ke across reflection x aur y ko swap karta hai.

**Dhyan do:** Chhed ko seedha "khiska" dena (translate) galat hai; reflection me crease se doori same, direction ulti.

### 5. Rotation on a grid

**Setup:** Grid ke cells $(x, y)$: $x$ = column number left se, $y$ = row number **upar** se, dono 0 se $m$ tak (3 × 3 grid me $m = 2$).

**Formula (90° clockwise):** $(x, y) \to (m - y,\ x)$.

**Kyun:** Clockwise me top row (y = 0) right column (x = m) ban jaati hai: $(x, 0) \to (m, x)$ ✔. Top-left corner $(0,0) \to (m, 0)$ = top-right ✔.

**Example:** L shape: $(0,0), (0,1), (0,2), (1,2)$. Rotate: $(2,0), (1,0), (0,0), (0,1)$ — upar wali figure ka beech wala grid.

<figure class="fig">
<svg viewBox="0 0 460 154" xmlns="http://www.w3.org/2000/svg" font-size="13">
<path d="M50 42h84v84h-84zM78 42v84M106 42v84M50 70h84M50 98h84" fill="none" style="stroke:var(--muted)"/>
<rect x="50" y="42" width="28" height="28" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="50" y="70" width="28" height="28" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="50" y="98" width="28" height="28" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="78" y="98" width="28" height="28" style="fill:var(--mark)" stroke="none"/>
<text x="64" y="36" text-anchor="middle" style="fill:var(--muted)" font-size="11">0</text>
<text x="41" y="60" text-anchor="middle" style="fill:var(--muted)" font-size="11">0</text>
<text x="92" y="36" text-anchor="middle" style="fill:var(--muted)" font-size="11">1</text>
<text x="41" y="88" text-anchor="middle" style="fill:var(--muted)" font-size="11">1</text>
<text x="120" y="36" text-anchor="middle" style="fill:var(--muted)" font-size="11">2</text>
<text x="41" y="116" text-anchor="middle" style="fill:var(--muted)" font-size="11">2</text>
<path d="M220 42h84v84h-84zM248 42v84M276 42v84M220 70h84M220 98h84" fill="none" style="stroke:var(--muted)"/>
<rect x="276" y="42" width="28" height="28" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="248" y="42" width="28" height="28" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="220" y="42" width="28" height="28" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="220" y="70" width="28" height="28" style="fill:var(--mark)" stroke="none"/>
<text x="234" y="36" text-anchor="middle" style="fill:var(--muted)" font-size="11">0</text>
<text x="211" y="60" text-anchor="middle" style="fill:var(--muted)" font-size="11">0</text>
<text x="262" y="36" text-anchor="middle" style="fill:var(--muted)" font-size="11">1</text>
<text x="211" y="88" text-anchor="middle" style="fill:var(--muted)" font-size="11">1</text>
<text x="290" y="36" text-anchor="middle" style="fill:var(--muted)" font-size="11">2</text>
<text x="211" y="116" text-anchor="middle" style="fill:var(--muted)" font-size="11">2</text>
<text x="92" y="20" text-anchor="middle" style="fill:var(--muted)" font-size="11">x →</text>
<text x="22" y="88" text-anchor="middle" style="fill:var(--muted)" font-size="11">y ↓</text>
<text x="172" y="72" text-anchor="middle" fill="currentColor" font-size="12">90° CW</text>
<text x="172" y="92" text-anchor="middle" fill="currentColor" font-size="18">→</text>
<text x="92" y="146" text-anchor="middle" fill="currentColor" font-size="12">Original</text>
<text x="262" y="146" text-anchor="middle" fill="currentColor" font-size="12">90° clockwise</text>
<text x="326" y="40" fill="currentColor">(x,y) → (2−y, x)</text>
<text x="326" y="64" style="fill:var(--info)">(0,0) → (2,0)</text>
<text x="326" y="82" style="fill:var(--info)">(0,1) → (1,0)</text>
<text x="326" y="100" style="fill:var(--info)">(0,2) → (0,0)</text>
<text x="326" y="118" style="fill:var(--mark)">(1,2) → (0,1)</text>
</svg>
<figcaption>Har cell par formula lagao (m = 2). Bar ka column x = 0 ghoom kar top row y = 0 ban gaya; orange paon (1,2) se (0,1) par aa gaya. x aur y ki jagah badli hai, yahi rotation ki pehchaan hai.</figcaption>
</figure>

**Dhyan do:** Rotation me x aur y **hamesha swap** hote hain. Agar tumhare answer me sirf x badla (y same), toh tumne mirror bana diya. 90° anticlockwise: $(x, y) \to (y,\ m - x)$; 180°: $(m - x,\ m - y)$.

### 6. Mirror and water images

**Formula:**
- Vertical mirror (left ya right me rakha): $(x, y) \to (m - x,\ y)$ — left-right palat, upar-neeche same.
- Water image (neeche paani): $(x, y) \to (x,\ m - y)$ — upar-neeche palat.

**Example:** L ka paon $(1, 2)$: vertical mirror → $(1, 2)$ (beech ka column, same); bar $(0, y) \to (2, y)$. Water image → bar $(0, 0..2)$ same column, paon $(1, 0)$ upar chala gaya.

<figure class="fig">
<svg viewBox="0 0 440 148" xmlns="http://www.w3.org/2000/svg" font-size="13">
<path d="M30 26h78v78h-78zM56 26v78M82 26v78M30 52h78M30 78h78" fill="none" style="stroke:var(--muted)"/>
<rect x="30" y="26" width="26" height="26" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="30" y="52" width="26" height="26" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="30" y="78" width="26" height="26" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="56" y="78" width="26" height="26" style="fill:var(--mark)" stroke="none"/>
<text x="69" y="124" text-anchor="middle" fill="currentColor" font-size="12">Original</text>
<path d="M181 26h78v78h-78zM207 26v78M233 26v78M181 52h78M181 78h78" fill="none" style="stroke:var(--muted)"/>
<rect x="233" y="26" width="26" height="26" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="233" y="52" width="26" height="26" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="233" y="78" width="26" height="26" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="207" y="78" width="26" height="26" style="fill:var(--mark)" stroke="none"/>
<text x="220" y="124" text-anchor="middle" fill="currentColor" font-size="12">Vertical mirror</text>
<text x="220" y="141" text-anchor="middle" style="fill:var(--muted)" font-size="12">(x,y) → (2−x, y)</text>
<path d="M332 26h78v78h-78zM358 26v78M384 26v78M332 52h78M332 78h78" fill="none" style="stroke:var(--muted)"/>
<rect x="332" y="78" width="26" height="26" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="332" y="52" width="26" height="26" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="332" y="26" width="26" height="26" style="fill:var(--info);fill-opacity:0.6" stroke="none"/>
<rect x="358" y="26" width="26" height="26" style="fill:var(--mark)" stroke="none"/>
<text x="371" y="124" text-anchor="middle" fill="currentColor" font-size="12">Water image</text>
<text x="371" y="141" text-anchor="middle" style="fill:var(--muted)" font-size="12">(x,y) → (x, 2−y)</text>
<line x1="144.5" y1="20" x2="144.5" y2="110" style="stroke:var(--info)" stroke-width="2" stroke-dasharray="5 4"/>
<text x="144.5" y="14" text-anchor="middle" style="fill:var(--info)" font-size="12">aaina</text>
<path d="M332 16q5-5 10 0t10 0t10 0t10 0t10 0t10 0" fill="none" style="stroke:var(--info)" stroke-width="2"/>
<text x="398" y="20" style="fill:var(--info)" font-size="12">paani</text>
</svg>
<figcaption>Vertical mirror: bar left column se right column me gaya, paon (1,2) wahi raha. Water image: bar wahi raha, paon neeche (1,2) se upar (1,0) chala gaya. Dono me bar khada hi hai, leta nahi.</figcaption>
</figure>

**Dhyan do:** Mirror kabhi orientation (khada/leta) nahi badalta; rotation badalta hai.

### 7. Mirror clock

**Rule:** Actual time $= 12{:}00 - \text{shown}$. Hours me ek "borrow" lagta hai, isliye **11:60 − shown** likho.

**Kyun:** Mirror left-right palat deta hai. Hand jo 12 se clockwise $\theta$ angle par hai, mirror me $360° - \theta$ par dikhta hai. $360° - \theta$ wala time = 12:00 se utna hi pehle.

**Example:** Mirror me 4:37 dikhe → $11{:}60 - 4{:}37 = 7{:}23$.

<figure class="fig">
<svg viewBox="0 0 460 148" xmlns="http://www.w3.org/2000/svg" font-size="13">
<circle cx="70" cy="70" r="50" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M70 27L70 20M91.5 32.8L95 26.7M107.2 48.5L113.3 45M113 70L120 70M107.2 91.5L113.3 95M91.5 107.2L95 113.3M70 113L70 120M48.5 107.2L45 113.3M32.8 91.5L26.7 95M27 70L20 70M32.8 48.5L26.7 45M48.5 32.8L45 26.7" fill="none" stroke="currentColor"/>
<text x="70" y="40" text-anchor="middle" style="fill:var(--muted)" font-size="11">12</text>
<line x1="70" y1="70" x2="87.2" y2="89.5" style="stroke:var(--mark)" stroke-width="4"/>
<line x1="70" y1="70" x2="43.2" y2="99.7" style="stroke:var(--info)" stroke-width="2"/>
<circle cx="70" cy="70" r="3" fill="currentColor"/>
<text x="70" y="140" text-anchor="middle" fill="currentColor">aaine me 4:37</text>
<circle cx="220" cy="70" r="50" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M220 27L220 20M241.5 32.8L245 26.7M257.2 48.5L263.3 45M263 70L270 70M257.2 91.5L263.3 95M241.5 107.2L245 113.3M220 113L220 120M198.5 107.2L195 113.3M182.8 91.5L176.7 95M177 70L170 70M182.8 48.5L176.7 45M198.5 32.8L195 26.7" fill="none" stroke="currentColor"/>
<text x="220" y="40" text-anchor="middle" style="fill:var(--muted)" font-size="11">12</text>
<line x1="220" y1="70" x2="202.8" y2="89.5" style="stroke:var(--mark)" stroke-width="4"/>
<line x1="220" y1="70" x2="246.8" y2="99.7" style="stroke:var(--info)" stroke-width="2"/>
<circle cx="220" cy="70" r="3" fill="currentColor"/>
<text x="220" y="140" text-anchor="middle" fill="currentColor">asli time 7:23</text>
<line x1="145" y1="20" x2="145" y2="124" style="stroke:var(--info)" stroke-width="2" stroke-dasharray="5 4"/>
<text x="145" y="14" text-anchor="middle" style="fill:var(--info)" font-size="12">aaina</text>
<text x="420" y="48" text-anchor="end" fill="currentColor" font-size="17">11:60</text>
<text x="420" y="72" text-anchor="end" fill="currentColor" font-size="17">− 4:37</text>
<line x1="340" y1="80" x2="424" y2="80" stroke="currentColor" stroke-width="1.5"/>
<text x="420" y="102" text-anchor="end" style="fill:var(--good)" font-size="17">= 7:23</text>
<text x="376" y="128" text-anchor="middle" style="fill:var(--muted)" font-size="12">12:00 ko 11:60 likho</text>
</svg>
<figcaption>Aaina har sui ko 12 ki line ke doosri taraf utne hi angle par dikhata hai (left-right palat). Isliye asli time = 11:60 − 4:37 = 7:23.</figcaption>
</figure>

**Dhyan do:** $12 - 4 = 8$, $60 - 37 = 23$ → "8:23" galat — ek ghanta borrow bhool gaye. Agar shown time 12:xx ho, toh 12 ko 0 maano: 12:20 dikhe → $11{:}60 - 0{:}20 = 11{:}40$.

### 8. Counting triangles (apex wali figure)

**Setup:** Ek apex (upar wala point) se $n$ lines neeche jaati hain (dono sides bhi gino), aur $k$ horizontal (parallel) lines unhe kaat-ti hain (base bhi gino).

**Formula:** Triangles $= k \cdot \binom{n}{2}$.

**Kyun:** Triangle ko teen sides chahiye jo teen alag points par milein. Do horizontal lines parallel hain — dono ek triangle me nahi aa sakti. Teen apex lines ek hi point (apex) par milti hain — triangle nahi. Toh har triangle = **2 apex lines + 1 horizontal**. Choices: $\binom{n}{2} \times k$.

**Example:** $n = 4$ apex lines, $k = 2$ horizontals → $2 \times 6 = 12$.

<figure class="fig">
<svg viewBox="0 0 464 160" xmlns="http://www.w3.org/2000/svg" font-size="13">
<polygon points="110,14 95,75 155,75" style="fill:var(--mark);fill-opacity:0.35" stroke="none"/>
<path d="M110 14L20 136M110 14L80 136M110 14L140 136M110 14L200 136" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M65 75H155M20 136H200" fill="none" style="stroke:var(--info)" stroke-width="2"/>
<text x="20" y="152" text-anchor="middle" fill="currentColor" font-size="12">1</text>
<text x="80" y="152" text-anchor="middle" fill="currentColor" font-size="12">2</text>
<text x="140" y="152" text-anchor="middle" fill="currentColor" font-size="12">3</text>
<text x="200" y="152" text-anchor="middle" fill="currentColor" font-size="12">4</text>
<text x="163" y="79" style="fill:var(--info)" font-size="12">h1</text>
<text x="208" y="140" style="fill:var(--info)" font-size="12">h2</text>
<text x="244" y="32" fill="currentColor">Har triangle =</text>
<text x="244" y="50" style="fill:var(--mark)">2 apex lines + 1 horizontal</text>
<text x="244" y="80" fill="currentColor">4 apex lines → 6 jode</text>
<text x="244" y="98" style="fill:var(--info)">2 horizontals (h1, h2)</text>
<text x="244" y="128" style="fill:var(--good)" font-size="15">Total = 2 × 6 = 12</text>
</svg>
<figcaption>Orange triangle = apex lines 2 aur 4 + horizontal h1. Aise hi 4 lines me se 2 chunne ke 6 tareeke, aur har jode ke saath h1 ya h2: 6 × 2 = 12 triangles.</figcaption>
</figure>

**Dhyan do:** Sides aur base ko ginna mat bhoolo — woh bhi apex lines / horizontals hain.

### 9. Counting squares in a grid

**Formula:** $m \times n$ grid (unit squares) me squares of all sizes $= \sum_{k \ge 1} (m - k + 1)(n - k + 1)$, jab tak dono factors positive hain.

**Kyun:** $k \times k$ square ka top-left kona horizontally $m - k + 1$ jagah aur vertically $n - k + 1$ jagah rakh sakte ho.

**Example:** 4 × 3: $k=1$: $4 \times 3 = 12$; $k=2$: $3 \times 2 = 6$; $k=3$: $2 \times 1 = 2$. Total **20**.

<figure class="fig">
<svg viewBox="0 0 420 134" xmlns="http://www.w3.org/2000/svg" font-size="13">
<path d="M25 12h88v66h-88zM47 12v66M69 12v66M91 12v66M25 34h88M25 56h88" fill="none" style="stroke:var(--muted)"/>
<rect x="25" y="12" width="22" height="22" style="fill:var(--mark);fill-opacity:0.25;stroke:var(--mark)" stroke-width="2"/>
<path d="M36 23h67M36 45h67M36 67h67" fill="none" style="stroke:var(--info)" stroke-width="7" stroke-linecap="round" stroke-dasharray="0.1 21.9"/>
<text x="69" y="98" text-anchor="middle" fill="currentColor">1×1: 4 × 3 = 12</text>
<path d="M166 12h88v66h-88zM188 12v66M210 12v66M232 12v66M166 34h88M166 56h88" fill="none" style="stroke:var(--muted)"/>
<rect x="166" y="12" width="44" height="44" style="fill:var(--mark);fill-opacity:0.25;stroke:var(--mark)" stroke-width="2"/>
<path d="M177 23h45M177 45h45" fill="none" style="stroke:var(--info)" stroke-width="7" stroke-linecap="round" stroke-dasharray="0.1 21.9"/>
<text x="210" y="98" text-anchor="middle" fill="currentColor">2×2: 3 × 2 = 6</text>
<path d="M307 12h88v66h-88zM329 12v66M351 12v66M373 12v66M307 34h88M307 56h88" fill="none" style="stroke:var(--muted)"/>
<rect x="307" y="12" width="66" height="66" style="fill:var(--mark);fill-opacity:0.25;stroke:var(--mark)" stroke-width="2"/>
<path d="M318 23h23" fill="none" style="stroke:var(--info)" stroke-width="7" stroke-linecap="round" stroke-dasharray="0.1 21.9"/>
<text x="351" y="98" text-anchor="middle" fill="currentColor">3×3: 2 × 1 = 2</text>
<text x="210" y="124" text-anchor="middle" style="fill:var(--good)" font-size="15">Total = 12 + 6 + 2 = 20</text>
</svg>
<figcaption>Orange = ek k × k square. Har blue dot ek jagah hai jahan us square ka top-left cell baith sakta hai. Dots gino: 12, 6, 2. Sab sizes jodo: 20.</figcaption>
</figure>

**Dhyan do:** Sirf unit squares (12) gin kar ruk jaana sabse common galti.

### 10. Cross-sections (solid ko kaatna)

**Rules:**
- Cube, face ke **parallel** cut → **square**.
- Cube ka ek **corner** kaato (us corner se jude teen corners se plane) → **equilateral triangle**. Kyun: teeno sides face diagonals hain, sab $a\sqrt2$.
- Cube, centre se, space diagonal ke **perpendicular** → **regular hexagon** (6 edges ke midpoints).
- Cylinder, axis ke perpendicular → circle; **tilted** cut jo sirf curved surface kaate → **ellipse**.

<figure class="fig">
<svg viewBox="0 0 520 142" xmlns="http://www.w3.org/2000/svg" font-size="13">
<path d="M22,92L42,72L88,72M42,72L42,26" fill="none" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<polygon points="22,69 68,69 88,49 42,49" style="fill:var(--info);fill-opacity:0.4;stroke:var(--info)" stroke-width="2"/>
<path d="M22,92L68,92L68,46L22,46L22,92M22,46L42,26L88,26L68,46M68,92L88,72L88,26" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="55" y="116" text-anchor="middle" fill="currentColor" font-size="12">parallel cut →</text>
<text x="55" y="133" text-anchor="middle" style="fill:var(--info)" font-size="12">square</text>
<path d="M160,92L180,72L226,72M180,72L180,26" fill="none" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<polygon points="160,46 226,26 206,92" style="fill:var(--mark);fill-opacity:0.4;stroke:var(--mark)" stroke-width="2"/>
<path d="M160,92L206,92L206,46L160,46L160,92M160,46L180,26L226,26L206,46M206,92L226,72L226,26" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="193" y="116" text-anchor="middle" fill="currentColor" font-size="12">corner cut →</text>
<text x="193" y="133" text-anchor="middle" style="fill:var(--mark)" font-size="12">equilateral triangle</text>
<path d="M366,92L346,72L300,72M346,72L346,26" fill="none" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<polygon points="356,82 366,69 343,46 310,36 300,49 323,72" style="fill:var(--good);fill-opacity:0.4;stroke:var(--good)" stroke-width="2"/>
<path d="M320,92L366,92L366,46L320,46L320,92M320,46L300,26L346,26L366,46M320,92L300,72L300,26" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="333" y="116" text-anchor="middle" fill="currentColor" font-size="12">diagonal ke ⟂ cut →</text>
<text x="333" y="133" text-anchor="middle" style="fill:var(--good)" font-size="12">regular hexagon</text>
<path d="M437 34V84A28 9 0 0 0 493 84V34" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M437 34A28 9 0 1 0 493 34A28 9 0 1 0 437 34Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M437 72A29.7 8 -19.7 1 0 493 52A29.7 8 -19.7 1 0 437 72Z" style="fill:var(--bad);fill-opacity:0.4;stroke:var(--bad)" stroke-width="2"/>
<text x="465" y="116" text-anchor="middle" fill="currentColor" font-size="12">tilted cut →</text>
<text x="465" y="133" text-anchor="middle" style="fill:var(--bad)" font-size="12">ellipse</text>
</svg>
<figcaption>Rangeen hissa = kati hui surface. Corner cut ki teeno sides face diagonals hain (sab barabar), isliye equilateral. Centre se, space diagonal ke perpendicular cut chhe edges ke midpoints se guzarta hai: hexagon.</figcaption>
</figure>

**Dhyan do:** Corner cut ko "right triangle" sochna galat — teeno sides barabar hain.

### 11. Pieces jodna (assembly)

**Method:** (1) Khaali jagah ka **area** (cells) gino; option ka area match hona chahiye. (2) Phir shape match karo — option ko **rotate** karke try karo. (3) Agar "not flipped" likha hai, toh mirror image wala piece **reject**.

<figure class="fig">
<svg viewBox="0 0 460 136" xmlns="http://www.w3.org/2000/svg" font-size="13">
<path d="M30 30h20v20h-20zM30 50h20v20h-20zM30 70h20v20h-20zM50 70h20v20h-20z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="50" y="18" text-anchor="middle" fill="currentColor" font-size="12">khaali jagah</text>
<text x="50" y="110" text-anchor="middle" fill="currentColor" font-size="12">4 cells</text>
<path d="M135 30h20v20h-20zM135 50h20v20h-20zM135 70h20v20h-20zM155 70h20v20h-20zM175 70h20v20h-20z" style="fill:var(--bad);fill-opacity:0.3;stroke:var(--bad)" stroke-width="1.5"/>
<text x="165" y="18" text-anchor="middle" fill="currentColor" font-size="12">(A)</text>
<text x="165" y="110" text-anchor="middle" style="fill:var(--bad)" font-size="12">5 cells ✘</text>
<text x="165" y="127" text-anchor="middle" style="fill:var(--muted)" font-size="12">area alag</text>
<path d="M245 40h20v20h-20zM265 40h20v20h-20zM285 40h20v20h-20zM245 60h20v20h-20z" style="fill:var(--good);fill-opacity:0.3;stroke:var(--good)" stroke-width="1.5"/>
<text x="275" y="18" text-anchor="middle" fill="currentColor" font-size="12">(B)</text>
<text x="275" y="110" text-anchor="middle" style="fill:var(--good)" font-size="12">4 cells ✔</text>
<text x="275" y="127" text-anchor="middle" style="fill:var(--muted)" font-size="12">ghumao → fit</text>
<path d="M380 30h20v20h-20zM380 50h20v20h-20zM380 70h20v20h-20zM360 70h20v20h-20z" style="fill:var(--bad);fill-opacity:0.3;stroke:var(--bad)" stroke-width="1.5"/>
<text x="380" y="18" text-anchor="middle" fill="currentColor" font-size="12">(C)</text>
<text x="380" y="110" text-anchor="middle" style="fill:var(--bad)" font-size="12">mirror piece ✘</text>
<text x="380" y="127" text-anchor="middle" style="fill:var(--muted)" font-size="12">flip mana ho toh</text>
</svg>
<figcaption>(A) area se hi kat gaya. (B) ko 90° ghumao toh khaali jagah me baith jaata hai. (C) us shape ka mirror hai: kitna bhi ghumao, bina palte fit nahi hoga.</figcaption>
</figure>

**Dhyan do:** Mirror piece area aur shape dono me "almost" fit lagta hai — flip allowed hai ya nahi, stem me dekho.

## Solved examples

**Example 1 (MCQ, 1 mark, easy):** A wall clock seen in a vertical mirror appears to show 3:48. What is the actual time?
(A) 9:12  (B) 8:12  (C) 8:48  (D) 9:48

**Soch:** Mirror clock → 11:60 − shown.

**Solution:**
1. $11{:}60 - 3{:}48$: minutes $60 - 48 = 12$, hours $11 - 3 = 8$.
2. Actual = **8:12** → **(B)**.

**Galti kahan hoti hai:** $12 - 3 = 9$, $60 - 48 = 12$ → 9:12 (A). Minutes ke liye ek ghanta borrow kiya tha, woh ghanta ghatana bhool gaye.

**Example 2 (MCQ, 1 mark, easy):** How many squares of any size are there in a 5 × 3 grid of unit squares?
(A) 15  (B) 23  (C) 26  (D) 30

**Soch:** Squares in grid → sum formula.

**Solution:**
1. $k = 1$: $5 \times 3 = 15$.
2. $k = 2$: $4 \times 2 = 8$.
3. $k = 3$: $3 \times 1 = 3$.
4. $k = 4$ possible nahi (height sirf 3).
5. Total $= 15 + 8 + 3 = 26$ → **(C)**.

**Galti kahan hoti hai:** 15 (sirf unit squares) ya 23 (3 × 3 wale bhool jaana).

**Example 3 (NAT, 1 mark, medium):** How many triangles are there in the figure?

<figure class="fig">
<svg viewBox="0 0 260 210" xmlns="http://www.w3.org/2000/svg">
<path d="M130 15L20 195H240Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M130 15L75 195M130 15L130 195M130 15L185 195" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M75 105H185" fill="none" stroke="currentColor" stroke-width="1.5"/>
</svg>
<figcaption>Apex se 5 lines (2 sides + 3 andar), aur 2 horizontal lines (beech wali + base).</figcaption>
</figure>

**Soch:** Apex se lines + parallel horizontals → $k \cdot \binom{n}{2}$.

**Solution:**
1. Apex lines: left side, 3 andar wali, right side → $n = 5$.
2. Horizontals: beech wali line + base → $k = 2$.
3. Triangles $= 2 \times \binom{5}{2} = 2 \times 10 = $ **20**.

**Galti kahan hoti hai:** Sirf ek horizontal (jaise base) ke triangles gin kar 10 par ruk jaana, ya sides ko apex lines me na ginna ($n = 3$ → $2 \times 3 = 6$).

**Example 4 (MSQ, 1 mark, medium):** Which of the following arrangements of six squares can be folded into a cube? (Select all that apply.)

<figure class="fig">
<svg viewBox="0 0 520 110" xmlns="http://www.w3.org/2000/svg" font-size="14">
<text x="40" y="18" text-anchor="middle" fill="currentColor">(A)</text>
<path d="M26 30h16v16h-16zM10 46h16v16h-16zM26 46h16v16h-16zM42 46h16v16h-16zM58 46h16v16h-16zM26 62h16v16h-16z" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="170" y="18" text-anchor="middle" fill="currentColor">(B)</text>
<path d="M140 30h16v16h-16zM156 30h16v16h-16zM140 46h16v16h-16zM156 46h16v16h-16zM172 46h16v16h-16zM188 46h16v16h-16z" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="310" y="18" text-anchor="middle" fill="currentColor">(C)</text>
<path d="M270 30h16v16h-16zM270 46h16v16h-16zM286 46h16v16h-16zM302 46h16v16h-16zM318 46h16v16h-16zM334 46h16v16h-16z" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="440" y="18" text-anchor="middle" fill="currentColor">(D)</text>
<path d="M400 30h16v16h-16zM416 30h16v16h-16zM416 46h16v16h-16zM432 46h16v16h-16zM432 62h16v16h-16zM448 62h16v16h-16z" fill="none" stroke="currentColor" stroke-width="1.5"/>
</svg>
<figcaption>Chaar arrangements, har ek me 6 squares.</figcaption>
</figure>

**Soch:** Nets → pehle 2 × 2 block aur 5-in-a-row wale kaato.

**Solution:**
1. (A) Cross (1-4-1): 4 ki row ring banati hai, upar-neeche ka square top aur bottom → **valid**.
2. (B) Pehle do columns me 2 × 2 block → **invalid**.
3. (C) Neeche 5 squares ek line me → **invalid**.
4. (D) Staircase 2-2-2: koi 2 × 2 block nahi, koi line 4 se lambi nahi; mod kar dekho — har fold naya face banata hai, koi overlap nahi → **valid**.
5. Answer: **(A) and (D)**.

**Galti kahan hoti hai:** (D) ko "ajeeb shape" dekh kar reject karna. Staircase 2-2-2 cube ke 11 valid nets me se ek hai.

**Example 5 (MCQ, 2 marks, medium):** A circular map has a central circle H surrounded by a ring of five regions P, Q, R, S, T (each ring region touches its two neighbours and H along lines). Regions sharing a boundary line need different colours. What is the minimum number of colours?

<figure class="fig">
<svg viewBox="0 0 260 210" xmlns="http://www.w3.org/2000/svg" font-size="15">
<circle cx="130" cy="105" r="90" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="130" cy="105" r="35" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M130 70L130 15M163.3 94.2L215.6 77.2M150.6 133.3L182.9 177.8M109.4 133.3L77.1 177.8M96.7 94.2L44.4 77.2" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="166.4" y="59.8" text-anchor="middle" fill="currentColor">P</text>
<text x="189" y="129.2" text-anchor="middle" fill="currentColor">Q</text>
<text x="130" y="172" text-anchor="middle" fill="currentColor">R</text>
<text x="71" y="129.2" text-anchor="middle" fill="currentColor">S</text>
<text x="93.6" y="59.8" text-anchor="middle" fill="currentColor">T</text>
<text x="130" y="110" text-anchor="middle" style="fill:var(--mark)">H</text>
</svg>
<figcaption>Paanch regions ki ring, beech me hub H.</figcaption>
</figure>

(A) 2  (B) 3  (C) 4  (D) 5

**Soch:** Ring + hub → ring ki length odd/even, phir +1.

**Solution:**
1. Ring P–Q–R–S–T–P: length 5 (odd) → 3 colours chahiye. Jaise P = 1, Q = 2, R = 1, S = 2, T = 3 (T, S aur P dono ko chhoota hai).
2. H paanchon ko chhoota hai → H ka colour ring ke kisi colour jaisa nahi ho sakta → 4th colour.
3. Answer: **4** → **(C)**.

**Galti kahan hoti hai:** (B) 3 — ring theek se colour kar li par hub bhool gaye. Ya (A) 2 — odd ring ko alternate colours se band karne ki koshish.

**Example 6 (NAT, 2 marks, hard):** Two views of the same die are given. The die is **not** a standard die (opposite faces need not add to 7). Which number is opposite 4?

<figure class="fig">
<svg viewBox="0 0 270 135" xmlns="http://www.w3.org/2000/svg" font-size="16">
<path d="M20 50h60v60h-60zM20 50l25-25h60l-25 25M80 110l25-25V25" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="62" y="43" text-anchor="middle" fill="currentColor">5</text>
<text x="50" y="86" text-anchor="middle" fill="currentColor">4</text>
<text x="93" y="74" text-anchor="middle" fill="currentColor">1</text>
<path d="M155 50h60v60h-60zM155 50l25-25h60l-25 25M215 110l25-25V25" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="197" y="43" text-anchor="middle" fill="currentColor">5</text>
<text x="185" y="86" text-anchor="middle" fill="currentColor">1</text>
<text x="228" y="74" text-anchor="middle" fill="currentColor">6</text>
<text x="62" y="128" text-anchor="middle" fill="currentColor" font-size="12">View 1</text>
<text x="197" y="128" text-anchor="middle" fill="currentColor" font-size="12">View 2</text>
</svg>
<figcaption>Dono views me top = 5; front aur right faces dikh rahe hain.</figcaption>
</figure>

**Soch:** Common top face → side faces ki ring.

**Solution:**
1. Dono views me top 5 → die sirf vertical axis par ghooma hai.
2. View 1: front 4, right 1 → ring me 4 ke baad 1.
3. View 2: front 1, right 6 → ring me 1 ke baad 6.
4. Ring: 4 → 1 → 6 → (x). 4 aur 6 do step door → **opposite**.
5. Answer: **6**.

**Galti kahan hoti hai:** "Sum 7" lagakar 3 bolna. Die standard nahi hai; aur 3 kisi view me dikha bhi nahi.

## Confusions clear karo

**Q:** Rotation aur mirror me jaldi kaise pehchanun?
**A:** Ek lamba hissa (bar) dekho. Rotation 90° me khada ↔ leta ho jaata hai. Mirror me orientation same rehti hai, sirf left-right ya upar-neeche palat-ta hai.

**Q:** Clockwise me top row kahan jaati hai?
**A:** Right column me (upar se neeche padhte hue). Anticlockwise me left column me (neeche se upar).

**Q:** Map me do regions sirf ek kone par milte hain — adjacent?
**A:** Nahi. Adjacent tab jab ek boundary **line** share ho. Point par milna count nahi hota.

**Q:** Folding me kitne chhed honge, kaise jaldi bataun?
**A:** Har fold layers double karta hai. 2 folds → 4 layers → ek punch = 4 chhed. Phir position ke liye folds ulte order me khol kar reflect karo.

**Q:** Kya har 6-square shape jisme 2 × 2 block na ho, cube banata hai?
**A:** Nahi. 5 ya 6 squares ek line me bhi invalid hai, aur kuch aur shapes bhi. Cube ke kul **11** distinct nets hain; pakka karne ke liye mann me mod kar dekho ki koi do squares ek hi face par na aayein.

**Q:** Dice me sirf ek view ho toh?
**A:** Ek view me dikhne wale teeno faces aapas me **adjacent** hain — inme se koi do opposite nahi ho sakte. Ye "elimination" ke kaam aata hai.

## Khud try karo

**1.** On a 4 × 4 grid ($m = 3$), a cell is at $(x, y) = (1, 0)$. Where is it after a 90° clockwise rotation? And after a vertical-mirror reflection?

<details><summary>Answer dekho</summary>

Rotation: $(m - y, x) = (3 - 0, 1) = $ **(3, 1)** — top row se right column me aa gaya ✔.
Mirror: $(m - x, y) = $ **(2, 0)**.

</details>

**2.** How many squares are in a 3 × 3 grid?

<details><summary>Answer dekho</summary>

$9 + 4 + 1 = $ **14**.

</details>

**3.** A mirror shows a clock at 10:50. Actual time?

<details><summary>Answer dekho</summary>

$11{:}60 - 10{:}50 = $ **1:10**.

</details>

**4.** A square sheet is folded in half three times (each time in half again) and one hole is punched through all layers. How many holes appear after unfolding?

<details><summary>Answer dekho</summary>

3 folds → $2^3 = 8$ layers → **8** chhed.

</details>

**5.** A cube is cut by a plane parallel to one face. Cut face ki shape?

<details><summary>Answer dekho</summary>

**Square** (cube ke face jaisa hi). Corner cut hota toh equilateral triangle.

</details>

## Ek page me

- Map colouring: sirf shared **line** = adjacent; even ring → 2, odd ring → 3, hub → +1.
- Cube net: line me ek chhod kar wale opposite; 2 × 2 block ya 5+ in a row → invalid; 11 valid nets.
- Dice: common top → side faces ki ring; ring me do step door = opposite; "sum 7" sirf standard die par.
- Folding: ulte order me kholo; har kholna crease ke across **reflection**; $k$ folds → $2^k$ chhed.
- Diagonal fold: $(a, b) \leftrightarrow (b, a)$.
- 90° CW: $(x, y) \to (m - y, x)$ — x, y swap hote hain; top row → right column.
- Vertical mirror: $(x, y) \to (m - x, y)$; water image: $(x, m - y)$.
- Mirror clock: actual $= 11{:}60 - \text{shown}$.
- Triangles (apex + parallels): $k \cdot \binom{n}{2}$; sides aur base bhi gino.
- Squares in $m \times n$: $\sum (m - k + 1)(n - k + 1)$; 4 × 3 → 20.
- Cube cuts: parallel → square, corner → equilateral triangle, centre ⟂ diagonal → regular hexagon; cylinder tilted → ellipse.
- Pieces: area pehle, phir shape; "no flip" ho toh mirror piece reject.

Revision ke liye **Short note** tab dekho.
