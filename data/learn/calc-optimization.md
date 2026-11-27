# Maxima, minima, convexity and gradient descent

> **Time:** ~35 min · **Pehle aana chahiye:** derivatives ke rules (product, chain), $f'$ aur $f''$ nikalna, quadratic ka discriminant · **Day:** 24

## Ye topic kyun?
Machine learning ka har model asal me ek optimisation hai: loss ko minimum karo. Iske liye teen cheezen chahiye: minimum/maximum kaise dhoondhte hain, kab "local" minimum hi "global" hota hai (convexity), aur jab formula se solve na ho to computer step-by-step kaise neeche utarta hai (gradient descent). GATE DA me isse 1–2 mark ke NAT/MCQ/MSQ aate hain: closed interval par max/min, convex kahan hai, word problem (fence, box), aur gradient descent ke 1–2 step.

## Picture se samjho
Socho tum ek pahadi raste par chal rahe ho. Jahan rasta upar chadhna band karke neeche utarna shuru karta hai, wahan ek **choti** (local maximum) hai; jahan neeche utarna band karke chadhna shuru hota hai, wahan ek **ghaati** (local minimum) hai. Dono jagah raasta ek pal ke liye bilkul flat hai: slope $f'(x)=0$.

<figure class="fig">
<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<line x1="30" y1="150" x2="300" y2="150" style="stroke:var(--muted)"/>
<line x1="130" y1="10" x2="130" y2="200" style="stroke:var(--muted)"/>
<polyline points="40,133.1 55,123 70,120 85,122.6 100,129.4 115,139 130,150 145,161 160,170.6 175,177.4 190,180 205,177 220,166.9 235,148.4 250,120 265,80.4 280,28.1" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="50" y1="120" x2="90" y2="120" style="stroke:var(--mark)" stroke-dasharray="4,3"/>
<line x1="170" y1="180" x2="210" y2="180" style="stroke:var(--mark)" stroke-dasharray="4,3"/>
<circle cx="70" cy="120" r="4" style="fill:var(--good)"/>
<circle cx="190" cy="180" r="4" style="fill:var(--bad)"/>
<circle cx="40" cy="133.1" r="4" fill="currentColor"/>
<circle cx="280" cy="28.1" r="5" style="fill:var(--good)"/>
<text x="40" y="108" font-size="11" fill="currentColor">local max</text>
<text x="200" y="198" font-size="11" fill="currentColor">local min (abs min)</text>
<text x="12" y="125" font-size="10" fill="currentColor">a</text>
<text x="150" y="25" font-size="11" fill="currentColor">endpoint b: abs max</text>
<text x="230" y="140" font-size="11" fill="currentColor">f</text>
</svg>
<figcaption>f(x) = x³ − 3x on [−1.5, 2.5]. Local max/min par tangent flat (dashed) hai. Par sabse bada value right endpoint par hai, jahan slope 0 nahi hai.</figcaption>
</figure>

Dhyan do: absolute (sabse bada) maximum ek **endpoint** par aaya, jahan $f'\ne0$ hai. Isliye closed interval par sirf $f'=0$ wale points dekhna kaafi nahi; endpoints bhi check karne padte hain.

Doosri picture: kuch functions "katori" (bowl) jaise hote hain — inhe **convex** kehte hain. Katori me sirf ek ghaati hoti hai, isliye jo bhi local minimum mile wahi global hai. Gradient descent ek ball jaisa hai jo katori me slope ke ulti taraf lurhakti hai.

<figure class="fig">
<svg viewBox="0 0 300 210" xmlns="http://www.w3.org/2000/svg">
<line x1="15" y1="180" x2="290" y2="180" style="stroke:var(--muted)"/>
<polyline points="25,55 37.5,78.8 50,100 62.5,118.8 75,135 87.5,148.8 100,160 112.5,168.8 125,175 137.5,178.8 150,180 162.5,178.8 175,175 187.5,168.8 200,160 212.5,148.8 225,135 237.5,118.8 250,100 262.5,78.8 275,55" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="50" y1="100" x2="225" y2="135" style="stroke:var(--bad)" stroke-width="1.8"/>
<circle cx="50" cy="100" r="3.5" style="fill:var(--bad)"/>
<circle cx="225" cy="135" r="3.5" style="fill:var(--bad)"/>
<line x1="165" y1="188" x2="260" y2="112" style="stroke:var(--good)" stroke-width="1.8" stroke-dasharray="6,3"/>
<circle cx="200" cy="160" r="3.5" style="fill:var(--good)"/>
<text x="60" y="88" font-size="11" style="fill:var(--bad)">chord: curve ke upar</text>
<text x="120" y="204" font-size="11" style="fill:var(--good)">tangent: curve ke neeche</text>
<text x="20" y="30" font-size="12" fill="currentColor">convex: y = x²</text>
</svg>
<figcaption>Convex function: do points ko jodne wali chord hamesha curve ke upar, aur har tangent line curve ke neeche rehti hai.</figcaption>
</figure>

Ye do baatein ("chord upar", "tangent neeche") hi convexity ki definition aur sabse kaam ki property hain. Agar curve ulti katori jaisi ho (jaise $-x^2$), to ise **concave** kehte hain.

## Concept step-by-step

### 1. Critical points
Local max/min (ek chhote area me sabse bada/chhota value) sirf in jagah ho sakta hai:
- jahan $f'(x)=0$ (flat tangent), ya
- jahan $f'$ exist nahi karta (kona, jaise $|x|$ ka 0),

aur ye point **domain ke andar** hona chahiye. Inhe **critical points** kehte hain.

Kyun: agar kisi point par $f'(c)>0$ ho, to thoda right jaane se value badhti hai aur left jaane se ghatti hai — to wahan na max ho sakta na min.

Tiny example: $f(x)=x^3-3x^2+4$. $f'=3x^2-6x=3x(x-2)=0$ → $x=0,2$.

