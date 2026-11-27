# Numerical ability

> **Time:** ~35 min · **Pehle aana chahiye:** Class 10 arithmetic (fractions, percentage), basic log · **Day:** GA rotation me (har din ke page pe us din ka GA topic likha hota hai)

## Ye topic kyun?

GATE GA ke 10 questions me se lagbhag 3–4 seedhe arithmetic hote hain: ratio, mixture, percentage, average, time–work, log/digits, chhoti probability, growth aur estimation. 1-mark wale ek step ke hote hain; 2-mark wale me 2–3 steps jodne padte hain (jaise election ya mixture). Formulas chhote hain — galti **"kya poocha hai"** padhne me hoti hai (part vs total, final vs added). Ye lesson har method ko "kyun" ke saath sikhata hai taaki tum ratna band karo.

## Picture se samjho

Ratio ko **dabbe (boxes)** ki tarah socho. "Boys : Girls = 5 : 7" ka matlab hai: kuch equal size ke dabbe hain, boys ko 5 mile, girls ko 7. Har dabba ek "part" hai.

<figure class="fig">
<svg viewBox="0 0 520 170" xmlns="http://www.w3.org/2000/svg">
<text x="20" y="45" fill="currentColor" font-size="14">Boys</text>
<rect x="80" y="25" width="40" height="30" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<rect x="120" y="25" width="40" height="30" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<rect x="160" y="25" width="40" height="30" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<rect x="200" y="25" width="40" height="30" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<rect x="240" y="25" width="40" height="30" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="300" y="45" style="fill:var(--info)" font-size="13">5 parts</text>
<text x="20" y="100" fill="currentColor" font-size="14">Girls</text>
<rect x="80" y="80" width="40" height="30" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<rect x="120" y="80" width="40" height="30" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<rect x="160" y="80" width="40" height="30" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<rect x="200" y="80" width="40" height="30" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<rect x="240" y="80" width="40" height="30" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<rect x="280" y="80" width="40" height="30" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<rect x="320" y="80" width="40" height="30" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<text x="380" y="100" style="fill:var(--mark)" font-size="13">7 parts = 21</text>
<text x="100" y="100" text-anchor="middle" fill="currentColor" font-size="12">3</text>
<text x="100" y="45" text-anchor="middle" fill="currentColor" font-size="12">3</text>
<text x="260" y="145" text-anchor="middle" fill="currentColor" font-size="13">1 part = 21 ÷ 7 = 3 → total = 12 parts = 36</text>
</svg>
<figcaption>Ratio = equal dabbe. Pehle ek dabbe ki value nikalo, phir jitne dabbe poochhe utne se guna karo.</figcaption>
</figure>

Dekho, "21 girls" se seedha "1 part = 3" mil gaya. Ab boys = 5 × 3 = 15, total = 12 × 3 = 36. Question "how many students" poochhta hai — yaani **total** 36, boys 15 nahi.

Doosri picture **alligation** (do strength ko milana) ki hai. Ek kamzor (weak) aur ek strong solution milao, beech ka mean milta hai. Mean jis taraf zyada kheencha jaata hai, us cheez ki quantity zyada hai.

<figure class="fig">
<svg viewBox="0 0 520 200" xmlns="http://www.w3.org/2000/svg">
<text x="110" y="30" text-anchor="middle" fill="currentColor" font-size="14">Weak W = 30%</text>
<text x="410" y="30" text-anchor="middle" fill="currentColor" font-size="14">Strong S = 70%</text>
<text x="260" y="100" text-anchor="middle" style="fill:var(--mark)" font-size="15">Mean M = 40%</text>
<line x1="140" y1="40" x2="380" y2="160" stroke="currentColor" stroke-width="1.5"/>
<line x1="380" y1="40" x2="140" y2="160" stroke="currentColor" stroke-width="1.5"/>
<text x="110" y="180" text-anchor="middle" style="fill:var(--good)" font-size="14">S − M = 30</text>
<text x="410" y="180" text-anchor="middle" style="fill:var(--good)" font-size="14">M − W = 10</text>
<text x="260" y="196" text-anchor="middle" style="fill:var(--muted)" font-size="12">weak : strong = 30 : 10 = 3 : 1</text>
</svg>
<figcaption>Cross (X) diagram: diagonal ke ant me difference likho. Weak ke neeche (S − M), strong ke neeche (M − W).</figcaption>
</figure>

Mean 40 weak (30) ke bahut paas hai, toh weak solution zyada hona chahiye — aur sach me weak : strong = 3 : 1 aaya. Ye "kis taraf paas" wala sense tumhe check deta hai ki ratio ulta toh nahi likh diya.

## Concept step-by-step

### 1. Ratio: ek part nikalo

**Idea:** Ratio $a : b$ batata hai ki cheez $a + b$ equal hisson me bati hai.

**Formula:** Total $T$ ho toh ek part $= \dfrac{T}{a+b}$. Agar sirf ek hissa ($b$ wala) $= B$ diya ho, toh ek part $= B/b$.

**Example:** Boys : Girls = 5 : 7, girls = 21. Ek part = 21/7 = 3. Total = (5+7) × 3 = **36**.

