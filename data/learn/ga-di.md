# Data interpretation

> **Time:** ~30 min · **Pehle aana chahiye:** percentage aur average (Class 8–10 level) · **Day:** GA rotation me (har din ke page pe us din ka GA topic likha hota hai)

## Ye topic kyun?

Data Interpretation (DI) me tumhe ek bar chart, line chart, pie ya table diya jaata hai, aur usse ek number nikaalna hota hai: percent change, share, weighted average, ya "kaunsa sabse zyada badha". GATE GA me har saal 1–2 DI questions aate hain, 1-mark aur 2-mark dono. Maths aasaan hai; marks **base galat lene**, **absolute aur % change mix karne**, aur **average ka average** lene me jaate hain. Ye lesson un sab ko ek fixed checklist se pakadna sikhata hai.

## Picture se samjho

Neeche ek company ke chaar products ka export (₹ crore) hai, 2023 aur 2024 me. Ek hi chart se do alag sawaal poochhe ja sakte hain: "kiska export sabse **zyada rupaye** badha?" aur "kiska export sabse zyada **percent** badha?" Dono ka jawab alag hai.

<figure class="fig">
<svg viewBox="0 0 520 240" xmlns="http://www.w3.org/2000/svg" font-size="12">
<text x="40" y="18" fill="currentColor" font-size="13">Exports (₹ crore)</text>
<rect x="400" y="8" width="12" height="12" style="fill:var(--info);opacity:0.5"/>
<text x="416" y="19" fill="currentColor">2023</text>
<rect x="455" y="8" width="12" height="12" style="fill:var(--mark);opacity:0.7"/>
<text x="471" y="19" fill="currentColor">2024</text>
<path d="M50 30V200H500" fill="none" stroke="currentColor"/>
<rect x="70" y="118.4" width="36" height="81.6" style="fill:var(--info);opacity:0.5"/>
<rect x="108" y="98" width="36" height="102" style="fill:var(--mark);opacity:0.7"/>
<text x="88" y="114" text-anchor="middle" fill="currentColor">120</text>
<text x="126" y="94" text-anchor="middle" fill="currentColor">150</text>
<text x="107" y="216" text-anchor="middle" fill="currentColor">P</text>
<rect x="180" y="172.8" width="36" height="27.2" style="fill:var(--info);opacity:0.5"/>
<rect x="218" y="161.9" width="36" height="38.1" style="fill:var(--mark);opacity:0.7"/>
<text x="198" y="168" text-anchor="middle" fill="currentColor">40</text>
<text x="236" y="157" text-anchor="middle" fill="currentColor">56</text>
<text x="217" y="216" text-anchor="middle" fill="currentColor">Q</text>
<rect x="290" y="64" width="36" height="136" style="fill:var(--info);opacity:0.5"/>
<rect x="328" y="36.8" width="36" height="163.2" style="fill:var(--mark);opacity:0.7"/>
<text x="308" y="60" text-anchor="middle" fill="currentColor">200</text>
<text x="346" y="33" text-anchor="middle" fill="currentColor">240</text>
<text x="327" y="216" text-anchor="middle" fill="currentColor">R</text>
<rect x="400" y="138.8" width="36" height="61.2" style="fill:var(--info);opacity:0.5"/>
<rect x="438" y="144.9" width="36" height="55.1" style="fill:var(--mark);opacity:0.7"/>
<text x="418" y="134" text-anchor="middle" fill="currentColor">90</text>
<text x="456" y="140" text-anchor="middle" fill="currentColor">81</text>
<text x="437" y="216" text-anchor="middle" fill="currentColor">S</text>
<text x="275" y="234" text-anchor="middle" style="fill:var(--muted)">Product</text>
</svg>
<figcaption>Chaar products, do saal. R ka bar sabse zyada uthta hai, par percent me sabse tez Q badha.</figcaption>
</figure>

Calculate karo:

| Product | 2023 | 2024 | Change (₹ cr) | % change | new/old |
|---|---|---|---|---|---|
| P | 120 | 150 | +30 | +25% | 1.25 |
| Q | 40 | 56 | +16 | **+40%** | 1.40 |
| R | 200 | 240 | **+40** | +20% | 1.20 |
| S | 90 | 81 | −9 | −10% | 0.90 |

R ne sabse zyada rupaye jode (40), par uska base bhi sabse bada tha (200), isliye percent sirf 20%. Q chhota tha (40), 16 jodne se 40% badh gaya. Aankh R par jaati hai — yahi trap hai. Aur S ka bar **gira** hai; "largest change" poochha ho toh pehle sign (+/−) dekho.

Doosri picture **base** ki hai. Percent hamesha "kis cheez ka percent" hota hai.