<figure class="fig">
<svg viewBox="0 0 430 190" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="calc-optimization-s1-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--good)"/></marker><marker id="calc-optimization-s1-arr-bad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--bad)"/></marker></defs>
<line x1="26" y1="112.2" x2="284" y2="112.2" style="stroke:var(--muted)"/>
<line x1="94" y1="33.6" x2="94" y2="162" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<line x1="210.2" y1="112.2" x2="210.2" y2="162" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<polyline points="32.9,121.3 40,100.1 47.1,82.2 54.2,67.4 61.3,55.7 68.4,46.7 75.5,40.2 82.6,36 89.7,33.9 96.8,33.7 103.9,35.2 111,38.1 118.1,42.3 125.2,47.5 132.3,53.6 139.4,60.2 146.5,67.2 153.5,74.4 160.6,81.5 167.7,88.4 174.8,94.8 181.9,100.5 189,105.3 196.1,109 203.2,111.4 210.3,112.2 217.4,111.3 224.5,108.4 231.6,103.3 238.7,95.8 245.8,85.6 252.9,72.7 260,56.7 267.1,37.4 274.2,14.7" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="64.9" y1="33.6" x2="123" y2="33.6" style="stroke:var(--mark)" stroke-width="1.6" stroke-dasharray="4,3"/>
<line x1="181.2" y1="112.2" x2="239.3" y2="112.2" style="stroke:var(--mark)" stroke-width="1.6" stroke-dasharray="4,3"/>
<circle cx="94" cy="33.6" r="4" style="fill:var(--mark)"/>
<circle cx="210.2" cy="112.2" r="4" style="fill:var(--mark)"/>
<text x="105.6" y="25.6" font-size="12" style="fill:var(--mark)">f′ = 0</text>
<text x="210.2" y="92.6" font-size="12" text-anchor="middle" style="fill:var(--mark)">f′ = 0</text>
<line x1="30" y1="162" x2="284" y2="162" stroke="currentColor"/>
<line x1="94" y1="158" x2="94" y2="166" stroke="currentColor"/>
<text x="94" y="180" font-size="12" text-anchor="middle" fill="currentColor">0</text>
<line x1="210.2" y1="158" x2="210.2" y2="166" stroke="currentColor"/>
<text x="210.2" y="180" font-size="12" text-anchor="middle" fill="currentColor">2</text>
<text x="52" y="151" font-size="13" text-anchor="middle" style="fill:var(--good)">+</text>
<line x1="62" y1="153" x2="78" y2="141" style="stroke:var(--good)" stroke-width="1.8" marker-end="url(#calc-optimization-s1-arr)"/>
<text x="142" y="151" font-size="13" text-anchor="middle" style="fill:var(--bad)">−</text>
<line x1="152" y1="141" x2="168" y2="153" style="stroke:var(--bad)" stroke-width="1.8" marker-end="url(#calc-optimization-s1-arr-bad)"/>
<text x="235" y="151" font-size="13" text-anchor="middle" style="fill:var(--good)">+</text>
<line x1="245" y1="153" x2="261" y2="141" style="stroke:var(--good)" stroke-width="1.8" marker-end="url(#calc-optimization-s1-arr)"/>
<text x="292" y="30" font-size="12" style="fill:var(--info)">f = x³ − 3x² + 4</text>
<text x="292" y="52" font-size="12" fill="currentColor">f′ = 3x(x − 2)</text>
<text x="292" y="80" font-size="12" style="fill:var(--mark)">f′ = 0: x = 0, 2</text>
<text x="292" y="98" font-size="12" style="fill:var(--mark)">(candidates)</text>
<text x="292" y="151" font-size="12" fill="currentColor">← f′ ka sign</text>
</svg>
<figcaption>Jahan tangent flat hai (f′ = 0) wahi critical points hain: x = 0 aur x = 2. Neeche f′ ka sign: + par graph chadhta hai, − par utarta hai.</figcaption>
</figure>

Dhyan do: critical point ka matlab "max ya min pakka" nahi; sirf "candidate". $x^3$ me $f'(0)=0$ hai par 0 na max hai na min.

### 2. Second-derivative test
$f''$ batata hai slope badh raha hai ya ghat raha hai.
- $f''(c)>0$: slope badh raha hai (−, 0, +) → ghaati → **local min**.
- $f''(c)<0$: slope ghat raha hai (+, 0, −) → choti → **local max**.
- $f''(c)=0$: test fail (inconclusive). Tab $f'$ ka sign $c$ ke left aur right dekho: $-\to+$ min, $+\to-$ max, sign same → koi extremum nahi.

Upar wale example me $f''=6x-6$. $f''(0)=-6<0$ → max, $f(0)=4$. $f''(2)=6>0$ → min, $f(2)=8-12+4=0$. Local min **value** $=0$, location $x=2$.

$x^4$ at 0: $f'(0)=0$, $f''(0)=0$ → inconclusive. $f'=4x^3$: left me negative, right me positive → **minimum** hai (aur inflection nahi).

<figure class="fig">
<svg viewBox="0 0 480 160" xmlns="http://www.w3.org/2000/svg">
<polyline points="20,106 26,92.3 32,80.3 38,70.1 44,61.5 50,54.4 56,48.8 62,44.6 68,41.7 74,40 80,39.5 86,40 92,41.5 98,43.9 104,47.1 110,51.1 116,55.7 122,61 128,66.7 134,72.9 140,79.4" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="56" y1="39.5" x2="104" y2="39.5" style="stroke:var(--mark)" stroke-width="1.6" stroke-dasharray="4,3"/>
<circle cx="80" cy="39.5" r="4" style="fill:var(--bad)"/>
<text x="80" y="16" font-size="12" text-anchor="middle" style="fill:var(--bad)">f″ &lt; 0: max</text>
<text x="80" y="130" font-size="12" text-anchor="middle" fill="currentColor">slope: + 0 −</text>
<text x="80" y="150" font-size="12" text-anchor="middle" style="fill:var(--bad)">x = 0: f″ = −6</text>
<polyline points="180,62.6 186,69.1 192,75.3 198,81 204,86.3 210,90.9 216,94.9 222,98.1 228,100.5 234,102 240,102.5 246,102 252,100.3 258,97.4 264,93.2 270,87.6 276,80.5 282,71.9 288,61.7 294,49.7 300,36" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="216" y1="102.5" x2="264" y2="102.5" style="stroke:var(--mark)" stroke-width="1.6" stroke-dasharray="4,3"/>
<circle cx="240" cy="102.5" r="4" style="fill:var(--good)"/>
<text x="240" y="16" font-size="12" text-anchor="middle" style="fill:var(--good)">f″ > 0: min</text>
<text x="240" y="130" font-size="12" text-anchor="middle" fill="currentColor">slope: − 0 +</text>
<text x="240" y="150" font-size="12" text-anchor="middle" style="fill:var(--good)">x = 2: f″ = +6</text>
<polyline points="340,39.5 346,61.2 352,76.7 358,87.4 364,94.4 370,98.6 376,100.9 382,102 388,102.4 394,102.5 400,102.5 406,102.5 412,102.4 418,102 424,100.9 430,98.6 436,94.4 442,87.4 448,76.7 454,61.2 460,39.5" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="382" y1="102.5" x2="418" y2="102.5" style="stroke:var(--mark)" stroke-width="1.6" stroke-dasharray="4,3"/>
<circle cx="400" cy="102.5" r="4" style="fill:var(--mark)"/>
<text x="400" y="16" font-size="12" text-anchor="middle" style="fill:var(--mark)">f″ = 0: test fail</text>
<text x="400" y="130" font-size="12" text-anchor="middle" fill="currentColor">slope: − 0 +</text>
<text x="400" y="150" font-size="12" text-anchor="middle" style="fill:var(--mark)">x⁴ at 0: min hai</text>
</svg>
<figcaption>Choti par slope + se − hota hai (f″ &lt; 0), ghaati par − se + (f″ > 0). x⁴ me f″(0) = 0 hai, test kuch nahi batata, par slope − se + hai, isliye minimum.</figcaption>
</figure>

Dhyan do: question "value" maange to $f(x^*)$ do, "point" maange to $x^*$. Ye mix karna common galti hai.

### 3. Closed interval $[a,b]$ par absolute max/min
Continuous function ka $[a,b]$ par absolute max aur min **zaroor** hota hai, aur wo ya to critical point par hota hai ya endpoint par. Recipe:
1. Critical points nikalo; jo $[a,b]$ ke bahar hain unhe hata do.
2. $f$ ko bache hue critical points aur dono endpoints par evaluate karo (table banao).
3. Sabse bada = absolute max, sabse chhota = absolute min.

Tiny example: $f(x)=x^3-3x$ on $[0,3]$. $f'=3x^2-3=0$ → $x=\pm1$; $-1$ bahar. Table: $f(0)=0$, $f(1)=-2$, $f(3)=27-9=18$. Abs max $=18$ (at $x=3$), abs min $=-2$ (at $x=1$).