<figure class="fig">
<svg viewBox="0 0 440 116" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="115" y="22" text-anchor="middle" style="fill:var(--info)">Boys: 5 dabbe</text>
<text x="295" y="22" text-anchor="middle" style="fill:var(--mark)">Girls: 7 dabbe = 21</text>
<rect x="40" y="30" width="30" height="28" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="2"/>
<rect x="70" y="30" width="30" height="28" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="2"/>
<rect x="100" y="30" width="30" height="28" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="2"/>
<rect x="130" y="30" width="30" height="28" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="2"/>
<rect x="160" y="30" width="30" height="28" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)" stroke-width="2"/>
<rect x="190" y="30" width="30" height="28" style="fill:var(--mark);fill-opacity:0.12;stroke:var(--mark)" stroke-width="2"/>
<rect x="220" y="30" width="30" height="28" style="fill:var(--mark);fill-opacity:0.12;stroke:var(--mark)" stroke-width="2"/>
<rect x="250" y="30" width="30" height="28" style="fill:var(--mark);fill-opacity:0.12;stroke:var(--mark)" stroke-width="2"/>
<rect x="280" y="30" width="30" height="28" style="fill:var(--mark);fill-opacity:0.12;stroke:var(--mark)" stroke-width="2"/>
<rect x="310" y="30" width="30" height="28" style="fill:var(--mark);fill-opacity:0.12;stroke:var(--mark)" stroke-width="2"/>
<rect x="340" y="30" width="30" height="28" style="fill:var(--mark);fill-opacity:0.12;stroke:var(--mark)" stroke-width="2"/>
<rect x="370" y="30" width="30" height="28" style="fill:var(--mark);fill-opacity:0.12;stroke:var(--mark)" stroke-width="2"/>
<text x="55" y="49" text-anchor="middle" fill="currentColor">3</text>
<text x="85" y="49" text-anchor="middle" fill="currentColor">3</text>
<text x="115" y="49" text-anchor="middle" fill="currentColor">3</text>
<text x="145" y="49" text-anchor="middle" fill="currentColor">3</text>
<text x="175" y="49" text-anchor="middle" fill="currentColor">3</text>
<text x="205" y="49" text-anchor="middle" fill="currentColor">3</text>
<text x="235" y="49" text-anchor="middle" fill="currentColor">3</text>
<text x="265" y="49" text-anchor="middle" fill="currentColor">3</text>
<text x="295" y="49" text-anchor="middle" fill="currentColor">3</text>
<text x="325" y="49" text-anchor="middle" fill="currentColor">3</text>
<text x="355" y="49" text-anchor="middle" fill="currentColor">3</text>
<text x="385" y="49" text-anchor="middle" fill="currentColor">3</text>
<path d="M40 64v6h360v-6" style="fill:none;stroke:var(--muted)" stroke-width="1.5"/>
<text x="220" y="88" text-anchor="middle" fill="currentColor">Ek dabba = 21 ÷ 7 = 3</text>
<text x="220" y="108" text-anchor="middle" style="fill:var(--good)">Total = 12 dabbe × 3 = 36 (boys 15 + girls 21)</text>
</svg>
<figcaption>12 barabar dabbe: girls ke 7 dabbe = 21, toh ek dabba = 3. Total poocha hai, isliye 12 × 3 = 36.</figcaption>
</figure>

**Dhyan do:** "how many" ke baad wala noun underline karo — students (total), boys (part), ya difference?

### 2. Mixture: jo nahi daala, woh fixed hai

**Idea:** Agar sirf paani daal rahe ho, toh doodh ki quantity **badalti nahi**. Naya ratio usi fixed cheez par set karo.

**Method:** (1) Purani quantities nikalo. (2) Fixed component ko naye ratio me rakho. (3) Doosra component nikalo. (4) Answer = naya − purana.

**Example:** 60 L mixture, milk : water = 7 : 3 → milk 42, water 18. Naya ratio 3 : 2 chahiye, milk 42 fixed. 3 parts = 42 → 1 part = 14 → water = 28. Daalna = 28 − 18 = **10 L**.

<figure class="fig">
<svg viewBox="0 0 440 150" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="40" y="16" fill="currentColor">Pehle: milk : water = 7 : 3 (60 L)</text>
<rect x="40" y="22" width="210" height="26" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="250" y="22" width="90" height="26" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)" stroke-width="2"/>
<text x="145" y="40" text-anchor="middle" fill="currentColor">Milk 42</text>
<text x="295" y="40" text-anchor="middle" fill="currentColor">Water 18</text>
<text x="40" y="72" fill="currentColor">Baad: 3 : 2 chahiye, milk wahi 42</text>
<rect x="40" y="78" width="210" height="26" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="250" y="78" width="90" height="26" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)" stroke-width="2"/>
<rect x="340" y="78" width="50" height="26" style="fill:var(--good);fill-opacity:0.4;stroke:var(--good)" stroke-width="2"/>
<path d="M110 78v26M180 78v26M320 78v26" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
<text x="145" y="96" text-anchor="middle" fill="currentColor">Milk 42</text>
<text x="285" y="96" text-anchor="middle" fill="currentColor">18</text>
<text x="365" y="96" text-anchor="middle" style="fill:var(--good)" font-weight="bold">+10</text>
<line x1="250" y1="18" x2="250" y2="108" style="stroke:var(--info)" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="40" y="124" fill="currentColor">1 dabba = 42 ÷ 3 = 14 → water = 2 × 14 = 28</text>
<text x="40" y="142" style="fill:var(--good)">Daalna = 28 − 18 = 10 L (28 nahi)</text>
</svg>
<figcaption>Milk 42 dono bars me same hai. Naye ratio 3 : 2 me water 28 chahiye; pehle se 18 tha, toh sirf hara hissa (10 L) daalna hai.</figcaption>
</figure>

**Dhyan do:** 28 likh dena (final water) galat hai — question "how much must be **added**" hai.

### 3. Alligation

**Idea:** Do strength $W$ (weak) aur $S$ (strong) milao, result $M$.

**Formula:** $\text{weak} : \text{strong} = (S - M) : (M - W)$.

**Kyun:** Weak ki quantity $x$, strong ki $y$. Total "strength" balance: $Wx + Sy = M(x+y)$. Rearrange: $x(M - W) = y(S - M)$, isliye $x/y = (S-M)/(M-W)$.

**Example:** 30% acid aur 70% acid se 40% banana hai, strong = 20 L. weak : strong = (70−40) : (40−30) = 3 : 1. Toh weak = 3 × 20 = **60 L**.