<figure class="fig">
<svg viewBox="0 0 520 150" xmlns="http://www.w3.org/2000/svg" font-size="13">
<rect x="40" y="55" width="90" height="40" rx="6" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="85" y="80" text-anchor="middle" fill="currentColor">100</text>
<rect x="390" y="55" width="90" height="40" rx="6" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<text x="435" y="80" text-anchor="middle" fill="currentColor">125</text>
<path d="M135 60 Q260 5 385 60" fill="none" style="stroke:var(--good)" stroke-width="2"/>
<polygon points="385,60 373,57 378,49" style="fill:var(--good)"/>
<text x="260" y="25" text-anchor="middle" style="fill:var(--good)">+25 on base 100 = +25%</text>
<path d="M385 90 Q260 145 135 90" fill="none" style="stroke:var(--bad)" stroke-width="2"/>
<polygon points="135,90 147,93 142,101" style="fill:var(--bad)"/>
<text x="260" y="140" text-anchor="middle" style="fill:var(--bad)">−25 on base 125 = −20%</text>
</svg>
<figcaption>Wahi 25 ka farak, par base badla toh percent badla. Base = jis value SE compare kar rahe ho (purani value).</figcaption>
</figure>

100 se 125 jaana +25% hai, par 125 se 100 aana sirf −20% hai. Isliye har division se pehle likho: "base = …".

## Concept step-by-step

### 1. Chart ko pehle padho, numbers baad me

**Idea:** Galat column ya galat unit padhna sabse sasti galti hai.

**Checklist:** (1) Title aur unit (₹ crore? lakh? %?). (2) Legend — kaunsa colour kaunsa saal. (3) Axis labels. (4) Agar bar ke upar value **likhi** hai, toh wahi use karo; bar ki height aankh se mat naapo.

**Example:** Upar wale chart me unit "₹ crore" hai. "Total 2024 exports" = 150 + 56 + 240 + 81 = 527 crore.

<figure class="fig">
<svg viewBox="0 0 440 186" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="40" y="16" fill="currentColor">Exports (₹ crore)</text>
<circle cx="190" cy="12" r="8" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<text x="190" y="16.5" text-anchor="middle" style="fill:var(--mark)" font-size="12">1</text>
<rect x="292" y="6" width="12" height="12" style="fill:var(--muted);fill-opacity:0.35;stroke:var(--muted)" stroke-width="1"/>
<text x="308" y="17" fill="currentColor" font-size="12">2023</text>
<rect x="348" y="6" width="12" height="12" style="fill:var(--mark);fill-opacity:0.7;stroke:var(--mark)" stroke-width="1"/>
<text x="364" y="17" fill="currentColor" font-size="12">2024</text>
<circle cx="416" cy="12" r="8" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<text x="416" y="16.5" text-anchor="middle" style="fill:var(--mark)" font-size="12">2</text>
<path d="M50 28V142H430" style="fill:none;stroke:currentColor" stroke-width="1.5"/>
<rect x="70" y="94" width="30" height="48" style="fill:var(--muted);fill-opacity:0.25;stroke:var(--muted)" stroke-width="1"/>
<rect x="102" y="82" width="30" height="60" style="fill:var(--mark);fill-opacity:0.7;stroke:var(--mark)" stroke-width="1"/>
<rect x="160" y="126" width="30" height="16" style="fill:var(--muted);fill-opacity:0.25;stroke:var(--muted)" stroke-width="1"/>
<rect x="192" y="119.6" width="30" height="22.4" style="fill:var(--mark);fill-opacity:0.7;stroke:var(--mark)" stroke-width="1"/>
<rect x="250" y="62" width="30" height="80" style="fill:var(--muted);fill-opacity:0.25;stroke:var(--muted)" stroke-width="1"/>
<rect x="282" y="46" width="30" height="96" style="fill:var(--mark);fill-opacity:0.7;stroke:var(--mark)" stroke-width="1"/>
<rect x="340" y="106" width="30" height="36" style="fill:var(--muted);fill-opacity:0.25;stroke:var(--muted)" stroke-width="1"/>
<rect x="372" y="109.6" width="30" height="32.4" style="fill:var(--mark);fill-opacity:0.7;stroke:var(--mark)" stroke-width="1"/>
<text x="117" y="78" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">150</text>
<text x="101" y="157" text-anchor="middle" fill="currentColor">P</text>
<text x="207" y="115.6" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">56</text>
<text x="191" y="157" text-anchor="middle" fill="currentColor">Q</text>
<text x="297" y="42" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">240</text>
<text x="281" y="157" text-anchor="middle" fill="currentColor">R</text>
<text x="387" y="105.6" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">81</text>
<text x="371" y="157" text-anchor="middle" fill="currentColor">S</text>
<circle cx="322" cy="38" r="8" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<text x="322" y="42.5" text-anchor="middle" style="fill:var(--mark)" font-size="12">3</text>
<text x="220" y="178" text-anchor="middle" style="fill:var(--good)">2024 total = 150 + 56 + 240 + 81 = 527 crore</text>
</svg>
<figcaption>Number uthane se pehle teen cheezein dekho: 1 = unit (₹ crore), 2 = legend (kaunsa rang kaunsa saal), 3 = bar ke upar likhi value. Sirf 2024 wale bars jodo: 527 crore.</figcaption>
</figure>

**Dhyan do:** Question me "2023" likha ho aur tum 2024 ka bar padh lo — legend ek baar zaroor dekho.

### 2. Percent change aur uska base

**Formula:** $\%\ \text{change} = \dfrac{\text{new} - \text{old}}{\text{old}} \times 100$.

**Kyun old se divide?** Hum poochh rahe hain "purani value ke muqable kitna badla". Purani value hi "100%" hai.

**Example:** Q: $\dfrac{56 - 40}{40} \times 100 = 40\%$.