<figure class="fig">
<svg viewBox="0 0 430 184" xmlns="http://www.w3.org/2000/svg">
<line x1="26" y1="126.5" x2="254" y2="126.5" style="stroke:var(--muted)"/>
<line x1="242.9" y1="126.5" x2="242.9" y2="20.8" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<polyline points="30,119.9 35.9,117.6 41.8,116 47.7,115.1 53.7,114.8 59.6,115 65.5,115.8 71.4,116.9 77.3,118.4 83.2,120.2 89.1,122.2 95.1,124.3 101,126.5" fill="none" style="stroke:var(--muted)" stroke-width="1.6" stroke-dasharray="4,3"/>
<polyline points="101,126.5 106.9,128.7 112.8,130.8 118.7,132.8 124.6,134.6 130.5,136.1 136.5,137.2 142.4,138 148.3,138.3 154.2,138 160.1,137.1 166,135.5 171.9,133.1 177.8,129.9 183.8,125.9 189.7,120.8 195.6,114.8 201.5,107.6 207.4,99.3 213.3,89.7 219.2,78.8 225.2,66.5 231.1,52.8 237,37.6 242.9,20.8" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="101" y1="126.5" x2="242.9" y2="126.5" style="stroke:var(--mark)" stroke-width="4"/>
<circle cx="53.7" cy="114.8" r="4" style="fill:none;stroke:var(--muted)" stroke-width="2"/>
<circle cx="101" cy="126.5" r="4" fill="currentColor"/>
<circle cx="148.3" cy="138.3" r="4.5" style="fill:var(--bad)"/>
<circle cx="242.9" cy="20.8" r="5" style="fill:var(--good)"/>
<text x="53.7" y="170" font-size="12" text-anchor="middle" style="fill:var(--muted)">−1</text>
<text x="101" y="170" font-size="12" text-anchor="middle" fill="currentColor">0</text>
<text x="148.3" y="170" font-size="12" text-anchor="middle" fill="currentColor">1</text>
<text x="242.9" y="170" font-size="12" text-anchor="middle" fill="currentColor">3</text>
<text x="36" y="24" font-size="12" style="fill:var(--info)">f = x³ − 3x, [0, 3]</text>
<text x="262" y="30" font-size="12" style="fill:var(--good)">f(3) = 18 ← max</text>
<text x="262" y="58" font-size="12" fill="currentColor">f(0) = 0</text>
<text x="262" y="78" font-size="12" style="fill:var(--bad)">f(1) = −2 ← min</text>
<text x="262" y="112" font-size="12" style="fill:var(--muted)">x = −1: bahar,</text>
<text x="262" y="128" font-size="12" style="fill:var(--muted)">ginna nahi</text>
</svg>
<figcaption>Sirf moti patti [0, 3] dekhni hai. Candidates: endpoints 0, 3 aur andar ka critical point 1. Sabse upar wala dot abs max (endpoint par!), sabse neeche wala abs min.</figcaption>
</figure>

Dhyan do: second-derivative test yahan zaroori nahi; seedha table compare karo. Endpoints bhoolna = galat answer.

### 4. Convexity
Plain words: function **convex** hai agar graph katori jaisa hai — chord upar, tangent neeche. Twice-differentiable function ke liye ye sab equivalent hain:
$$f \text{ convex on } I \iff f''(x)\ge0 \text{ on } I \iff f' \text{ non-decreasing} \iff f(y)\ge f(x)+f'(x)(y-x).$$
Aakhri wala "tangent line neeche hai" ka formula hai: $f(x)+f'(x)(y-x)$ point $x$ par tangent line hai.

Examples:
- $x^2$: $f''=2\ge0$ → convex. $e^x$: $f''=e^x>0$ → convex.
- $-x^2+2x$: $f''=-2$ → concave. $x^3$: $f''=6x$, negative for $x<0$ → poore $\mathbb R$ par convex nahi.
- $|x|$: $f''$ 0 par exist nahi, par chord hamesha upar hai → convex (definition se). Slope $-1$ se $+1$ jump karta hai, yaani $f'$ non-decreasing.

Tiny example (kahan convex): $f(x)=x^4-6x^2$, $f''=12x^2-12=12(x^2-1)\ge0$ ⇔ $|x|\ge1$. To convex on $x\le-1$ ya $x\ge1$.

<figure class="fig">
<svg viewBox="0 0 430 180" xmlns="http://www.w3.org/2000/svg">
<line x1="20" y1="57.3" x2="410" y2="57.3" style="stroke:var(--muted)"/>
<line x1="140" y1="10" x2="140" y2="160" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<line x1="290" y1="10" x2="290" y2="160" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<polyline points="20,19.9 27.5,45.9 35,67.3 42.5,84.6 50,98.1 57.5,108.3 65,115.5 72.5,120 80,122.3 87.5,122.6 95,121.3 102.5,118.6 110,114.9 117.5,110.2 125,105 132.5,99.4 140,93.6" fill="none" style="stroke:var(--good)" stroke-width="2.5"/>
<polyline points="140,93.6 149.4,86.4 158.8,79.5 168.1,73.2 177.5,67.7 186.9,63.3 196.2,60 205.6,58 215,57.3 224.4,58 233.8,60 243.1,63.3 252.5,67.7 261.9,73.2 271.2,79.5 280.6,86.4 290,93.6" fill="none" style="stroke:var(--bad)" stroke-width="2.5"/>
<polyline points="290,93.6 297.5,99.4 305,105 312.5,110.2 320,114.9 327.5,118.6 335,121.3 342.5,122.6 350,122.3 357.5,120 365,115.5 372.5,108.3 380,98.1 387.5,84.6 395,67.3 402.5,45.9 410,19.9" fill="none" style="stroke:var(--good)" stroke-width="2.5"/>
<circle cx="140" cy="93.6" r="4" style="fill:var(--mark)"/>
<circle cx="290" cy="93.6" r="4" style="fill:var(--mark)"/>
<text x="215" y="24" font-size="12" text-anchor="middle" fill="currentColor">f = x⁴ − 6x²</text>
<text x="80" y="147" font-size="12" text-anchor="middle" style="fill:var(--good)">f″ ≥ 0: convex</text>
<text x="215" y="147" font-size="12" text-anchor="middle" style="fill:var(--bad)">f″ &lt; 0: concave</text>
<text x="350" y="147" font-size="12" text-anchor="middle" style="fill:var(--good)">f″ ≥ 0: convex</text>
<line x1="20" y1="156" x2="410" y2="156" stroke="currentColor"/>
<text x="140" y="174" font-size="12" text-anchor="middle" fill="currentColor">x = −1</text>
<text x="290" y="174" font-size="12" text-anchor="middle" fill="currentColor">x = 1</text>
</svg>
<figcaption>Hare hisse katori jaise (upar khule) hain: wahan f″ ≥ 0, yaani convex. Beech ka lal hissa ulti katori hai (f″ &lt; 0). Badlav x = ±1 par.</figcaption>
</figure>

Dhyan do: convex ⇔ $f''\ge0$ ("katori upar khuli"). Galti se $f''\le0$ solve kar diya to concave region milega.

### 5. Convex function ke do important facts
**(a) Har local minimum global hota hai.** Kyun: maan lo $x$ local min hai par kisi $y$ par $f(y)<f(x)$. $x$ se $y$ tak chord kheencho; chord ke points ki value $f(x)$ se kam hai (kyunki $f(y)<f(x)$). Convex hai to curve chord ke neeche (ya barabar) hai, isliye $x$ ke bilkul paas bhi $f<f(x)$ wale points mil jaayenge — ye local min hone ke khilaf hai. Contradiction.

**(b) Minimiser exist kare, ye zaroori nahi.** $e^x$ convex hai par kabhi minimum nahi leta: value 0 ki taraf jaati hai par 0 kabhi nahi hoti.