<figure class="fig">
<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="90" y="22" text-anchor="middle" fill="currentColor">Weak 30%</text>
<text x="330" y="22" text-anchor="middle" fill="currentColor">Strong 70%</text>
<text x="210" y="67" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">Mean 40%</text>
<line x1="120" y1="30" x2="174" y2="50.4" style="stroke:var(--muted)" stroke-width="1.5"/>
<line x1="300" y1="30" x2="246" y2="50.4" style="stroke:var(--muted)" stroke-width="1.5"/>
<line x1="246" y1="77.6" x2="293.5" y2="95.5" style="stroke:var(--muted)" stroke-width="1.5"/>
<polygon points="300,98 290,99 293.2,90.6" style="fill:var(--muted);stroke:var(--muted)" stroke-width="1"/>
<line x1="174" y1="77.6" x2="126.5" y2="95.5" style="stroke:var(--muted)" stroke-width="1.5"/>
<polygon points="120,98 126.8,90.6 130,99" style="fill:var(--muted);stroke:var(--muted)" stroke-width="1"/>
<text x="90" y="118" text-anchor="middle" style="fill:var(--good)">70 − 40 = 30</text>
<text x="330" y="118" text-anchor="middle" style="fill:var(--good)">40 − 30 = 10</text>
<text x="210" y="142" text-anchor="middle" fill="currentColor">weak : strong = 30 : 10 = 3 : 1 → 60 L : 20 L</text>
</svg>
<figcaption>Diagonal ke us paar difference likho: weak ke neeche 30, strong ke neeche 10. Weak : strong = 3 : 1, toh 20 L strong ke saath 60 L weak.</figcaption>
</figure>

**Dhyan do:** Ratio ulta likhna (1 : 3) bahut common hai. Check: mean weak ke paas hai toh weak zyada hona chahiye.

### 4. Successive percentage change: multiply karo

**Idea:** Doosra % change purane value par nahi, **naye** value par lagta hai. Isliye % add nahi hote.

**Formula:** $p$ phir $q$ change → final factor $(1+p)(1+q)$. Net change $= (1+p)(1+q) - 1$.

**Example:** +20% phir −20%: $1.2 \times 0.8 = 0.96$ → net **−4%**, zero nahi.

<figure class="fig">
<svg viewBox="0 0 450 144" xmlns="http://www.w3.org/2000/svg" font-size="13">
<rect x="20" y="20" width="260" height="24" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<text x="28" y="37" fill="currentColor">Start</text>
<text x="340" y="37" fill="currentColor">= 100</text>
<rect x="20" y="54" width="260" height="24" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="280" y="54" width="52" height="24" style="fill:var(--good);fill-opacity:0.4;stroke:var(--good)" stroke-width="2"/>
<text x="28" y="71" fill="currentColor">100 ka +20%</text>
<text x="306" y="71" text-anchor="middle" style="fill:var(--good)" font-weight="bold">+20</text>
<text x="340" y="71" fill="currentColor">= 120</text>
<rect x="20" y="88" width="249.6" height="24" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="269.6" y="88" width="62.4" height="24" style="fill:none;stroke:var(--bad)" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="28" y="105" fill="currentColor">120 ka −20%</text>
<text x="300.8" y="105" text-anchor="middle" style="fill:var(--bad)" font-weight="bold">−24</text>
<text x="340" y="105" fill="currentColor">= 96</text>
<line x1="280" y1="12" x2="280" y2="118" style="stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="225" y="136" text-anchor="middle" style="fill:var(--mark)">Net: 1.2 × 0.8 = 0.96 → −4%, zero nahi</text>
</svg>
<figcaption>Pehla 20% 100 par laga (+20), doosra 20% 120 par laga (−24). Isliye bar 100 wali line par wapas nahi aata, 96 par rukta hai.</figcaption>
</figure>

**Dhyan do:** Revenue wala shortcut bhi isi se aata hai: price $c$ fraction se kam, toh quantity factor $> \dfrac{1}{1-c}$ chahiye (20% cut → quantity 1.25 guna se zyada).

### 5. Digits aur logs

**Idea:** $10^k$ me $k+1$ digits hote hain ($10^2 = 100$ → 3 digits). Jo number $10^k$ aur $10^{k+1}$ ke beech ho, uske bhi $k+1$ digits.

**Formula:** Digits of $N$ $= \lfloor \log_{10} N \rfloor + 1$. ($\lfloor x \rfloor$ = floor = $x$ se chhota ya barabar sabse bada integer.)

**Log rules:** $\log_b 1 = 0$ (kyunki $b^0 = 1$), $\log_b b^k = k$, $\log_b(1/x) = -\log_b x$, $\log(a^n) = n \log a$.

**Example:** $2^{50}$: $\log_{10} 2^{50} = 50 \times 0.301 = 15.05$. Floor = 15, digits = **16**.
Aur: $\log_2 8 + \log_3 \tfrac19 - \log_5 1 = 3 + (-2) - 0 = $ **1**.

<figure class="fig">
<svg viewBox="0 0 440 120" xmlns="http://www.w3.org/2000/svg" font-size="13">
<rect x="70" y="44" width="150" height="28" style="fill:var(--muted);fill-opacity:0.12;stroke:var(--muted)" stroke-width="1.5"/>
<rect x="220" y="44" width="150" height="28" style="fill:var(--mark);fill-opacity:0.18;stroke:var(--mark)" stroke-width="2"/>
<text x="145" y="63" text-anchor="middle" style="fill:var(--muted)">15 digits</text>
<text x="307" y="63" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">16 digits</text>
<line x1="227.5" y1="30" x2="227.5" y2="72" style="stroke:var(--info)" stroke-width="2"/>
<circle cx="227.5" cy="30" r="4" style="fill:var(--info);stroke:var(--info)" stroke-width="1"/>
<text x="237.5" y="29" style="fill:var(--info)" font-size="15">2⁵⁰: log = 15.05</text>
<text x="70" y="91" text-anchor="middle" fill="currentColor" font-size="15">10¹⁴</text>
<text x="220" y="91" text-anchor="middle" fill="currentColor" font-size="15">10¹⁵</text>
<text x="370" y="91" text-anchor="middle" fill="currentColor" font-size="15">10¹⁶</text>
<text x="220" y="112" text-anchor="middle" fill="currentColor">floor(15.05) = 15 → digits = 15 + 1 = 16 (15 nahi)</text>
</svg>
<figcaption>10¹⁵ se 10¹⁶ ke beech har number ke 16 digits hote hain. 2⁵⁰ ka log 15.05 hai, yaani isi patti me: digits = 15 + 1 = 16.</figcaption>
</figure>