<figure class="fig">
<svg viewBox="0 0 440 132" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="8" y="35" fill="currentColor">2023</text>
<rect x="56" y="18" width="200" height="26" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<text x="64" y="36" fill="currentColor">40 = base (100%)</text>
<text x="8" y="73" fill="currentColor">2024</text>
<rect x="56" y="56" width="200" height="26" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="256" y="56" width="80" height="26" style="fill:var(--good);fill-opacity:0.4;stroke:var(--good)" stroke-width="2"/>
<text x="64" y="74" fill="currentColor">40</text>
<text x="296" y="74" text-anchor="middle" style="fill:var(--good)" font-weight="bold">+16</text>
<text x="344" y="74" fill="currentColor">= 56</text>
<line x1="256" y1="12" x2="256" y2="88" style="stroke:var(--info)" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="56" y="106" style="fill:var(--good)">16 ÷ 40 = 40% ✔ (base = old)</text>
<text x="56" y="124" style="fill:var(--bad)">16 ÷ 56 = 28.6% ✘ (galat base)</text>
</svg>
<figcaption>Base hamesha purani value (40) hai, wahi 100% hai. Hara hissa +16 usi 40 ka 40% hai; 56 se divide karna galat base hai.</figcaption>
</figure>

**Dhyan do:** $\frac{16}{56} = 28.6\%$ — new se divide karna galat base hai. Division se pehle "base = old = 40" likho.

### 3. "Exceeds by x%" vs "is x% of"

**Idea:** Ye do alag sawaal hain.
- "A exceeds B by x%" → $x = \dfrac{A - B}{B} \times 100$ (base B).
- "A is x% of B" → $x = \dfrac{A}{B} \times 100$.

**Example:** A = 60, B = 30. A is **200% of** B. A exceeds B **by 100%**. ("200% of" = "100% more".)

<figure class="fig">
<svg viewBox="0 0 440 126" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="24" y="31" fill="currentColor" font-weight="bold">B</text>
<rect x="56" y="14" width="120" height="26" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<text x="116" y="32" text-anchor="middle" fill="currentColor">30 (base)</text>
<text x="24" y="67" fill="currentColor" font-weight="bold">A</text>
<rect x="56" y="50" width="120" height="26" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="176" y="50" width="120" height="26" style="fill:var(--mark);fill-opacity:0.35;stroke:var(--mark)" stroke-width="2"/>
<text x="116" y="68" text-anchor="middle" fill="currentColor">30</text>
<text x="236" y="68" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">extra 30</text>
<text x="304" y="68" fill="currentColor">= 60</text>
<line x1="176" y1="8" x2="176" y2="82" style="stroke:var(--info)" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="56" y="100" fill="currentColor">A is ?% of B: poora A, 60 ÷ 30 = 200%</text>
<text x="56" y="118" style="fill:var(--mark)">A exceeds B by ?%: sirf extra, 30 ÷ 30 = 100%</text>
</svg>
<figcaption>Poora A, B ka do guna hai (200% of). Par B se zyada sirf extra hissa hai, jo B ke barabar hai (exceeds by 100%).</figcaption>
</figure>

**Dhyan do:** "Kitne percent zyada" me hamesha difference upar aata hai. Sirf ratio lena "% of" deta hai.

### 4. Absolute change vs percentage change

**Idea:** Absolute change = rupaye/units me farak. Percent change = us farak ko base se divide karke. Bada base wala item zyada rupaye jod kar bhi kam percent dikha sakta hai.

**Shortcut:** Sirf compare karna ho toh har item ka $\text{new}/\text{old}$ nikalo. Jiska ratio sabse bada, wahi sabse tez badha.

**Example:** Ratios: P 1.25, Q 1.40, R 1.20, S 0.90 → % growth me Q first, R absolute me first.

<figure class="fig">
<svg viewBox="0 0 460 130" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="60" y="14" fill="currentColor">Rupaye me change</text>
<text x="290" y="14" fill="currentColor">Percent me change</text>
<text x="14" y="36" fill="currentColor">P</text>
<rect x="60" y="24" width="75" height="14" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1"/>
<text x="141" y="36" fill="currentColor">+30</text>
<text x="244" y="36" fill="currentColor">P</text>
<rect x="290" y="24" width="62.5" height="14" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1"/>
<text x="358.5" y="36" fill="currentColor">+25%</text>
<text x="14" y="56" fill="currentColor">Q</text>
<rect x="60" y="44" width="40" height="14" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1"/>
<text x="106" y="56" fill="currentColor">+16</text>
<text x="244" y="56" style="fill:var(--mark)" font-weight="bold">Q</text>
<rect x="290" y="44" width="100" height="14" style="fill:var(--mark);fill-opacity:0.7;stroke:var(--mark)" stroke-width="1"/>
<text x="396" y="56" style="fill:var(--mark)" font-weight="bold">+40%</text>
<text x="14" y="76" style="fill:var(--mark)" font-weight="bold">R</text>
<rect x="60" y="64" width="100" height="14" style="fill:var(--mark);fill-opacity:0.7;stroke:var(--mark)" stroke-width="1"/>
<text x="166" y="76" style="fill:var(--mark)" font-weight="bold">+40</text>
<text x="244" y="76" fill="currentColor">R</text>
<rect x="290" y="64" width="50" height="14" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="1"/>
<text x="346" y="76" fill="currentColor">+20%</text>
<text x="14" y="96" fill="currentColor">S</text>
<rect x="37.5" y="84" width="22.5" height="14" style="fill:var(--bad);fill-opacity:0.3;stroke:var(--bad)" stroke-width="1"/>
<text x="66" y="96" style="fill:var(--bad)">−9</text>
<text x="244" y="96" fill="currentColor">S</text>
<rect x="265" y="84" width="25" height="14" style="fill:var(--bad);fill-opacity:0.3;stroke:var(--bad)" stroke-width="1"/>
<text x="296" y="96" style="fill:var(--bad)">−10%</text>
<line x1="60" y1="20" x2="60" y2="102" stroke="currentColor" stroke-width="1.5"/>
<line x1="290" y1="20" x2="290" y2="102" stroke="currentColor" stroke-width="1.5"/>
<text x="14" y="122" style="fill:var(--mark)">Sabse zyada ₹: R (+40)</text>
<text x="244" y="122" style="fill:var(--mark)">Sabse zyada %: Q (+40%)</text>
</svg>
<figcaption>Wahi chaar products, do ranking. Rupaye me R sabse aage (+40), percent me Q sabse aage (+40%). S dono me minus hai.</figcaption>
</figure>