<figure class="fig">
<svg viewBox="0 0 480 166" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="calc-optimization-s5-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--mark)"/></marker></defs>
<polyline points="16.7,82.9 20.3,95.3 23.9,104 27.4,109.5 31,112.3 34.6,112.8 38.2,111.4 41.8,108.5 45.4,104.6 49,99.8 52.6,94.6 56.2,89.2 59.8,83.8 63.4,78.7 67,73.9 70.5,69.8 74.1,66.3 77.7,63.6 81.3,61.8 84.9,60.8 88.5,60.7 92.1,61.4 95.7,62.9 99.3,65 102.9,67.7 106.5,70.9 110.1,74.3 113.7,77.6 117.2,80.8 120.8,83.4 124.4,85.3 128,86 131.6,85.3 135.2,82.6 138.8,77.7 142.4,69.9 146,59" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="33.7" cy="112.8" r="4.5" style="fill:var(--good)"/>
<circle cx="128.1" cy="86" r="4.5" style="fill:var(--bad)"/>
<text x="33.7" y="129.8" font-size="11" text-anchor="middle" style="fill:var(--good)">global</text>
<text x="128.1" y="103" font-size="11" text-anchor="middle" style="fill:var(--bad)">local</text>
<polyline points="176,32.2 181.6,44.3 187.2,55.4 192.8,65.4 198.3,74.4 203.9,82.3 209.5,89.1 215.1,94.9 220.7,99.7 226.2,103.4 231.8,106 237.4,107.6 243,108.1 248.6,107.6 254.2,106 259.8,103.4 265.3,99.7 270.9,94.9 276.5,89.1 282.1,82.3 287.7,74.4 293.2,65.4 298.8,55.4 304.4,44.3 310,32.2" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="217.9" y1="108.1" x2="268.1" y2="108.1" style="stroke:var(--mark)" stroke-width="1.6" stroke-dasharray="4,3"/>
<circle cx="243" cy="108.1" r="4.5" style="fill:var(--good)"/>
<line x1="336" y1="111.2" x2="470" y2="111.2" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<polyline points="336,110.8 341.6,110.7 347.2,110.6 352.8,110.5 358.3,110.3 363.9,110 369.5,109.7 375.1,109.4 380.7,108.9 386.2,108.3 391.8,107.6 397.4,106.7 403,105.6 408.6,104.2 414.2,102.4 419.8,100.2 425.3,97.5 430.9,94.1 436.5,89.9 442.1,84.6 447.7,78 453.2,69.8 458.8,59.6 464.4,46.8 470,30.9" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="396.7" y1="94.8" x2="346.1" y2="104.2" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#calc-optimization-s5-arr)"/>
<text x="384" y="83.9" font-size="11" text-anchor="middle" style="fill:var(--mark)">0 chhoota nahi</text>
<text x="83" y="16" font-size="12" text-anchor="middle" style="fill:var(--bad)">non-convex</text>
<text x="243" y="16" font-size="12" text-anchor="middle" style="fill:var(--good)">convex: x²</text>
<text x="403" y="16" font-size="12" text-anchor="middle" style="fill:var(--good)">convex: eˣ</text>
<text x="83" y="156" font-size="12" text-anchor="middle" fill="currentColor">local min ≠ global</text>
<text x="243" y="156" font-size="12" text-anchor="middle" fill="currentColor">local = global min</text>
<text x="403" y="156" font-size="12" text-anchor="middle" fill="currentColor">min kabhi nahi</text>
</svg>
<figcaption>Non-convex curve me do ghaatiyan ho sakti hain, to local min global nahi bhi hota. Convex katori me ek hi ghaati hai; par eˣ jaisa convex curve neeche utarta rehta hai aur minimum kabhi nahi leta.</figcaption>
</figure>

Dhyan do: convex + differentiable me $f'(c)=0$ ⇒ $c$ global min (tangent flat hai aur sab kuch tangent ke upar hai).

### 6. Inflection point
Jahan curve katori se ulti katori me (ya ulta) badalta hai, yaani **$f''$ ka sign badalta hai**. Sirf $f''=0$ kaafi nahi.

Example: $f(x)=xe^{-x}$. $f'=(1-x)e^{-x}$, $f''=(x-2)e^{-x}$. $x=2$ par $f''$ negative se positive hota hai → inflection at $x=2$. Saath me $f'(1)=0$, $f''(1)=-e^{-1}<0$ → max, value $1\cdot e^{-1}=\frac1e$.

<figure class="fig">
<svg viewBox="0 0 430 172" xmlns="http://www.w3.org/2000/svg">
<line x1="26" y1="140" x2="414" y2="140" style="stroke:var(--muted)"/>
<line x1="30" y1="144" x2="30" y2="8" style="stroke:var(--muted)"/>
<line x1="97.9" y1="140" x2="97.9" y2="33" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<line x1="165.7" y1="140" x2="165.7" y2="61.3" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<polyline points="30,140 36.8,113.7 43.6,92.4 50.4,75.3 57.1,62 63.9,51.8 70.7,44.2 77.5,38.9 84.3,35.4 91.1,33.6 97.9,33 104.6,33.5 111.4,34.9 118.2,36.9 125,39.6 131.8,42.6 138.6,46 145.4,49.7 152.1,53.4 158.9,57.3 165.7,61.3" fill="none" style="stroke:var(--bad)" stroke-width="2.5"/>
<polyline points="165.7,61.3 177.9,68.3 190.1,75.2 202.4,81.7 214.6,87.9 226.8,93.6 239,98.8 251.2,103.6 263.4,107.9 275.6,111.8 287.9,115.3 300.1,118.4 312.3,121.1 324.5,123.5 336.7,125.7 348.9,127.6 361.1,129.2 373.4,130.7 385.6,131.9 397.8,133 410,134" fill="none" style="stroke:var(--good)" stroke-width="2.5"/>
<circle cx="97.9" cy="33" r="4" fill="currentColor"/>
<circle cx="165.7" cy="61.3" r="4.5" style="fill:var(--mark)"/>
<text x="97.9" y="157" font-size="12" text-anchor="middle" fill="currentColor">1</text>
<text x="165.7" y="157" font-size="12" text-anchor="middle" fill="currentColor">2</text>
<text x="97.9" y="24" font-size="12" text-anchor="middle" fill="currentColor">max: f(1) = 1/e</text>
<text x="240" y="44" font-size="12" style="fill:var(--bad)">f″ &lt; 0: ulti katori</text>
<text x="240" y="64" font-size="12" style="fill:var(--good)">f″ > 0: katori</text>
<text x="240" y="88" font-size="12" style="fill:var(--mark)">x = 2: inflection</text>
</svg>
<figcaption>f = x·e^(−x). x = 2 par curve ulti katori (lal) se katori (hara) ban jaata hai, yaani f″ ka sign badalta hai: yahi inflection point hai. Max alag jagah (x = 1) par hai.</figcaption>
</figure>

Counter-example: $x^4$ me $f''(0)=0$ par $f''=12x^2\ge0$ dono taraf → sign change nahi → inflection nahi (ye minimum hai).

Dhyan do: "$f''=0$ ⇒ inflection" bilkul galat shortcut hai.

### 7. Polynomial convex kab hai: discriminant trick
Agar $f''(x)=Ax^2+Bx+C$ (with $A>0$) aaye, to "$f''\ge0$ for all $x$" ⇔ parabola kabhi x-axis ke neeche nahi jaata ⇔ do alag real roots nahi ⇔
$$B^2-4AC\le0.$$
Tiny example: $f=x^4+ax^3+6x^2$, $f''=12x^2+6ax+12$. Condition $36a^2-4\cdot12\cdot12\le0$ → $a^2\le16$ → $|a|\le4$.