**Dhyan do:** 15 likhna (floor bhool kar +1 nahi karna) — sabse common galti.

### 6. Averages: hamesha sum me socho

**Idea:** Average khud ek "jodne layak" cheez nahi hai. Sum jodne/ghatane layak hai.

**Formula:** Sum $= n \times$ mean. Removed number $= n \cdot \text{old mean} - (n-1)\cdot\text{new mean}$.

**Example:** 5 numbers ka average 18 → sum 90. Ek hataya, 4 ka average 16 → sum 64. Hataya gaya = 90 − 64 = **26**.

<figure class="fig">
<svg viewBox="0 0 440 112" xmlns="http://www.w3.org/2000/svg" font-size="13">
<rect x="20" y="12" width="50" height="28" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="70" y="12" width="50" height="28" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="120" y="12" width="50" height="28" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="170" y="12" width="50" height="28" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="220" y="12" width="50" height="28" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<text x="45" y="31" text-anchor="middle" fill="currentColor">18</text>
<text x="95" y="31" text-anchor="middle" fill="currentColor">18</text>
<text x="145" y="31" text-anchor="middle" fill="currentColor">18</text>
<text x="195" y="31" text-anchor="middle" fill="currentColor">18</text>
<text x="245" y="31" text-anchor="middle" fill="currentColor">18</text>
<text x="282" y="31" fill="currentColor">sum = 5 × 18 = 90</text>
<rect x="20" y="54" width="50" height="28" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="70" y="54" width="50" height="28" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="120" y="54" width="50" height="28" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<rect x="170" y="54" width="50" height="28" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="2"/>
<text x="45" y="73" text-anchor="middle" fill="currentColor">16</text>
<text x="95" y="73" text-anchor="middle" fill="currentColor">16</text>
<text x="145" y="73" text-anchor="middle" fill="currentColor">16</text>
<text x="195" y="73" text-anchor="middle" fill="currentColor">16</text>
<rect x="220" y="54" width="50" height="28" style="fill:var(--mark);fill-opacity:0.25;stroke:var(--mark)" stroke-width="2" stroke-dasharray="5 3"/>
<text x="245" y="73" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">26</text>
<text x="282" y="73" fill="currentColor">sum = 4 × 16 = 64</text>
<text x="220" y="104" text-anchor="middle" style="fill:var(--mark)">Hataya = 90 − 64 = 26 (18 − 16 = 2 galat)</text>
</svg>
<figcaption>Average ko barabar dabbon ka sum samjho: pehle 5 × 18 = 90, baad me 4 × 16 = 64. Jo sum kam hua (26) wahi hataya gaya number hai.</figcaption>
</figure>

**Dhyan do:** "18 − 16 = 2" — averages ko seedha ghatana bilkul galat hai.

### 7. Time and work: rates add karo

**Idea:** Jo kaam $a$ din me poora karta hai, woh roz $1/a$ kaam karta hai. Ye "rate" hai. Do log saath ho toh **rates** judte hain, din nahi.

**Formula:** Saath rate $= \dfrac1a + \dfrac1b$; time $= \dfrac{1}{\text{rate}}$. Pipe jo khaali kare, uska rate minus.

**Example:** A 12 din, B 18 din. Saath rate $= \frac1{12} + \frac1{18} = \frac{5}{36}$. 4 din me $\frac{20}{36} = \frac59$ kaam. Bacha $\frac49$. B akela: $\frac49 \div \frac1{18} = $ **8 din**.

<figure class="fig">
<svg viewBox="0 0 440 116" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="40" y="24" fill="currentColor">saath 4 din = 20</text>
<text x="400" y="24" text-anchor="end" style="fill:var(--mark)">B akela: 16 ÷ 2 = 8 din</text>
<rect x="40" y="32" width="30" height="30" style="fill:var(--info);fill-opacity:0.35;stroke:var(--info)" stroke-width="1.5"/>
<rect x="70" y="32" width="20" height="30" style="fill:var(--mark);fill-opacity:0.35;stroke:var(--mark)" stroke-width="1.5"/>
<rect x="90" y="32" width="30" height="30" style="fill:var(--info);fill-opacity:0.35;stroke:var(--info)" stroke-width="1.5"/>
<rect x="120" y="32" width="20" height="30" style="fill:var(--mark);fill-opacity:0.35;stroke:var(--mark)" stroke-width="1.5"/>
<rect x="140" y="32" width="30" height="30" style="fill:var(--info);fill-opacity:0.35;stroke:var(--info)" stroke-width="1.5"/>
<rect x="170" y="32" width="20" height="30" style="fill:var(--mark);fill-opacity:0.35;stroke:var(--mark)" stroke-width="1.5"/>
<rect x="190" y="32" width="30" height="30" style="fill:var(--info);fill-opacity:0.35;stroke:var(--info)" stroke-width="1.5"/>
<rect x="220" y="32" width="20" height="30" style="fill:var(--mark);fill-opacity:0.35;stroke:var(--mark)" stroke-width="1.5"/>
<rect x="240" y="32" width="160" height="30" style="fill:var(--mark);fill-opacity:0.1;stroke:var(--mark)" stroke-width="1.5"/>
<path d="M260 32v30M280 32v30M300 32v30M320 32v30M340 32v30M360 32v30M380 32v30" style="fill:none;stroke:var(--mark)" stroke-width="1"/>
<path d="M40 66v5h200v-5" style="fill:none;stroke:var(--muted)" stroke-width="1.5"/>
<text x="40" y="86" text-anchor="middle" style="fill:var(--muted)">0</text>
<text x="240" y="86" text-anchor="middle" style="fill:var(--muted)">20</text>
<text x="400" y="86" text-anchor="middle" style="fill:var(--muted)">36</text>
<text x="20" y="108" fill="currentColor">Kaam = 36 hisse:</text>
<text x="160" y="108" style="fill:var(--info)">A roz 3 (1/12)</text>
<text x="290" y="108" style="fill:var(--mark)">B roz 2 (1/18)</text>
</svg>
<figcaption>Poora kaam 36 hisson ki tanki hai. Saath me roz 3 + 2 = 5 hisse bharte hain (4 din = 20); bache 16 hisse B akela roz 2 ki rate se 8 din me bharta hai.</figcaption>
</figure>