**Dhyan do:** Answer me % sign tabhi aata hai jab tumne divide kiya ho. "+40" ko "40%" mat likho.

### 5. Share of total

**Idea:** Share = hissa ÷ poora total. Total ek baar nikal lo aur reuse karo.

**Formula:** $\text{share} = \dfrac{\text{part}}{\text{total}} \times 100$.

**Fixed amount, total badha:** Agar ek amount (jaise rent ₹) same rahe aur total $g$ fraction se badhe, toh
$$\text{new share} = \frac{\text{old share}}{1 + g}.$$
**Kyun:** rent $= s \cdot T$ fixed. Naya total $T(1+g)$. Naya share $= \dfrac{sT}{T(1+g)} = \dfrac{s}{1+g}$.

**Example:** Rent = income ka 30%. Income 20% badhi, rent same → $30/1.2 = 25\%$.

<figure class="fig">
<svg viewBox="0 0 440 128" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="20" y="14" fill="currentColor">Pehle: income 100</text>
<rect x="20" y="20" width="72" height="26" style="fill:var(--mark);fill-opacity:0.35;stroke:var(--mark)" stroke-width="2"/>
<rect x="92" y="20" width="168" height="26" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="2"/>
<text x="56" y="38" text-anchor="middle" fill="currentColor">Rent 30</text>
<text x="176" y="38" text-anchor="middle" style="fill:var(--muted)">baaki 70</text>
<text x="318" y="38" fill="currentColor">30 ÷ 100 = 30%</text>
<text x="20" y="68" fill="currentColor">Baad: income 120 (+20%), rent wahi 30</text>
<rect x="20" y="74" width="72" height="26" style="fill:var(--mark);fill-opacity:0.35;stroke:var(--mark)" stroke-width="2"/>
<rect x="92" y="74" width="216" height="26" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="2"/>
<text x="56" y="92" text-anchor="middle" fill="currentColor">Rent 30</text>
<text x="200" y="92" text-anchor="middle" style="fill:var(--muted)">baaki 90</text>
<text x="318" y="92" style="fill:var(--mark)" font-weight="bold">30 ÷ 120 = 25%</text>
<text x="20" y="120" style="fill:var(--good)">Rent wahi, total bada → share chhota: 30% → 25%</text>
</svg>
<figcaption>Rent ka tukda dono bars me same (30) hai, par poora bar 100 se 120 ho gaya. Isliye rent ka share 30% se ghat kar 25% ho gaya.</figcaption>
</figure>

**Dhyan do:** "Rent abhi bhi 30%" maan lena — share tabhi same rehta jab rent bhi 20% badhta.

### 6. Weighted mean (average of groups)

**Idea:** Bade group ka asar average par zyada hona chahiye. Isliye har group ka mean uski size (weight) se guna karo.

**Formula:** $\bar x = \dfrac{\sum w_i x_i}{\sum w_i}$.

**Example:** Class A: 20 students, avg 60. Class B: 30 students, avg 80. Overall $= \dfrac{20 \times 60 + 30 \times 80}{50} = \dfrac{3600}{50} = 72$. Plain mean $(60+80)/2 = 70$ galat hai.

<figure class="fig">
<svg viewBox="0 0 440 126" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="70" y="16" text-anchor="middle" style="fill:var(--info)">A: 20 students</text>
<text x="370" y="16" text-anchor="middle" style="fill:var(--mark)">B: 30 students</text>
<rect x="50" y="42" width="40" height="20" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)" stroke-width="2"/>
<rect x="350" y="32" width="40" height="30" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)" stroke-width="2"/>
<line x1="50" y1="62" x2="390" y2="62" stroke="currentColor" stroke-width="2"/>
<line x1="220" y1="55" x2="220" y2="69" style="stroke:var(--bad)" stroke-width="2"/>
<text x="220" y="50" text-anchor="middle" style="fill:var(--bad)">70 ✘</text>
<polygon points="250,64 240,80 260,80" style="fill:var(--good);stroke:var(--good)" stroke-width="1"/>
<text x="250" y="96" text-anchor="middle" style="fill:var(--good)" font-weight="bold">72 ✔</text>
<text x="70" y="80" text-anchor="middle" fill="currentColor">60</text>
<text x="370" y="80" text-anchor="middle" fill="currentColor">80</text>
<text x="220" y="118" text-anchor="middle" fill="currentColor">(20 × 60 + 30 × 80) ÷ 50 = 3600 ÷ 50 = 72</text>
</svg>
<figcaption>Class B bada hai (30 students), isliye balance point 80 ki taraf khisakta hai: 72. Beech wala 70 tabhi sahi hota jab dono class barabar size ki hoti.</figcaption>
</figure>