<figure class="fig">
<svg viewBox="0 0 480 150" xmlns="http://www.w3.org/2000/svg">
<line x1="14" y1="90.1" x2="146" y2="90.1" style="stroke:var(--muted)"/>
<polyline points="20,31.4 26,39.9 32,47.5 38,54.2 44,60 50,64.9 56,68.9 62,72.1 68,74.3 74,75.7 80,76.1 86,75.7 92,74.3 98,72.1 104,68.9 110,64.9 116,60 122,54.2 128,47.5 134,39.9 140,31.4" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<text x="80" y="16" font-size="12" text-anchor="middle" style="fill:var(--good)">a = 2: D &lt; 0 ✓</text>
<text x="80" y="140" font-size="12" text-anchor="middle" style="fill:var(--good)">f″ hamesha > 0</text>
<line x1="174" y1="90.1" x2="306" y2="90.1" style="stroke:var(--muted)"/>
<polyline points="180,45.3 186,53.8 192,61.4 198,68.1 204,74 210,78.9 216,82.9 222,86 228,88.3 234,89.6 240,90.1 246,89.6 252,88.3 258,86 264,82.9 270,78.9 276,74 282,68.1 288,61.4 294,53.8 300,45.3" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="240" cy="90.1" r="4" style="fill:var(--good)"/>
<text x="240" y="16" font-size="12" text-anchor="middle" style="fill:var(--good)">a = 4: D = 0 ✓</text>
<text x="240" y="140" font-size="12" text-anchor="middle" style="fill:var(--good)">f″ ≥ 0 (chhoota)</text>
<line x1="334" y1="90.1" x2="466" y2="90.1" style="stroke:var(--muted)"/>
<polyline points="340,68.6 346,77.1 352,84.7 358,91.4 364,97.2 370,102.2 376,106.2 382,109.3 388,111.6 394,112.9 400,113.3 406,112.9 412,111.6 418,109.3 424,106.2 430,102.2 436,97.2 442,91.4 448,84.7 454,77.1 460,68.6" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<polyline points="356.7,90.1 363.9,97.2 371.1,103 378.4,107.5 385.6,110.8 392.8,112.7 400,113.3 407.2,112.7 414.4,110.8 421.6,107.5 428.9,103 436.1,97.2 443.3,90.1" fill="none" style="stroke:var(--bad)" stroke-width="3"/>
<text x="400" y="16" font-size="12" text-anchor="middle" style="fill:var(--bad)">a = 6: D > 0 ✗</text>
<text x="400" y="140" font-size="12" text-anchor="middle" style="fill:var(--bad)">f″ &lt; 0 beech me</text>
</svg>
<figcaption>f″ = 12x² + 6ax + 12 ka parabola. D = 36a² − 576 ≤ 0 (|a| ≤ 4) ho to wo x-axis ke neeche kabhi nahi jaata: f convex. a = 6 par beech me neeche chala gaya, convex nahi.</figcaption>
</figure>

Dhyan do: $\le0$ (equal allowed), kyunki ek double root par $f''=0$ hona chalega, sign change nahi hota.

### 8. Mean aur median: sum of distances
- $\sum_i(x-a_i)^2$ minimise karo: derivative $2\sum(x-a_i)=0$ → $x=\frac{\sum a_i}{n}$ = **mean**. ($f''=2n>0$, convex, so global min.)
- $\sum_i|x-a_i|$ minimise karo: $x$ ko thoda right khiskao to jitne points left me hain unki distance badhti hai, jitne right me unki ghatti hai. Balance tab jab dono taraf barabar points → **median**.

Tiny example: $1,5,6$ → squares ke liye $x=4$ (mean); absolute ke liye $x=5$ (median).

<figure class="fig">
<svg viewBox="0 0 440 184" xmlns="http://www.w3.org/2000/svg">
<line x1="26" y1="130" x2="204" y2="130" style="stroke:var(--muted)"/>
<circle cx="54.3" cy="130" r="3.5" fill="currentColor"/>
<text x="54.3" y="147" font-size="12" text-anchor="middle" fill="currentColor">1</text>
<circle cx="151.4" cy="130" r="3.5" fill="currentColor"/>
<text x="151.4" y="147" font-size="12" text-anchor="middle" fill="currentColor">5</text>
<circle cx="175.7" cy="130" r="3.5" fill="currentColor"/>
<text x="175.7" y="147" font-size="12" text-anchor="middle" fill="currentColor">6</text>
<text x="127.1" y="147" font-size="13" text-anchor="middle" style="fill:var(--good)">4</text>
<line x1="246" y1="130" x2="424" y2="130" style="stroke:var(--muted)"/>
<circle cx="274.3" cy="130" r="3.5" fill="currentColor"/>
<text x="274.3" y="147" font-size="12" text-anchor="middle" fill="currentColor">1</text>
<circle cx="371.4" cy="130" r="3.5" fill="currentColor"/>
<circle cx="395.7" cy="130" r="3.5" fill="currentColor"/>
<text x="395.7" y="147" font-size="12" text-anchor="middle" fill="currentColor">6</text>
<text x="371.4" y="147" font-size="13" text-anchor="middle" style="fill:var(--good)">5</text>
<line x1="127.1" y1="130" x2="127.1" y2="107.9" style="stroke:var(--good)" stroke-dasharray="3 3"/>
<polyline points="30,32.3 36.1,41.5 42.1,50 48.2,58 54.3,65.4 60.4,72.2 66.4,78.4 72.5,84 78.6,89 84.6,93.5 90.7,97.3 96.8,100.6 102.9,103.2 108.9,105.3 115,106.8 121.1,107.6 127.1,107.9 133.2,107.6 139.3,106.8 145.4,105.3 151.4,103.2 157.5,100.6 163.6,97.3 169.6,93.5 175.7,89 181.8,84 187.9,78.4 193.9,72.2 200,65.4" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="127.1" cy="107.9" r="4.5" style="fill:var(--good)"/>
<line x1="371.4" y1="130" x2="371.4" y2="91.5" style="stroke:var(--good)" stroke-dasharray="3 3"/>
<polyline points="250,37.6 274.3,60.7 371.4,91.5 395.7,83.8 420,60.7" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="371.4" cy="91.5" r="4.5" style="fill:var(--good)"/>
<text x="115" y="16" font-size="12" text-anchor="middle" style="fill:var(--info)">Σ (x − a)²</text>
<text x="335" y="16" font-size="12" text-anchor="middle" style="fill:var(--info)">Σ |x − a|</text>
<text x="115" y="172" font-size="12" text-anchor="middle" style="fill:var(--good)">min: x = 4 (mean)</text>
<text x="335" y="172" font-size="12" text-anchor="middle" style="fill:var(--good)">min: x = 5 (median)</text>
</svg>
<figcaption>Points 1, 5, 6 axis par dots hain. Squares ka sum chikni katori hai, sabse neeche mean 4 par. Absolute distances ka sum seedhe tukdon se bana hai, sabse neeche beech wale point (median 5) par.</figcaption>
</figure>

Dhyan do: square → mean, absolute → median. Ulta yaad mat karna.

### 9. Optimisation word problems: recipe
1. Kya maximise/minimise karna hai (objective) likho.
2. Constraint use karke ek hi variable me le aao.
3. Feasible domain likho (lengths $\ge0$, cut sheet se bada nahi ho sakta).
4. Differentiate, $=0$, domain ke andar wala root lo, endpoints se compare karo.

Shortcuts (aur kyun):
- $x+y=S$, max $xy$: $x(S-x)$, derivative $S-2x=0$ → $x=y=\frac S2$.
- $x+ky=S$, max $xy$: $y=\frac{S-x}{k}$, $xy=\frac{x(S-x)}{k}$ → $x=\frac S2$, $y=\frac{S}{2k}$. Example: $x+2y=20$ → $x=10$, $y=5$, $xy=50$.
- **Fence 3 sides** (ek side diwar/nadi): perpendicular sides $x$, $x$; parallel side $L-2x$. Area $x(L-2x)$ → $L-4x=0$ → $x=\frac L4$, parallel side $\frac L2$, area $\frac{L^2}{8}$.
- **Box from $a\times a$ sheet**, corners se side $x$ ke square kaato: $V=x(a-2x)^2$. $V'=(a-2x)^2-4x(a-2x)=(a-2x)(a-6x)$. $x=\frac a2$ pe box flat (V=0), to $x=\frac a6$: $V=\frac a6\cdot\left(\frac{2a}{3}\right)^2=\frac{2a^3}{27}$.