**Dhyan do:** "(12 + 18)/2 = 15 din saath me" — galat. Do log saath ho toh time kam hona chahiye, dono se kam.

### 8. Speed, distance, time (bonus, same rate idea)

**Idea:** Speed bhi ek rate hai: distance ÷ time.

**Formula:** Equal distance do speeds $a$ aur $b$ se → average speed $= \dfrac{2ab}{a+b}$ (simple average nahi). Kyun: total distance $2d$, total time $\frac da + \frac db$.

**Example:** Jaate 40 km/h, aate 60 km/h → $\frac{2 \times 40 \times 60}{100} = $ **48 km/h**, 50 nahi.

<figure class="fig">
<svg viewBox="0 0 440 122" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="220" y="14" text-anchor="middle" style="fill:var(--info)">jaate: 120 km, 40 km/h → 3 h</text>
<line x1="60" y1="22" x2="373" y2="22" style="stroke:var(--info)" stroke-width="2"/>
<polygon points="380,22 371,26.5 371,17.5" style="fill:var(--info);stroke:var(--info)" stroke-width="1"/>
<text x="220" y="44" text-anchor="middle" style="fill:var(--mark)">aate: 120 km, 60 km/h → 2 h</text>
<line x1="380" y1="52" x2="67" y2="52" style="stroke:var(--mark)" stroke-width="2"/>
<polygon points="60,52 69,47.5 69,56.5" style="fill:var(--mark);stroke:var(--mark)" stroke-width="1"/>
<rect x="40" y="66" width="216" height="26" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)" stroke-width="2"/>
<rect x="256" y="66" width="144" height="26" style="fill:var(--mark);fill-opacity:0.2;stroke:var(--mark)" stroke-width="2"/>
<path d="M112 66v26M184 66v26M328 66v26" style="fill:none;stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
<text x="148" y="84" text-anchor="middle" fill="currentColor">3 h slow</text>
<text x="292" y="84" text-anchor="middle" fill="currentColor">2 h fast</text>
<text x="220" y="114" text-anchor="middle" style="fill:var(--good)">Total 240 km ÷ 5 h = 48 km/h (50 nahi)</text>
</svg>
<figcaption>Doori dono taraf same hai (maan lo 120 km), par 40 km/h par 3 ghante lagte hain aur 60 km/h par sirf 2. Zyada time slow speed par beeta, isliye average 48 hai, 50 nahi.</figcaption>
</figure>

**Dhyan do:** Slow speed par zyada **time** lagta hai, isliye average uski taraf jhukta hai.

### 9. Dice/coin probability: ordered outcomes gino

**Idea:** Do dice = 36 equally likely **ordered** pairs (pehla die, doosra die). Sum equally likely nahi hote.

**Example:** Sum 8: (2,6), (3,5), (4,4), (5,3), (6,2) = 5 → $P = \frac5{36}$. Sum 7 me 6 pairs → $\frac6{36} = \frac16$ (sabse likely sum).

<figure class="fig">
<svg viewBox="0 0 400 160" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="10" y="12" style="fill:var(--muted)" font-size="12">row = die 1, column = die 2</text>
<text x="74" y="27" text-anchor="middle" style="fill:var(--muted)" font-size="12">1</text>
<text x="94" y="27" text-anchor="middle" style="fill:var(--muted)" font-size="12">2</text>
<text x="114" y="27" text-anchor="middle" style="fill:var(--muted)" font-size="12">3</text>
<text x="134" y="27" text-anchor="middle" style="fill:var(--muted)" font-size="12">4</text>
<text x="154" y="27" text-anchor="middle" style="fill:var(--muted)" font-size="12">5</text>
<text x="174" y="27" text-anchor="middle" style="fill:var(--muted)" font-size="12">6</text>
<text x="54" y="46" text-anchor="middle" style="fill:var(--muted)" font-size="12">1</text>
<text x="54" y="66" text-anchor="middle" style="fill:var(--muted)" font-size="12">2</text>
<text x="54" y="86" text-anchor="middle" style="fill:var(--muted)" font-size="12">3</text>
<text x="54" y="106" text-anchor="middle" style="fill:var(--muted)" font-size="12">4</text>
<text x="54" y="126" text-anchor="middle" style="fill:var(--muted)" font-size="12">5</text>
<text x="54" y="146" text-anchor="middle" style="fill:var(--muted)" font-size="12">6</text>
<path d="M164 32h20v20h-20zM144 52h20v20h-20zM124 72h20v20h-20zM104 92h20v20h-20zM84 112h20v20h-20zM64 132h20v20h-20z" style="fill:var(--info);fill-opacity:0.45;stroke:var(--info)" stroke-width="1"/>
<path d="M164 52h20v20h-20zM144 72h20v20h-20zM124 92h20v20h-20zM104 112h20v20h-20zM84 132h20v20h-20z" style="fill:var(--mark);fill-opacity:0.45;stroke:var(--mark)" stroke-width="1"/>
<path d="M64 32h20v20h-20z" style="fill:var(--muted);fill-opacity:0.45;stroke:var(--muted)" stroke-width="1"/>
<path d="M84 32v120M64 52h120M104 32v120M64 72h120M124 32v120M64 92h120M144 32v120M64 112h120M164 32v120M64 132h120" style="fill:none;stroke:var(--muted)" stroke-width="0.8"/>
<rect x="64" y="32" width="120" height="120" style="fill:none;stroke:currentColor" stroke-width="1.5"/>
<text x="204" y="56" style="fill:var(--info)">Sum 7: 6 khane = 6/36</text>
<text x="204" y="80" style="fill:var(--mark)">Sum 8: 5 khane = 5/36</text>
<text x="204" y="104" style="fill:var(--muted)">Sum 2: 1 khana = 1/36</text>
<text x="204" y="138" fill="currentColor">Total = 36 ordered pairs</text>
</svg>
<figcaption>Row = pehla die, column = doosra die: 36 barabar khane. Sum 7 ki tirchhi line me 6 khane hain, sum 8 me 5, sum 2 me sirf 1 — isliye sums equally likely nahi.</figcaption>
</figure>