**Shortcut (deviations):** Ek round number (jaise 60) chuno, har group ka farak lo: $60 + \dfrac{20\times 0 + 30 \times 20}{50} = 60 + 12 = 72$. Chhote numbers, kam galti.

**Dhyan do:** Price per kg ka average bhi weighted hai — weight = kg (quantity), na ki items ki ginti.

### 7. Naya value jo naya average banata hai

**Idea:** Average ko sum me badlo.

**Formula:** Added value $= \text{new mean} \times \text{new } n - \text{old sum}$.

**Example:** 5 din ka sum 1300. 6 din ka average 270 chahiye → 6 din ka sum 1620. Chhatha din $= 1620 - 1300 = 320$.

<figure class="fig">
<svg viewBox="0 0 440 128" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="20" y="14" fill="currentColor">6 din, average 270 chahiye</text>
<rect x="20" y="20" width="54" height="26" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="1.5"/>
<rect x="74" y="20" width="54" height="26" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="1.5"/>
<rect x="128" y="20" width="54" height="26" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="1.5"/>
<rect x="182" y="20" width="54" height="26" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="1.5"/>
<rect x="236" y="20" width="54" height="26" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="1.5"/>
<rect x="290" y="20" width="54" height="26" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="1.5"/>
<text x="47" y="38" text-anchor="middle" fill="currentColor">270</text>
<text x="101" y="38" text-anchor="middle" fill="currentColor">270</text>
<text x="155" y="38" text-anchor="middle" fill="currentColor">270</text>
<text x="209" y="38" text-anchor="middle" fill="currentColor">270</text>
<text x="263" y="38" text-anchor="middle" fill="currentColor">270</text>
<text x="317" y="38" text-anchor="middle" fill="currentColor">270</text>
<text x="352" y="38" fill="currentColor">= 1620</text>
<text x="20" y="68" fill="currentColor">5 din ka sum + chhatha din</text>
<rect x="20" y="74" width="260" height="26" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="2"/>
<rect x="280" y="74" width="64" height="26" style="fill:var(--mark);fill-opacity:0.4;stroke:var(--mark)" stroke-width="2"/>
<text x="150" y="92" text-anchor="middle" fill="currentColor">5 din = 1300</text>
<text x="312" y="92" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">320</text>
<text x="352" y="92" fill="currentColor">= 1620</text>
<text x="20" y="120" style="fill:var(--mark)">Chhatha din = 1620 − 1300 = 320</text>
</svg>
<figcaption>Average 270 ka matlab 6 din ka sum 1620 (dono bars barabar lambe). Usme se 5 din ka 1300 ghatao; jo bacha (320) wahi chhatha din hai.</figcaption>
</figure>

**Dhyan do:** "270 se kitna upar" type shortcut bhi kaam karta hai: purana avg 260, naya din = $270 + 5 \times (270 - 260) = 320$. Par sum wala tareeka kabhi galat nahi hota.

### 8. Derived quantity pehle banao

**Idea:** Profit = revenue − cost. Agar profit ka % change chahiye, toh pehle **dono saal ka profit** nikalo, phir % change.

**Example:** 2023: revenue 400, cost 340 → profit 60. 2024: revenue 450, cost 372 → profit 78. Profit change $= \frac{18}{60} = 30\%$. Revenue change sirf $\frac{50}{400} = 12.5\%$.

<figure class="fig">
<svg viewBox="0 0 440 124" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="8" y="32" fill="currentColor">2023</text>
<rect x="52" y="14" width="238" height="26" style="fill:var(--muted);fill-opacity:0.15;stroke:var(--muted)" stroke-width="2"/>
<rect x="290" y="14" width="42" height="26" style="fill:var(--good);fill-opacity:0.4;stroke:var(--good)" stroke-width="2"/>
<text x="171" y="32" text-anchor="middle" style="fill:var(--muted)">cost 340</text>
<text x="311" y="32" text-anchor="middle" style="fill:var(--good)" font-weight="bold">60</text>
<text x="340" y="32" fill="currentColor">rev 400</text>
<text x="8" y="68" fill="currentColor">2024</text>
<rect x="52" y="50" width="260.4" height="26" style="fill:var(--muted);fill-opacity:0.15;stroke:var(--muted)" stroke-width="2"/>
<rect x="312.4" y="50" width="54.6" height="26" style="fill:var(--good);fill-opacity:0.4;stroke:var(--good)" stroke-width="2"/>
<text x="182.2" y="68" text-anchor="middle" style="fill:var(--muted)">cost 372</text>
<text x="339.7" y="68" text-anchor="middle" style="fill:var(--good)" font-weight="bold">78</text>
<text x="375" y="68" fill="currentColor">rev 450</text>
<text x="52" y="98" style="fill:var(--good)">Profit: 60 → 78, +18 ÷ 60 = +30%</text>
<text x="52" y="116" style="fill:var(--muted)">Revenue: 400 → 450 = +12.5% (ye nahi poocha)</text>
</svg>
<figcaption>Pehle har saal ka profit (hara tukda = revenue − cost) nikalo: 60 aur 78. Chhoti base 60 par +18 ka matlab +30%, jabki revenue sirf 12.5% badha.</figcaption>
</figure>