<figure class="fig">
<svg viewBox="0 0 440 180" xmlns="http://www.w3.org/2000/svg">
<line x1="24" y1="34" x2="196" y2="34" stroke="currentColor" stroke-width="4"/>
<line x1="30" y1="32" x2="38" y2="24" style="stroke:var(--muted)"/>
<line x1="52" y1="32" x2="60" y2="24" style="stroke:var(--muted)"/>
<line x1="74" y1="32" x2="82" y2="24" style="stroke:var(--muted)"/>
<line x1="96" y1="32" x2="104" y2="24" style="stroke:var(--muted)"/>
<line x1="118" y1="32" x2="126" y2="24" style="stroke:var(--muted)"/>
<line x1="140" y1="32" x2="148" y2="24" style="stroke:var(--muted)"/>
<line x1="162" y1="32" x2="170" y2="24" style="stroke:var(--muted)"/>
<line x1="184" y1="32" x2="192" y2="24" style="stroke:var(--muted)"/>
<rect x="50" y="36" width="120" height="76" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<polyline points="50,36 50,112 170,112 170,36" fill="none" style="stroke:var(--mark)" stroke-width="2.5"/>
<text x="110" y="18" font-size="12" text-anchor="middle" fill="currentColor">diwar</text>
<text x="42" y="80" font-size="13" text-anchor="end" style="fill:var(--mark)">x</text>
<text x="178" y="80" font-size="13" style="fill:var(--mark)">x</text>
<text x="110" y="130" font-size="13" text-anchor="middle" style="fill:var(--mark)">L − 2x</text>
<text x="110" y="70" font-size="12" text-anchor="middle" fill="currentColor">area =</text>
<text x="110" y="88" font-size="12" text-anchor="middle" fill="currentColor">x(L − 2x)</text>
<text x="110" y="168" font-size="12" text-anchor="middle" fill="currentColor">fence: x + x + (L − 2x)</text>
<line x1="246" y1="130" x2="424" y2="130" style="stroke:var(--muted)"/>
<line x1="250" y1="134" x2="250" y2="20" style="stroke:var(--muted)"/>
<line x1="335" y1="130" x2="335" y2="38.6" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<line x1="250" y1="38.6" x2="335" y2="38.6" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<polyline points="250,130 257.1,115.4 264.2,102.1 271.2,90 278.3,79.2 285.4,69.7 292.5,61.5 299.6,54.5 306.7,48.8 313.8,44.3 320.8,41.2 327.9,39.3 335,38.6 342.1,39.3 349.2,41.2 356.2,44.3 363.3,48.8 370.4,54.5 377.5,61.5 384.6,69.7 391.7,79.2 398.8,90 405.8,102.1 412.9,115.4 420,130" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="335" cy="38.6" r="4.5" style="fill:var(--good)"/>
<text x="250" y="147" font-size="12" text-anchor="middle" fill="currentColor">0</text>
<text x="335" y="147" font-size="12" text-anchor="middle" style="fill:var(--good)">5</text>
<text x="420" y="147" font-size="12" text-anchor="middle" fill="currentColor">10</text>
<text x="244" y="42.6" font-size="12" text-anchor="end" style="fill:var(--good)">50</text>
<text x="335" y="14" font-size="12" text-anchor="middle" fill="currentColor">L = 20: area vs x</text>
<text x="335" y="168" font-size="12" text-anchor="middle" style="fill:var(--good)">x = L/4 = 5, area 50</text>
</svg>
<figcaption>Teen taraf fence, chauthi taraf diwar. Area x(L − 2x) ko x ke against plot karo: x = 0 aur x = L/2 par area 0, beech me x = L/4 par sabse zyada (L = 20 par 50).</figcaption>
</figure>

Dhyan do: domain check karo; jo root sheet ke size se bada ho, wo infeasible hai.

### 10. Gradient descent (GD)
Jab $f'=0$ ko haath se solve karna mushkil ho (ML me lakhon variables), computer chhote steps leta hai. $f'(x)$ batata hai upar kis taraf jaana hai; neeche jaane ke liye **ulti taraf** chalo:
$$x_{k+1}=x_k-\eta\,f'(x_k).$$
$\eta$ (eta) = **learning rate** = step ka size.

Tiny example: $f=x^2-4x$, $x_0=0$, $\eta=0.1$. $f'(x)=2x-4$, $f'(0)=-4$. $x_1=0-0.1(-4)=0.4$.

<figure class="fig">
<svg viewBox="0 0 450 186" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="calc-optimization-s10-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--mark)"/></marker></defs>
<line x1="12" y1="67.8" x2="254" y2="67.8" style="stroke:var(--muted)"/>
<polyline points="16,23.3 24.4,36.4 32.7,48.8 41.1,60.5 49.4,71.5 57.8,81.9 66.1,91.6 74.5,100.7 82.9,109 91.2,116.7 99.6,123.7 107.9,130 116.3,135.7 124.6,140.7 133,145 141.4,148.6 149.7,151.6 158.1,153.9 166.4,155.5 174.8,156.4 183.1,156.7 191.5,156.2 199.9,155.2 208.2,153.4 216.6,151 224.9,147.8 233.3,144 241.6,139.6 250,134.4" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="46.5" y1="67.8" x2="70.4" y2="96" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#calc-optimization-s10-arr)"/>
<line x1="73.7" y1="99.8" x2="91.7" y2="116.8" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#calc-optimization-s10-arr)"/>
<line x1="95.4" y1="120.3" x2="108.7" y2="130.4" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#calc-optimization-s10-arr)"/>
<circle cx="46.5" cy="67.8" r="4" style="fill:var(--bad)"/>
<circle cx="73.7" cy="99.8" r="4" style="fill:var(--bad)"/>
<circle cx="95.4" cy="120.3" r="4" style="fill:var(--bad)"/>
<circle cx="112.7" cy="133.4" r="3" style="fill:var(--bad)"/>
<circle cx="126.6" cy="141.8" r="3" style="fill:var(--bad)"/>
<circle cx="137.7" cy="147.1" r="3" style="fill:var(--bad)"/>
<circle cx="146.6" cy="150.6" r="3" style="fill:var(--bad)"/>
<circle cx="182.2" cy="156.7" r="4.5" style="fill:var(--good)"/>
<text x="54.5" y="59.8" font-size="12" fill="currentColor">x₀ = 0</text>
<text x="83.7" y="101.8" font-size="12" fill="currentColor">x₁ = 0.4</text>
<text x="109.4" y="123.3" font-size="12" fill="currentColor">x₂ = 0.72</text>
<text x="182.2" y="182" font-size="12" text-anchor="middle" style="fill:var(--good)">min: x = 2</text>
<text x="262" y="30" font-size="12" style="fill:var(--info)">f = x² − 4x, η = 0.1</text>
<text x="262" y="60" font-size="12" fill="currentColor">slope −4 → right chalo</text>
<text x="262" y="80" font-size="12" style="fill:var(--mark)">x₁ = 0 − 0.1(−4) = 0.4</text>
<text x="262" y="112" font-size="12" fill="currentColor">har step chhota hota</text>
<text x="262" y="128" font-size="12" fill="currentColor">jaata hai (slope → 0)</text>
</svg>
<figcaption>Lal dots = GD ke points. x₀ = 0 par slope negative hai, isliye minus lagakar right (neeche ki taraf) jaate hain. Minimum x = 2 ke paas slope chhota, to steps bhi chhote.</figcaption>
</figure>