**Dhyan do:** "Sum 2 se 12 tak 11 values, toh har ek 1/11" — galat; sum 2 ka sirf ek pair hai, sum 7 ke chhe.

### 10. Compound growth aur rule of 72

**Idea:** Har saal $r$ badhna = har saal $(1+r)$ se guna. $n$ saal baad factor $(1+r)^n$.

**Shortcut:** Double hone me lagbhag $72/r$ saal (r percent me). Ye sirf **estimate** hai — dono paas wale integer years check karo.

**Example:** 10% growth: $72/10 = 7.2$. Check: $1.1^7 = 1.949 < 2$, $1.1^8 = 2.144 > 2$. Pehli baar double se zyada: **8 saal**.

<figure class="fig">
<svg viewBox="0 0 440 140" xmlns="http://www.w3.org/2000/svg" font-size="13">
<path d="M40 118H430" style="fill:none;stroke:currentColor" stroke-width="1.5"/>
<rect x="50" y="76" width="28" height="42" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="1.5"/>
<rect x="92" y="71.8" width="28" height="46.2" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="1.5"/>
<rect x="134" y="67.2" width="28" height="50.8" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="1.5"/>
<rect x="176" y="62.1" width="28" height="55.9" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="1.5"/>
<rect x="218" y="56.5" width="28" height="61.5" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="1.5"/>
<rect x="260" y="50.4" width="28" height="67.6" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="1.5"/>
<rect x="302" y="43.6" width="28" height="74.4" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)" stroke-width="1.5"/>
<rect x="344" y="36.2" width="28" height="81.8" style="fill:var(--bad);fill-opacity:0.3;stroke:var(--bad)" stroke-width="1.5"/>
<rect x="386" y="28" width="28" height="90" style="fill:var(--good);fill-opacity:0.3;stroke:var(--good)" stroke-width="1.5"/>
<text x="64" y="133" text-anchor="middle" style="fill:var(--muted)" font-size="12">0</text>
<text x="106" y="133" text-anchor="middle" style="fill:var(--muted)" font-size="12">1</text>
<text x="148" y="133" text-anchor="middle" style="fill:var(--muted)" font-size="12">2</text>
<text x="190" y="133" text-anchor="middle" style="fill:var(--muted)" font-size="12">3</text>
<text x="232" y="133" text-anchor="middle" style="fill:var(--muted)" font-size="12">4</text>
<text x="274" y="133" text-anchor="middle" style="fill:var(--muted)" font-size="12">5</text>
<text x="316" y="133" text-anchor="middle" style="fill:var(--muted)" font-size="12">6</text>
<text x="358" y="133" text-anchor="middle" style="fill:var(--muted)" font-size="12">7</text>
<text x="400" y="133" text-anchor="middle" style="fill:var(--muted)" font-size="12">8</text>
<line x1="40" y1="34" x2="430" y2="34" style="stroke:var(--mark)" stroke-width="1.5" stroke-dasharray="6 4"/>
<text x="8" y="28" style="fill:var(--mark)">2× (double)</text>
<text x="64" y="71" text-anchor="middle" fill="currentColor" font-size="12">1.00</text>
<text x="358" y="20" text-anchor="middle" style="fill:var(--bad)" font-size="12">1.949</text>
<text x="400" y="20" text-anchor="middle" style="fill:var(--good)" font-size="12">2.144</text>
<text x="4" y="133" style="fill:var(--muted)" font-size="12">saal</text>
</svg>
<figcaption>Har saal bar 1.1 guna hota hai. Saal 7 par 1.949 (2× line se neeche), saal 8 par 2.144 (upar) — isliye answer 8 hai, rule of 72 wala 7 nahi.</figcaption>
</figure>

**Dhyan do:** 7 likhna (rule of 72 ko round karke) — off-by-one trap.

### 11. Estimation aur number series

**Estimation:** Har number ko 1–2 significant figures me round karo aur power of 10 alag rakho.
$\dfrac{49.8 \times 0.0198}{0.251} \approx \dfrac{50 \times 2\times10^{-2}}{2.5 \times 10^{-1}} = \dfrac{1}{0.25} = 4$. (Exact ≈ 3.93.)

**Series:** Differences dekho, ya ratio, ya $2^n$ / squares ke paas. 3, 7, 15, 31, 63: differences 4, 8, 16, 32 (double ho rahe) → agla difference 64 → **127**. Ya pattern "×2 + 1" ($2^n - 1$).