**Dhyan do:** Revenue ka % change ya cost ka % change ko profit ka % change mat samjho. Chhoti base (profit) par percent bahut jaldi badalta hai.

### 9. Estimation: kab chalega, kab nahi

**Idea:** Round karke jaldi answer nikalo — par agar options paas-paas hain (jaise 17% aur 20%), toh exact calculate karo.

**Example:** Total exports 450 → 527. Rough: "lagbhag 80 badha, 450 par ≈ 18%". Exact: $77/450 = 17.1\%$. Agar options "more than 15%" aur "more than 20%" hain, toh rough kaafi hai; agar 17% vs 18% hain, exact chahiye.

<figure class="fig">
<svg viewBox="0 0 440 128" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="220" y="14" text-anchor="middle" fill="currentColor">450 → 527: kitna % badha?</text>
<line x1="45" y1="54" x2="395" y2="54" stroke="currentColor" stroke-width="1.5"/>
<path d="M95 50v8M145 50v8M195 50v8M245 50v8M295 50v8M345 50v8" style="fill:none;stroke:currentColor" stroke-width="1.5"/>
<line x1="95" y1="26" x2="95" y2="60" style="stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="4 3"/>
<line x1="345" y1="26" x2="345" y2="60" style="stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="4 3"/>
<circle cx="200.6" cy="54" r="5" style="fill:var(--good);stroke:var(--good)" stroke-width="1"/>
<circle cx="245" cy="54" r="5" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<text x="204.6" y="42" text-anchor="end" style="fill:var(--good)">exact 17.1%</text>
<text x="241" y="42" style="fill:var(--mark)">rough 18%</text>
<text x="95" y="76" text-anchor="middle" fill="currentColor">15%</text>
<text x="195" y="76" text-anchor="middle" fill="currentColor">17%</text>
<text x="245" y="76" text-anchor="middle" fill="currentColor">18%</text>
<text x="345" y="76" text-anchor="middle" fill="currentColor">20%</text>
<text x="220" y="102" text-anchor="middle" style="fill:var(--good)">Options 15% / 20%: rough kaafi (dono beech me)</text>
<text x="220" y="120" text-anchor="middle" style="fill:var(--bad)">Options 17% / 18%: exact chahiye → 17.1%</text>
</svg>
<figcaption>Exact 17.1% aur rough 18% dono 15 aur 20 ke beech girte hain, toh wahan rough chalega. Par 17% aur 18% me se chunna ho toh rough galat taraf le jaayega.</figcaption>
</figure>

**Dhyan do:** 36/200 ko "about 20%" bolna galat hai — ye 18% hai. Threshold ke paas rounding mat karo.

### 10. Ratio wale DI: part nahi, jo poocha woh

**Idea:** Kabhi chart ke saath ratio condition hoti hai ("hire only into Sales until Eng : Sales = 5 : 4"). Pehle naya part nikalo, phir dekho **total** poocha hai ya part.

**Example:** Eng 120, Sales 60, HR 30. Eng : Sales = 5 : 4 → Sales $= 120 \times 4/5 = 96$. Firm total $= 120 + 96 + 30 = 246$.

<figure class="fig">
<svg viewBox="0 0 440 138" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="8" y="31" fill="currentColor">Eng</text>
<rect x="56" y="14" width="240" height="26" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<path d="M104 14v26M152 14v26M200 14v26M248 14v26" style="fill:none;stroke:var(--info)" stroke-width="1"/>
<text x="304" y="32" fill="currentColor">120 = 5 × 24</text>
<text x="8" y="67" fill="currentColor">Sales</text>
<rect x="56" y="50" width="120" height="26" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="176" y="50" width="72" height="26" style="fill:var(--good);fill-opacity:0.4;stroke:var(--good)" stroke-width="2"/>
<path d="M104 50v26M152 50v26M200 50v26" style="fill:none;stroke:var(--info)" stroke-width="1"/>
<text x="128" y="68" text-anchor="middle" fill="currentColor">60</text>
<text x="224" y="68" text-anchor="middle" style="fill:var(--good)" font-weight="bold">+36</text>
<text x="256" y="68" fill="currentColor">96 = 4 × 24</text>
<text x="8" y="103" fill="currentColor">HR</text>
<rect x="56" y="86" width="60" height="26" style="fill:var(--muted);fill-opacity:0.15;stroke:var(--muted)" stroke-width="2"/>
<text x="86" y="104" text-anchor="middle" fill="currentColor">30</text>
<text x="124" y="104" style="fill:var(--muted)">← total me ye bhi</text>
<text x="56" y="130" style="fill:var(--mark)">Total = 120 + 96 + 30 = 246 (96 ya 216 nahi)</text>
</svg>
<figcaption>Eng ke 5 dabbe = 120, toh ek dabba 24 aur Sales ko 4 dabbe = 96 chahiye (+36 hire). Poocha total hai: teeno bars jodo, 246.</figcaption>
</figure>