**Do variables:** gradient $\nabla f=\left(\frac{\partial f}{\partial x},\frac{\partial f}{\partial y}\right)$ — partial derivative ka matlab hai ek variable ke respect me differentiate karo, doosre ko constant maan ke. Update har coordinate par alag-alag:
$f=x^2+3y^2$: $\nabla f=(2x,6y)$. From $(1,1)$, $\eta=0.1$: $(1-0.2,\ 1-0.6)=(0.8,0.4)$.

**ML loss:** $L(w)=(wx-y)^2$. Chain rule: $L'(w)=2(wx-y)\cdot x$. $(x,y)=(2,4)$, $w_0=0$, $\eta=0.05$: $L'(0)=2(0-4)(2)=-16$, $w_1=0+0.05\cdot16=0.8$.

Dhyan do: GD me **minus** hai. $x+\eta f'$ likha to tum upar chadh rahe ho (gradient ascent).

### 11. Learning rate kitna ho? $f=cx^2$ par analysis
$f'(x)=2cx$, to $x_{k+1}=x_k-\eta\cdot2cx_k=(1-2c\eta)\,x_k$. Har step pe $x$ ek fixed factor $r=1-2c\eta$ se multiply hota hai, isliye $x_k=r^kx_0$.
- $|r|<1$ ⇔ $0<\eta<\frac1c$ → converge to 0 (min).
- $0<r<1$: ek hi taraf se dheere-dheere; $-1<r<0$: zig-zag karte hue converge.
- $r=-1$: hamesha $x_0,-x_0,x_0,\dots$ oscillate.
- $|r|>1$: diverge (badhta jaata hai).

$f=x^2$ ($c=1$): $0<\eta<1$ converge; $\eta=1$ oscillate; $\eta>1$ diverge. $\eta=1.2$: $r=1-2.4=-1.4$ → sign badalte hue diverge.

<figure class="fig">
<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="opt-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--mark)"/></marker></defs>
<line x1="20" y1="170" x2="280" y2="170" style="stroke:var(--muted)"/>
<polyline points="40,24.8 50,50 60,72.8 70,93.2 80,111.2 90,126.8 100,140 110,150.8 120,159.2 130,165.2 140,168.8 150,170 160,168.8 170,165.2 180,159.2 190,150.8 200,140 210,126.8 220,111.2 230,93.2 240,72.8 250,50 260,24.8" fill="none" style="stroke:var(--info)" stroke-width="2"/>
<line x1="250" y1="50" x2="102" y2="139" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#opt-arr)"/>
<line x1="100" y1="140" x2="173" y2="161" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#opt-arr)"/>
<line x1="175" y1="162.5" x2="139" y2="167.5" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#opt-arr)"/>
<circle cx="250" cy="50" r="4" style="fill:var(--bad)"/>
<circle cx="100" cy="140" r="4" style="fill:var(--bad)"/>
<circle cx="175" cy="162.5" r="4" style="fill:var(--bad)"/>
<text x="255" y="45" font-size="11" fill="currentColor">x₀=2</text>
<text x="62" y="135" font-size="11" fill="currentColor">x₁=−1</text>
<text x="180" y="155" font-size="11" fill="currentColor">x₂=0.5</text>
<text x="25" y="192" font-size="11" fill="currentColor">η = 0.75: har step x × (−0.5)</text>
</svg>
<figcaption>Gradient descent on x² with η = 0.75. Factor r = 1 − 2(0.75) = −0.5, isliye point minimum ke dono taraf jump karta hai par har baar aadha paas aata hai.</figcaption>
</figure>

Dhyan do: convex function par bhi GD tabhi converge karta hai jab $\eta$ chhota ho. "Convex hai to GD converge" — galat.

## Solved examples

**Example 1 (NAT, easy):** $f(x)=x^3-6x^2+9x+1$ ka local maximum **value** kya hai?

**Soch:** Polynomial, local extremum → $f'=0$, phir $f''$ se classify.

**Solution:**
1. $f'=3x^2-12x+9=3(x^2-4x+3)=3(x-1)(x-3)$ → $x=1,3$.
2. $f''=6x-12$. $f''(1)=-6<0$ → max. $f''(3)=6>0$ → min.
3. $f(1)=1-6+9+1=$ **5**.

**Galti kahan hoti hai:** Location $x=1$ likh dena (value maangi thi). Ya $x=3$ ko max maan ke $f(3)=27-54+27+1=1$ likhna.

**Example 2 (MCQ, medium):** $f(x)=x^3-12x$ on $[-1,5]$. Absolute max aur min:
(A) max 16, min −16 (B) max 65, min −16 (C) max 11, min −16 (D) max 65, min 11

**Soch:** Closed interval → critical points (sirf andar wale) + endpoints ki table.

**Solution:**
1. $f'=3x^2-12=0$ → $x=\pm2$. $x=-2\notin[-1,5]$ → hatao.
2. Table: $f(-1)=-1+12=11$; $f(2)=8-24=-16$; $f(5)=125-60=65$.
3. Max $65$ (at $x=5$), min $-16$ (at $x=2$). **Answer (B).**

**Galti kahan hoti hai:** (A): $x=-2$ (domain ke bahar) ko use kiya, $f(-2)=16$ ko max maana, aur endpoint 5 bhool gaye. (C): endpoint $x=5$ check nahi kiya.

**Example 3 (MSQ, medium):** $f(x)=x^4-4x^3$. Kaun se statements sahi hain?
(A) $f$ convex hai $[2,\infty)$ par (B) $x=0$ aur $x=2$ dono inflection points hain (C) $f$ concave hai $[0,2]$ par (D) $x=0$ local maximum hai

**Soch:** Convexity/inflection → $f''$ ka sign; extremum → $f'$ ka sign change.

**Solution:**
1. $f'=4x^3-12x^2=4x^2(x-3)$. $f''=12x^2-24x=12x(x-2)$.
2. $f''$ sign: $x<0$: $+$; $0<x<2$: $-$; $x>2$: $+$. To convex on $(-\infty,0]$ aur $[2,\infty)$, concave on $[0,2]$. (A) ✓, (C) ✓.
3. Sign $0$ aur $2$ dono par badalta hai → (B) ✓.
4. $f'=4x^2(x-3)$: $x=0$ ke dono taraf $x^2>0$, $(x-3)<0$ → $f'<0$ dono taraf → koi extremum nahi. (D) ✗. (Asli minimum $x=3$ par, $f(3)=81-108=-27$.)
5. **Answer: (A), (B), (C).**

**Galti kahan hoti hai:** $f'(0)=0$ dekh kar 0 ko max/min maan lena. $f''(0)=0$ yahan test fail hai; $f'$ ka sign change dekhna padta hai.

**Example 4 (NAT, medium):** $f(x)=x^4+ax^3+24x^2$ poore $\mathbb R$ par convex hai exactly jab $|a|\le c$. $c$ = ?

**Soch:** "Convex for all $x$" + $f''$ quadratic → discriminant $\le0$.

**Solution:**
1. $f''=12x^2+6ax+48$.
2. $\ge0$ for all $x$ ⇔ $(6a)^2-4(12)(48)\le0$ ⇔ $36a^2\le2304$ ⇔ $a^2\le64$.
3. $|a|\le8$, so $c=$ **8**.

**Galti kahan hoti hai:** $f'$ ka discriminant le lena (convexity $f''$ se hai). Ya $4AC$ me $4$ bhoolna: $36a^2\le576$ → $c=4$.

**Example 5 (NAT, hard):** $8\times5$ cm ki sheet ke chaaron corners se side $x$ ke square kaat ke open box banaya. Maximum volume (cm³)?