<figure class="fig">
<svg viewBox="0 0 480 134" xmlns="http://www.w3.org/2000/svg" font-size="13">
<text x="60" y="18" text-anchor="middle" fill="currentColor">49.8</text>
<text x="115" y="18" text-anchor="middle" fill="currentColor">×</text>
<text x="180" y="18" text-anchor="middle" fill="currentColor">0.0198</text>
<text x="245" y="18" text-anchor="middle" fill="currentColor">÷</text>
<text x="310" y="18" text-anchor="middle" fill="currentColor">0.251</text>
<text x="60" y="36" text-anchor="middle" style="fill:var(--muted)">↓</text>
<text x="180" y="36" text-anchor="middle" style="fill:var(--muted)">↓</text>
<text x="310" y="36" text-anchor="middle" style="fill:var(--muted)">↓</text>
<text x="60" y="54" text-anchor="middle" style="fill:var(--info)">50</text>
<text x="115" y="54" text-anchor="middle" style="fill:var(--info)">×</text>
<text x="180" y="54" text-anchor="middle" style="fill:var(--info)">2×10⁻²</text>
<text x="245" y="54" text-anchor="middle" style="fill:var(--info)">÷</text>
<text x="310" y="54" text-anchor="middle" style="fill:var(--info)">2.5×10⁻¹</text>
<text x="346" y="54" style="fill:var(--good)">≈ 4 (exact 3.93)</text>
<line x1="20" y1="66" x2="460" y2="66" style="stroke:var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
<text x="40" y="124" text-anchor="middle" fill="currentColor">3</text>
<text x="110" y="124" text-anchor="middle" fill="currentColor">7</text>
<text x="180" y="124" text-anchor="middle" fill="currentColor">15</text>
<text x="250" y="124" text-anchor="middle" fill="currentColor">31</text>
<text x="320" y="124" text-anchor="middle" fill="currentColor">63</text>
<text x="390" y="124" text-anchor="middle" style="fill:var(--mark)" font-weight="bold">127</text>
<path d="M52 108Q75 86 98 108" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<path d="M122 108Q145 86 168 108" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<path d="M192 108Q215 86 238 108" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<path d="M262 108Q285 86 308 108" style="fill:none;stroke:var(--info)" stroke-width="1.5"/>
<path d="M332 108Q355 86 378 108" style="fill:none;stroke:var(--mark)" stroke-width="1.5"/>
<text x="75" y="90" text-anchor="middle" style="fill:var(--info)">+4</text>
<text x="145" y="90" text-anchor="middle" style="fill:var(--info)">+8</text>
<text x="215" y="90" text-anchor="middle" style="fill:var(--info)">+16</text>
<text x="285" y="90" text-anchor="middle" style="fill:var(--info)">+32</text>
<text x="355" y="90" text-anchor="middle" style="fill:var(--mark)">+64</text>
<text x="416" y="124" style="fill:var(--muted)">gap ×2</text>
</svg>
<figcaption>Upar: har number ko round karke power of 10 alag rakho, answer lagbhag 4. Neeche: gaps 4, 8, 16, 32 double ho rahe hain, agla gap 64, toh 63 + 64 = 127.</figcaption>
</figure>

**Dhyan do:** Estimation me decimal ka ek place khona = answer 10 guna galat. Isliye $a \times 10^k$ form likho.

## Solved examples

**Example 1 (MCQ, 1 mark, easy):** In a bag, the ratio of red to blue balls is 4 : 9. If there are 36 blue balls, how many balls are in the bag?
(A) 16  (B) 36  (C) 52  (D) 117

**Soch:** Ratio + ek hissa diya → ek part nikalo. Noun "balls in the bag" = total.

**Solution:**
1. Blue = 9 parts = 36 → 1 part = 4.
2. Total = (4 + 9) × 4 = **52**.
3. Answer: **(C)**.

**Galti kahan hoti hai:** 16 (red) likh dena — part nikal kar ruk jaana. Ya 117 (36 × 13/4) — ratio ulta lagana.

**Example 2 (MCQ, 1 mark, easy):** A shirt's price is raised by 30% and then the new price is reduced by 30%. The final price compared to the original is:
(A) the same  (B) 9% lower  (C) 9% higher  (D) 3% lower

**Soch:** Do successive % changes → factors multiply.

**Solution:**
1. Factor $= 1.3 \times 0.7 = 0.91$.
2. Net $= 0.91 - 1 = -0.09$ → **9% lower**.
3. Answer: **(B)**.

**Galti kahan hoti hai:** +30 − 30 = 0 → (A). Doosra 30% bade price par lagta hai, isliye zyada ghatata hai.

**Example 3 (NAT, 1 mark, medium):** An 80-litre mixture contains milk and water in the ratio 3 : 1. How many litres of water must be added so that the ratio becomes 3 : 2?

**Soch:** Sirf water daal rahe → milk fixed.

**Solution:**
1. Milk = 80 × 3/4 = 60 L, water = 20 L.
2. Naya ratio 3 : 2, milk 60 = 3 parts → 1 part = 20 → water = 40 L.
3. Add = 40 − 20 = **20**.

**Galti kahan hoti hai:** 40 likhna (final water). Ya total 80 ko 3 : 2 me baant kar water = 32 lena — total bhi badal raha hai, isliye fixed cheez sirf milk hai.

**Example 4 (MSQ, 1 mark, medium):** Which of the following statements are correct? (Use $\log_{10} 3 = 0.4771$.)
(A) $3^{20}$ has 10 digits.
(B) When two fair dice are rolled, P(sum = 7) = 1/11.
(C) $\log_4 \tfrac{1}{16} = -2$.
(D) If A alone takes 10 days and B alone takes 15 days, together they take 12.5 days.

**Soch:** Char alag mini-rules: digits, ordered outcomes, log rule, rates.

**Solution:**
1. (A) $20 \times 0.4771 = 9.542$ → floor 9 → digits 10 ✔. (Exact: $3^{20} = 3486784401$.)
2. (B) Sum 7 ke 6 ordered pairs / 36 = 1/6 ✘.
3. (C) $16 = 4^2$, toh $\log_4 \frac1{16} = -2$ ✔.
4. (D) Rate $= \frac1{10} + \frac1{15} = \frac16$ → **6 din** ✘.
5. Answer: **(A) and (C)**.