**Dhyan do:** 96 (sirf Sales) ya 216 (Eng + Sales, HR bhool gaye) — dono trap.

## Solved examples

Examples 1 aur 4 upar wale **Exports** bar chart par hain.

**Example 1 (MCQ, 1 mark, easy):** Which product had the highest percentage increase in exports from 2023 to 2024?
(A) P  (B) Q  (C) R  (D) S

**Soch:** "highest percentage increase" → har product ka new/old.

**Solution:**
1. P: 150/120 = 1.25. Q: 56/40 = 1.40. R: 240/200 = 1.20. S: 81/90 = 0.90.
2. Sabse bada ratio Q.
3. Answer: **(B) Q** (+40%).

**Galti kahan hoti hai:** (C) R — sabse lamba bar aur sabse bada absolute jump (+40). Par uska base 200 hai.

**Example 2 (MCQ, 1 mark, easy):** Three batches took a quiz.

| Batch | Students | Average score |
|---|---|---|
| X | 25 | 64 |
| Y | 40 | 70 |
| Z | 35 | 58 |

The average score of all 100 students is:
(A) 64.0  (B) 64.3  (C) 65.0  (D) 63.8

**Soch:** Group sizes alag → weighted mean.

**Solution:**
1. $25 \times 64 = 1600$, $40 \times 70 = 2800$, $35 \times 58 = 2030$.
2. Sum $= 6430$, students $= 100$.
3. Mean $= 64.3$.
4. Deviation check (base 60): $\frac{25(4) + 40(10) + 35(-2)}{100} = \frac{430}{100} = 4.3$ → 64.3 ✔.
5. Answer: **(B)**.

**Galti kahan hoti hai:** $(64 + 70 + 58)/3 = 64.0$ → (A). Ye tabhi sahi hota jab teeno batch barabar size ke hote.

**Example 3 (NAT, 1 mark, medium):** A family spends 30% of its monthly income on rent. Next year its income rises by 20%, but the rent (in rupees) stays the same. What percentage of the new income goes to rent?

**Soch:** Fixed amount + total badha → new share = old share / (1 + g).

**Solution:**
1. Maan lo income ₹100 → rent ₹30.
2. Nayi income = ₹120, rent ₹30.
3. Share $= 30/120 = 25\%$.
4. Answer: **25**.

**Galti kahan hoti hai:** 30 (share same maan lena) ya $30 - 20 = 10$ (percent ghatana). Share ek ratio hai — naye total se divide karo.

**Example 4 (MSQ, 2 marks, medium):** Based on the Exports chart, which statements are correct? (Select all that apply.)
(A) R had the largest absolute increase.
(B) Q had the largest percentage increase.
(C) Total exports rose by more than 20%.
(D) Since S's 2024 exports were 10% below 2023, S's 2023 exports were 10% above 2024.

**Soch:** Har statement alag check; base aur absolute vs % ka dhyan.

**Solution:**
1. (A) Changes: +30, +16, +40, −9 → R ✔.
2. (B) Ratios se Q (1.40) ✔.
3. (C) Totals: 2023 $= 450$, 2024 $= 527$. Rise $= 77/450 = 17.1\%$ → 20% se kam ✘.
4. (D) 2023 vs 2024 with base 81: $(90 - 81)/81 = 11.1\%$, 10% nahi ✘.
5. Answer: **(A) and (B)**.

**Galti kahan hoti hai:** (D) ko sahi maanna — "10% kam" ulta karke "10% zyada" sochna. Base 90 se 81 ho gaya, isliye ulti direction me percent alag hai.

**Example 5 (NAT, 2 marks, medium):** The chart shows a shop's orders from Monday to Friday. If Saturday's orders make the six-day average 270, how many orders came on Saturday?

<figure class="fig">
<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" font-size="12">
<text x="40" y="16" fill="currentColor" font-size="13">Daily orders</text>
<path d="M40 25V170H400" fill="none" stroke="currentColor"/>
<polyline points="70,82 140,66 210,74 280,50 350,58" fill="none" style="stroke:var(--info)" stroke-width="2"/>
<circle cx="70" cy="82" r="4" style="fill:var(--info)"/>
<circle cx="140" cy="66" r="4" style="fill:var(--info)"/>
<circle cx="210" cy="74" r="4" style="fill:var(--info)"/>
<circle cx="280" cy="50" r="4" style="fill:var(--info)"/>
<circle cx="350" cy="58" r="4" style="fill:var(--info)"/>
<text x="70" y="74" text-anchor="middle" fill="currentColor">220</text>
<text x="140" y="58" text-anchor="middle" fill="currentColor">260</text>
<text x="210" y="66" text-anchor="middle" fill="currentColor">240</text>
<text x="280" y="42" text-anchor="middle" fill="currentColor">300</text>
<text x="350" y="50" text-anchor="middle" fill="currentColor">280</text>
<text x="70" y="186" text-anchor="middle" fill="currentColor">Mon</text>
<text x="140" y="186" text-anchor="middle" fill="currentColor">Tue</text>
<text x="210" y="186" text-anchor="middle" fill="currentColor">Wed</text>
<text x="280" y="186" text-anchor="middle" fill="currentColor">Thu</text>
<text x="350" y="186" text-anchor="middle" fill="currentColor">Fri</text>
</svg>
<figcaption>Daily orders, Monday to Friday (values printed on the points).</figcaption>
</figure>