**Soch:** Word problem → $V(x)$ ek variable me, domain $0<x<2.5$ (chhoti side 5 hai).

**Solution:**
1. Base $(8-2x)\times(5-2x)$, height $x$: $V=x(8-2x)(5-2x)=4x^3-26x^2+40x$.
2. $V'=12x^2-52x+40=4(3x^2-13x+10)=4(3x-10)(x-1)$ → $x=1$ ya $x=\frac{10}{3}$.
3. $\frac{10}3\approx3.33>2.5$ → infeasible. $x=1$ lo; endpoints par $V=0$.
4. $V(1)=1\cdot6\cdot3=$ **18**.

**Galti kahan hoti hai:** Square-sheet shortcut $x=\frac a6$ lagana (ye sirf square sheet ke liye hai). Ya $x=\frac{10}3$ daalna → $V$ negative ($\approx-7.41$), jo physical nahi.

**Example 6 (NAT, hard):** $f(x,y)=(x-1)^2+2y^2$ par gradient descent, start $(0,1)$, $\eta=0.25$. Do steps ke baad $f(x_2,y_2)$ = ?

**Soch:** Do-variable GD → partial derivatives, har coordinate alag update, minus sign.

**Solution:**
1. $\nabla f=\big(2(x-1),\ 4y\big)$.
2. Step 1 at $(0,1)$: gradient $(-2,4)$. New point $(0-0.25(-2),\ 1-0.25\cdot4)=(0.5,\ 0)$.
3. Step 2 at $(0.5,0)$: gradient $(-1,0)$. New point $(0.5+0.25,\ 0)=(0.75,\ 0)$.
4. $f=(0.75-1)^2+0=0.0625$. **Answer: 0.0625.**

**Galti kahan hoti hai:** Plus sign use karna: step 1 → $(-0.5,2)$, upar chadh gaye. Ya $(x-1)^2$ ka derivative $2x$ likhna (chain me $-1$ shift bhoolna).

## Confusions clear karo

**Q:** Local aur global (absolute) maximum me kya farak hai?
**A:** Local max = aas-paas ke points se bada (ek choti). Global max = poore domain me sabse bada. Ek function ki kai chotiyan ho sakti hain; global sirf sabse oonchi wali hai — aur closed interval par wo endpoint bhi ho sakta hai.

**Q:** $f''(c)=0$ aaya, ab kya?
**A:** Second-derivative test kuch nahi bata sakta. $f'$ ka sign $c$ ke thoda left aur thoda right dekho. $x^4$: $-\to+$ → min. $x^3$: $+\to+$ → kuch nahi (ye inflection hai, kyunki $f''=6x$ sign badalta hai).

**Q:** Convex aur concave yaad kaise rakhun?
**A:** Convex = katori seedhi, paani ruk jaata hai, $f''\ge0$, chord upar. Concave = ulti katori, $f''\le0$. $-f$ concave hai agar $f$ convex hai.

**Q:** Convex function ka minimum hamesha hota hai?
**A:** Nahi. $e^x$ convex hai par minimum nahi. Lekin agar koi local min mil gaya, to wo pakka global hai.

**Q:** $|x|$ convex hai, par $f''$ to exist hi nahi karta?
**A:** $f''\ge0$ wala test sirf twice-differentiable functions ke liye hai. Asli definition chord wali hai: $|x|$ ki har chord graph ke upar hai, isliye convex.

**Q:** Learning rate bada rakhne se jaldi converge hoga na?
**A:** Ek had tak. $f=cx^2$ par $\eta<\frac1c$ hona chahiye. $\eta=\frac1{2c}$ par ek hi step me minimum (r = 0). Usse bada hua to zig-zag, aur $\eta\ge\frac1c$ par converge nahi hota.

**Q:** Word problem me answer kaunsa do: $x$ ya area?
**A:** Question jo maange. "Maximum area" → value. "Kitna kaato" → $x$. Last line dobara padho.

## Khud try karo

**1.** $(x-2)^2+(x-3)^2+(x-10)^2$ ko minimise karne wala $x$, aur $|x-2|+|x-3|+|x-10|$ ko minimise karne wala $x$?

<details><summary>Answer dekho</summary>

Squares → mean $=\frac{2+3+10}{3}=5$. Absolute → median $=3$.

</details>

**2.** $f(x)=3x^2$ par gradient descent kis range ke $\eta$ ke liye converge karta hai? $\eta=0.25$ aur $x_0=4$ ho to $x_2$?

<details><summary>Answer dekho</summary>

$c=3$: $x_{k+1}=(1-6\eta)x_k$. Converge ⇔ $|1-6\eta|<1$ ⇔ $0<\eta<\frac13$.
$\eta=0.25$: $r=1-1.5=-0.5$. $x_1=-2$, $x_2=1$. **$x_2=1$.**

</details>

**3.** Squared loss $L(w)=(wx-y)^2$, sample $(x,y)=(3,6)$, $w_0=1$, $\eta=0.05$. $w_1$ = ?

<details><summary>Answer dekho</summary>

$L'(w)=2(wx-y)x=2(3-6)(3)=-18$. $w_1=1-0.05(-18)=1+0.9=$ **1.9**.

</details>

**4.** 600 m fencing se nadi ke kinare rectangular khet (nadi wali side par fence nahi). Max area (m²)?

<details><summary>Answer dekho</summary>

Perpendicular sides $x$, parallel side $600-2x$. $A=x(600-2x)$, $A'=600-4x=0$ → $x=150$, parallel side $300$. $A=150\cdot300=$ **45000** ($=\frac{L^2}{8}$).

</details>

**5. (MCQ)** $f(x)=x^2e^{-x}$ ka $[0,\infty)$ par global maximum value?
(A) $\frac{4}{e^2}$ (B) $\frac1e$ (C) $0$ (D) koi max nahi

<details><summary>Answer dekho</summary>

$f'=(2x-x^2)e^{-x}=x(2-x)e^{-x}$ → $x=0,2$. $f(0)=0$; $f(2)=4e^{-2}\approx0.541$; $x\to\infty$ par $f\to0$. Global max $=\frac4{e^2}$. **(A).** ($\frac1e$ to $xe^{-x}$ ka max hai.)

</details>

## Ek page me
- Critical point: $f'=0$ ya $f'$ undefined, **domain ke andar**.
- $f''>0$ min, $f''<0$ max, $f''=0$ → $f'$ ka sign change dekho ($x^4$ min hai).
- Closed $[a,b]$: critical points + endpoints ki table; sabse bada/chhota lo.
- "Value" maanga to $f(x^*)$, "point" maanga to $x^*$.
- Convex ⇔ $f''\ge0$ ⇔ $f'$ non-decreasing ⇔ $f(y)\ge f(x)+f'(x)(y-x)$ (tangent neeche, chord upar).
- Convex: local min = global min; par min exist na bhi kare ($e^x$).
- Inflection = $f''$ ka **sign change**, sirf $f''=0$ nahi.
- $Ax^2+Bx+C\ge0\ \forall x$ ($A>0$) ⇔ $B^2-4AC\le0$.
- $\sum(x-a_i)^2$ → mean; $\sum|x-a_i|$ → median.
- Shortcuts: $x+ky=S$ → $x=\frac S2$; fence 3 sides → area $\frac{L^2}8$; box $a\times a$ → $x=\frac a6$, $V=\frac{2a^3}{27}$.
- GD: $x\leftarrow x-\eta f'(x)$; $(wx-y)^2$ ka derivative $2(wx-y)x$.
- $cx^2$ par $x_{k+1}=(1-2c\eta)x_k$; converge ⇔ $0<\eta<\frac1c$ ($x^2$: $\eta<1$, $\eta=1$ oscillate, $\eta>1$ diverge).

Revision ke liye **Short note** tab dekho.