**Galti kahan hoti hai:** (B) — 11 possible sums ko equally likely maanna. (D) — dono ke din ka average lena.

**Example 5 (NAT, 2 marks, medium):** In a two-candidate election, 5% of the voters on the list did not vote, and 100 of the votes cast were invalid. The winner got 55% of the valid votes and won by 180 votes. How many voters were on the list?

**Soch:** Ulta chalna hai: margin → valid → cast → list. Noun = "voters on the list".

**Solution:**
1. Winner 55%, loser 45% of valid $V$. Margin $= 0.10V = 180$ → $V = 1800$.
2. Votes cast = valid + invalid = 1800 + 100 = 1900.
3. Cast = 95% of list → list $= 1900 / 0.95 = $ **2000**.

**Galti kahan hoti hai:** 1800 (valid) ya 1900 (cast) pe ruk jaana. Teen alag "totals" hain; question sabse bada wala maangta hai.

**Example 6 (NAT, 2 marks, hard):** A sum of money grows at 8% per year, compounded yearly. After how many full years does it **first exceed** twice its initial value?

**Soch:** Doubling → rule of 72 se estimate, phir do integer years check.

**Solution:**
1. Estimate: $72/8 = 9$ saal.
2. Check $n = 9$: $1.08^9 = 1.9990$ — 2 se **thoda kam**.
3. Check $n = 10$: $1.08^{10} = 2.1589 > 2$.
4. Answer: **10**.

**Galti kahan hoti hai:** Rule of 72 ka 9 seedha likh dena. $1.08^9$ sirf 1.999 hai — "exceed" nahi karta.

## Confusions clear karo

**Q:** Mixture me kabhi total fixed hota hai, kabhi ek component — kaise pata?
**A:** Dekho kya **daala ya nikala** ja raha hai. Sirf paani daala → doodh fixed. Mixture nikaal kar paani se replace kiya → total fixed, dono component badalte hain.

**Q:** Alligation ka ratio kaunsa kis taraf likhun?
**A:** Weak ke saamne $(S - M)$, yaani **door wale** ka difference. Sense-check: mean jiske paas, woh cheez zyada.

**Q:** Floor kya hota hai?
**A:** Decimal hata do (positive numbers ke liye): $\lfloor 15.05 \rfloor = 15$, $\lfloor 9.99 \rfloor = 9$. Digits = floor + 1.

**Q:** Rule of 72 kab bharosemand hai?
**A:** Sirf estimate ke liye. Exam me answer integer year hota hai, aur boundary ke paas (jaise 8% par 9 vs 10 saal) galti hoti hai. Hamesha do candidate years compute karo.

**Q:** Work questions me "efficiency" ka kya matlab?
**A:** Efficiency = rate. "A, B se do guna efficient" = A ka rate B ka do guna = A aadhe din leta hai.

**Q:** Average speed hamesha $2ab/(a+b)$?
**A:** Sirf jab dono parts me **distance** barabar ho. Agar **time** barabar ho, toh simple average $(a+b)/2$ sahi hai.

## Khud try karo

**1.** The average of six numbers is 20. When one number is removed, the average of the rest is 18. Find the removed number.

<details><summary>Answer dekho</summary>

Sum before = 6 × 20 = 120. Sum after = 5 × 18 = 90. Removed = 120 − 90 = **30**.

</details>

**2.** Rice at ₹40/kg and ₹60/kg is mixed to get ₹52/kg. In what ratio (cheap : costly)?

<details><summary>Answer dekho</summary>

Alligation: cheap : costly = (60 − 52) : (52 − 40) = 8 : 12 = **2 : 3**. Check: 52 costly ke paas hai, toh costly zyada ✔.

</details>

**3.** Pipe A fills a tank in 6 h, pipe B in 9 h, and pipe C empties it in 12 h. All open together — how long to fill?

<details><summary>Answer dekho</summary>

Rate $= \frac16 + \frac19 - \frac1{12} = \frac{6 + 4 - 3}{36} = \frac{7}{36}$. Time $= \frac{36}{7} \approx$ **5.14 h**.

</details>

**4.** Two fair dice are rolled. P(sum = 9)?

<details><summary>Answer dekho</summary>

Ordered pairs: (3,6), (4,5), (5,4), (6,3) = 4. $P = 4/36 = $ **1/9**.

</details>

**5.** $\dfrac{0.0391 \times 5020}{19.8}$ is closest to: 1, 10, 100, 1000?

<details><summary>Answer dekho</summary>

$\approx \dfrac{4\times10^{-2} \times 5\times10^{3}}{2\times10^{1}} = \dfrac{200}{20} = 10$. Exact ≈ 9.91 → **10**.

</details>

## Ek page me

- Ratio $a : b$: ek part $= T/(a+b)$; pehle underline karo ki part, total ya change poocha hai.
- Mixture: jo component nahi daala, woh fixed; answer = naya − purana.
- Alligation: weak : strong $= (S - M) : (M - W)$; mean jiske paas, woh zyada.
- Successive %: factors multiply; +20% −20% = −4%.
- Price $c$ cut → quantity factor $> 1/(1-c)$ chahiye.
- Digits $= \lfloor \log_{10} N \rfloor + 1$; $\log_b 1 = 0$, $\log_b(1/x) = -\log_b x$.
- Averages: sum $= n \times$ mean; removed $= n\cdot$old $- (n-1)\cdot$new.
- Work: rates add ($1/a + 1/b$), time $= 1/\text{rate}$; emptying pipe minus.
- Equal distances: average speed $= 2ab/(a+b)$.
- Two dice: 36 ordered pairs; P(7) = 6/36, P(8) = 5/36.
- Growth: $(1+r)^n$; rule of 72 sirf estimate — $1.1^7 \approx 1.95$, $1.1^8 \approx 2.14$; $1.08^9 \approx 1.999$.
- Estimation: $a \times 10^k$ form me likho, decimal mat khoo.

Revision ke liye **Short note** tab dekho.