**Soch:** Naya average diya → sum me badlo.

**Solution:**
1. Mon–Fri sum $= 220 + 260 + 240 + 300 + 280 = 1300$.
2. 6 din ka sum $= 6 \times 270 = 1620$.
3. Saturday $= 1620 - 1300 = $ **320**.

**Galti kahan hoti hai:** 270 likhna ("Saturday = average"). Ya purana average 260 nikal kar $260 + 10 = 270$ — bhool jaana ki Saturday ko baaki 5 din ka gap bhi bharna hai.

**Example 6 (NAT, 2 marks, hard):** A firm's figures (₹ lakh):

| Year | Revenue | Cost |
|---|---|---|
| 2023 | 400 | 340 |
| 2024 | 450 | 372 |

Profit = Revenue − Cost. By what percentage did profit increase from 2023 to 2024?

**Soch:** Derived quantity → pehle profit dono saal ka, phir % change, base = 2023.

**Solution:**
1. Profit 2023 $= 400 - 340 = 60$.
2. Profit 2024 $= 450 - 372 = 78$.
3. % change $= \frac{78 - 60}{60} \times 100 = \frac{18}{60} \times 100 = $ **30**.

**Galti kahan hoti hai:** Revenue ka change $50/400 = 12.5\%$ likh dena. Ya base 78 lena: $18/78 = 23.1\%$.

## Confusions clear karo

**Q:** "Percentage point" aur "percent" me farak?
**A:** Share 30% se 25% hua → **5 percentage points** ki kami. Percent me kami $= 5/30 = 16.7\%$. GATE options me dono ho sakte hain, isliye wording padho.

**Q:** Kaunsi value "old" hai jab saal nahi diye?
**A:** Jis value **se** compare kar rahe ho ("than B", "compared with B", "from B"), wahi base hai.

**Q:** Pie chart me degree diye hon toh?
**A:** Poora circle = 360°. Share $= \text{angle}/360$. Jaise 90° = 25%. Agar total amount diya ho, toh amount $= \text{share} \times \text{total}$.

**Q:** Weighted mean me weight kya lun?
**A:** Jo cheez "kitni baar" ya "kitni matra" batati ho: students ki ginti, kg, units. Price per kg ke average me kg weight hai.

**Q:** Bar ki height naap kar answer nikalun?
**A:** Sirf tab jab values likhi na hon. Likhi hain toh hamesha printed number use karo; chart scale par draw nahi bhi ho sakta.

**Q:** Do % changes ka average le sakte hain (jaise do saal ka growth)?
**A:** Nahi seedha. Do saal ka total change factors ko multiply karke aata hai: +10% aur +20% → $1.1 \times 1.2 = 1.32$ → +32%, 30% nahi.

## Khud try karo

**1.** Exports chart: by what percentage did S's exports change from 2023 to 2024?

<details><summary>Answer dekho</summary>

$\frac{81 - 90}{90} \times 100 = -10\%$ → **10% decrease**.

</details>

**2.** A firm has Engineering 120, Sales 60, HR 30 employees. It hires only into Sales until Engineering : Sales = 5 : 4. What is the firm's total strength then?

<details><summary>Answer dekho</summary>

Sales $= 120 \times 4/5 = 96$. Total $= 120 + 96 + 30 = $ **246**. (96 sirf Sales hai — trap.)

</details>

**3.** A shop sold 40 kg of rice at ₹50/kg and 60 kg at ₹75/kg. Average price per kg?

<details><summary>Answer dekho</summary>

$\frac{40 \times 50 + 60 \times 75}{100} = \frac{2000 + 4500}{100} = $ **₹65/kg**. (Plain mean 62.5 galat.)

</details>

**4.** In 2024, what share of total exports (Exports chart) came from R? (one decimal)

<details><summary>Answer dekho</summary>

Total 2024 = 527. Share $= 240/527 \times 100 = $ **45.5%**.

</details>

## Ek page me

- Pehle title, unit, legend; printed values use karo, height mat naapo.
- % change $= (\text{new} - \text{old})/\text{old}$; division se pehle "base = …" likho.
- "A exceeds B by x%" → base B; "A is x% of B" → ratio (200% of = 100% more).
- Absolute change ≠ % change; compare karne ke liye new/old ratios.
- Decrease ko "largest change" me mat ginna — sign dekho.
- Share = part/total; fixed amount, total $g$ se badha → new share $= s/(1+g)$.
- Weighted mean $= \sum w x / \sum w$; plain mean of group means galat jab sizes alag.
- Deviation from round number se weighted sum jaldi.
- Added value = new mean × new n − old sum.
- Profit jaisi derived quantity pehle banao, phir % change.
- Options threshold ke paas hon toh exact calculate karo.
- Ratio condition wale DI me dekho part poocha hai ya total.

Revision ke liye **Short note** tab dekho.
