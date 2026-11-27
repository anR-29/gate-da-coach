# Limits, continuity and composition

> **Time:** ~35 min · **Pehle aana chahiye:** Class 12 functions, basic derivatives ($e^x$, $\sin x$, $\ln x$), $|x|$ ka matlab · **Day:** 22

## Ye topic kyun?
Limit poochta hai: "jab $x$ kisi point ke *paas* jaata hai, $f(x)$ kis value ke paas jaata hai?" — chahe us point par function defined ho ya na ho. Derivative, gradient descent, continuity — calculus ka sab kuch isi par khada hai. GATE DA me 1–2 marks ke sawal aate hain: L'Hôpital / standard limits se value nikalo, left aur right limit compare karo, piecewise function ko continuous banane ke liye constant nikalo, $1^\infty$ form, aur $f(g(x))$ ka limit.

## Picture se samjho

Ek point $x=a$ par function teen tarah se behave kar sakta hai:

<figure class="fig">
<svg viewBox="0 0 330 150" xmlns="http://www.w3.org/2000/svg">
<line x1="10" y1="120" x2="100" y2="120" style="stroke:var(--muted)" stroke-width="1"/>
<line x1="120" y1="120" x2="210" y2="120" style="stroke:var(--muted)" stroke-width="1"/>
<line x1="230" y1="120" x2="325" y2="120" style="stroke:var(--muted)" stroke-width="1"/>
<line x1="55" y1="120" x2="55" y2="20" style="stroke:var(--muted)" stroke-dasharray="3 3" stroke-width="1"/>
<line x1="170" y1="120" x2="170" y2="20" style="stroke:var(--muted)" stroke-dasharray="3 3" stroke-width="1"/>
<line x1="280" y1="120" x2="280" y2="20" style="stroke:var(--muted)" stroke-dasharray="3 3" stroke-width="1"/>
<path d="M 15 110 Q 55 30 95 60" style="fill:none;stroke:var(--good)" stroke-width="2"/>
<circle cx="55" cy="57.5" r="3.5" style="fill:var(--good)"/>
<line x1="125" y1="110" x2="215" y2="40" style="stroke:var(--info)" stroke-width="2"/>
<circle cx="170" cy="75" r="4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<circle cx="170" cy="40" r="3.5" style="fill:var(--bad)"/>
<line x1="235" y1="100" x2="280" y2="70" style="stroke:var(--mark)" stroke-width="2"/>
<circle cx="280" cy="70" r="4" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<line x1="280" y1="105" x2="322" y2="88" style="stroke:var(--mark)" stroke-width="2"/>
<circle cx="280" cy="105" r="3.5" style="fill:var(--mark)"/>
<text x="55" y="135" font-size="10" text-anchor="middle" fill="currentColor">continuous</text>
<text x="55" y="147" font-size="9" text-anchor="middle" fill="currentColor">L = R = f(a)</text>
<text x="170" y="135" font-size="10" text-anchor="middle" fill="currentColor">hole (removable)</text>
<text x="170" y="147" font-size="9" text-anchor="middle" fill="currentColor">L = R ≠ f(a)</text>
<text x="280" y="135" font-size="10" text-anchor="middle" fill="currentColor">jump</text>
<text x="280" y="147" font-size="9" text-anchor="middle" fill="currentColor">L ≠ R, limit nahi</text>
</svg>
<figcaption>Khaali circle = graph wahan tak aata hai par us point par value nahi; bhara dot = f(a) ki asli value. L = left limit, R = right limit.</figcaption>
</figure>

Dhyan do: beech wale panel me curve dono taraf se ek hi height (khaali circle) ki taraf jaata hai, to **limit exist karta hai** — bhale hi $f(a)$ (lal dot) kahin aur baitha ho. Limit ko $f(a)$ se koi matlab nahi. Teesre panel me left se aate ho to ek height, right se aate ho to doosri — limit exist nahi karta. Continuous sirf pehla hai, jahan teeno cheezein (left, right, $f(a)$) same hain.

## Concept step-by-step

### 1. Limit ka matlab
**Idea:** $\lim_{x\to a}f(x)=L$ ka matlab: $x$ ko $a$ ke jitna paas chaho le jao (par $x\ne a$), $f(x)$ utna hi $L$ ke paas aayega.

**Example:** $f(x)=\frac{x^2-4}{x-2}$. $x=2$ par $\frac00$ — defined nahi. Lekin $x\ne2$ ke liye $\frac{(x-2)(x+2)}{x-2}=x+2$. To $\lim_{x\to2}f(x)=4$. ($x=1.99$ par $3.99$, $x=2.01$ par $4.01$.)

<figure class="fig">
<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="calc-limits-s1-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--mark)"/></marker></defs>
<line x1="32" y1="140" x2="240" y2="140" style="stroke:var(--muted)"/>
<line x1="36" y1="144" x2="36" y2="6" style="stroke:var(--muted)"/>
<line x1="136" y1="140" x2="136" y2="66" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<line x1="36" y1="60" x2="130" y2="60" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<polyline points="51,94 90.9,78 130.9,62" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<polyline points="231,22 186.1,40 141.1,58" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="136" cy="60" r="4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<line x1="82.3" y1="70.7" x2="119.8" y2="55.7" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#calc-limits-s1-arr)"/>
<line x1="189.7" y1="49.3" x2="152.2" y2="64.3" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#calc-limits-s1-arr)"/>
<text x="136" y="156" font-size="12" text-anchor="middle" fill="currentColor">2</text>
<text x="28" y="64" font-size="12" text-anchor="end" fill="currentColor">4</text>
<text x="44" y="22" font-size="12" fill="currentColor">y = (x²−4)/(x−2)</text>
<text x="250" y="40" font-size="12" fill="currentColor">x=1.99 → f=3.99</text>
<text x="250" y="60" font-size="12" fill="currentColor">x=2.01 → f=4.01</text>
<text x="250" y="88" font-size="12" style="fill:var(--bad)">x=2: 0/0, hole</text>
<text x="250" y="116" font-size="13" style="fill:var(--good)">limit = 4</text>
</svg>
<figcaption>Graph dono taraf se height 4 ki taraf jaata hai. x = 2 par sirf khaali circle hai (0/0), phir bhi limit 4 hai.</figcaption>
</figure>

**Dhyan do:** $\frac00$ ka matlab "answer 0" ya "answer exist nahi karta" nahi hai. Ye *indeterminate form* hai — aur kaam karna padega (factor, L'Hôpital, Taylor).

### 2. One-sided limits
**Idea:** $x\to a^-$ = left se (chhote values se) aana; $x\to a^+$ = right se.
$$\lim_{x\to a}f(x)\text{ exists}\iff\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x).$$

**Example 1:** $f(x)=\frac{|x-3|}{x-3}$. $x>3$ par $|x-3|=x-3$, $f=1$. $x<3$ par $|x-3|=-(x-3)$, $f=-1$. Left $-1$, right $1$ → limit exist nahi karta.

**Example 2 (floor):** $\lfloor x\rfloor$ = $x$ se chhota ya barabar sabse bada integer. $\lfloor2.7\rfloor=2$, $\lfloor-1.3\rfloor=-2$.

<figure class="fig">
<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<line x1="20" y1="170" x2="300" y2="170" style="stroke:var(--muted)" stroke-width="1"/>
<line x1="30" y1="185" x2="30" y2="20" style="stroke:var(--muted)" stroke-width="1"/>
<line x1="30" y1="170" x2="90" y2="170" style="stroke:var(--info)" stroke-width="3"/>
<circle cx="30" cy="170" r="4" style="fill:var(--info)"/>
<circle cx="90" cy="170" r="4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<line x1="90" y1="135" x2="150" y2="135" style="stroke:var(--info)" stroke-width="3"/>
<circle cx="90" cy="135" r="4" style="fill:var(--info)"/>
<circle cx="150" cy="135" r="4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<line x1="150" y1="100" x2="210" y2="100" style="stroke:var(--info)" stroke-width="3"/>
<circle cx="150" cy="100" r="4" style="fill:var(--info)"/>
<circle cx="210" cy="100" r="4" style="fill:none;stroke:var(--bad)" stroke-width="2"/>
<line x1="210" y1="65" x2="270" y2="65" style="stroke:var(--info)" stroke-width="3"/>
<circle cx="210" cy="65" r="4" style="fill:var(--good)"/>
<circle cx="270" cy="65" r="4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="30" y="190" font-size="11" text-anchor="middle" fill="currentColor">0</text>
<text x="90" y="190" font-size="11" text-anchor="middle" fill="currentColor">1</text>
<text x="150" y="190" font-size="11" text-anchor="middle" fill="currentColor">2</text>
<text x="210" y="190" font-size="11" text-anchor="middle" fill="currentColor">3</text>
<text x="270" y="190" font-size="11" text-anchor="middle" fill="currentColor">4</text>
<text x="150" y="88" font-size="11" fill="currentColor">x → 3⁻ : 2</text>
<text x="218" y="52" font-size="11" fill="currentColor">x → 3⁺ : 3 = f(3)</text>
<text x="40" y="35" font-size="12" fill="currentColor">y = ⌊x⌋</text>
</svg>
<figcaption>Floor function ki seedhiyaan: har integer n par left limit n − 1, right limit n (aur value bhi n).</figcaption>
</figure>

Integer $n$ par: left limit $n-1$, right limit $n$, $\lfloor n\rfloor=n$. To har integer par limit exist nahi karta; function right-continuous hai.

**Example 3:** $e^{1/x}$ at $0$: $x\to0^+$ par $1/x\to+\infty$, $e^{1/x}\to\infty$. $x\to0^-$ par $1/x\to-\infty$, $e^{1/x}\to0$. Left $0$, right $\infty$ — limit nahi.

**Dhyan do:** $|x-a|$, $\lfloor x\rfloor$, $\sqrt{(\ldots)^2}$, $e^{1/x}$, piecewise definitions — inhe dekhte hi dono side alag-alag nikalo.

### 3. Continuity aur constant nikalna
**Definition:** $f$ continuous at $a$ $\iff\lim_{x\to a^-}f=\lim_{x\to a^+}f=f(a)$. Teen cheezein ek line me likho aur barabar karo.

**Example:** $f(x)=\begin{cases}ax+1,&x<1\\3,&x=1\\x^2+b,&x>1\end{cases}$ continuous at $1$.
1. Left: $a+1$. Value: $3$. Right: $1+b$.
2. $a+1=3\Rightarrow a=2$; $1+b=3\Rightarrow b=2$.

<figure class="fig">
<svg viewBox="0 0 440 178" xmlns="http://www.w3.org/2000/svg">
<line x1="30" y1="132" x2="198" y2="132" style="stroke:var(--muted)"/>
<line x1="34" y1="136" x2="34" y2="24" style="stroke:var(--muted)"/>
<text x="114" y="147" font-size="12" text-anchor="middle" fill="currentColor">1</text>
<line x1="250" y1="132" x2="418" y2="132" style="stroke:var(--muted)"/>
<line x1="254" y1="136" x2="254" y2="24" style="stroke:var(--muted)"/>
<text x="334" y="147" font-size="12" text-anchor="middle" fill="currentColor">1</text>
<line x1="34" y1="114.7" x2="108" y2="114.7" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<text x="28" y="118.7" font-size="11" text-anchor="end" fill="currentColor">1</text>
<line x1="34" y1="97.3" x2="108" y2="97.3" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<text x="28" y="101.3" font-size="11" text-anchor="end" fill="currentColor">2</text>
<line x1="34" y1="80" x2="108" y2="80" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<text x="28" y="84" font-size="11" text-anchor="end" fill="currentColor">3</text>
<line x1="254" y1="80" x2="328" y2="80" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<text x="248" y="84" font-size="11" text-anchor="end" fill="currentColor">3</text>
<polyline points="38,113.8 73.3,106.1 108.6,98.5" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<polyline points="190,66.1 182.9,72 175.8,77.5 168.7,82.9 161.6,87.9 154.5,92.7 147.4,97.2 140.3,101.4 133.2,105.3 126.1,109 119,112.4" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="114" cy="97.3" r="4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<circle cx="114" cy="114.7" r="4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<circle cx="114" cy="80" r="4" style="fill:var(--bad)"/>
<polyline points="258,112.9 296,96.5 334,80" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<polyline points="334,80 341.6,76.6 349.2,72.8 356.8,68.7 364.4,64.3 372,59.6 379.6,54.6 387.2,49.3 394.8,43.6 402.4,37.7 410,31.4" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="334" cy="80" r="4.5" style="fill:var(--good)"/>
<text x="114" y="16" font-size="12" text-anchor="middle" style="fill:var(--bad)">a = 1, b = 0 ✗</text>
<text x="334" y="16" font-size="12" text-anchor="middle" style="fill:var(--good)">a = 2, b = 2 ✓</text>
<text x="114" y="168" font-size="12" text-anchor="middle" fill="currentColor">left 2, right 1, f(1) = 3</text>
<text x="334" y="168" font-size="12" text-anchor="middle" fill="currentColor">left = right = f(1) = 3</text>
</svg>
<figcaption>Galat a, b par left limit, right limit aur f(1) teen alag heights par hain. a = 2, b = 2 par teeno 3 par milte hain: continuous.</figcaption>
</figure>

Agar function ke kai break points hon (jaise $x=1$ aur $x=2$), to har point par ek-ek equation banao aur saath me solve karo.

**Dhyan do:** sirf ek side match karke ruk jaana galat. Aur "$\le$" wali side par value bhi wahi formula deta hai — dhyan se dekho $f(a)$ kis piece se aata hai.

### 4. Algebra se $0/0$ hatana
- **Factor aur cancel:** $\frac{x^2-9}{x-3}=x+3\to6$ at $x=3$.
- **Rationalize (conjugate se multiply):** $\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}=\lim\frac{(x+4)-4}{x(\sqrt{x+4}+2)}=\lim\frac1{\sqrt{x+4}+2}=\frac14$.

<figure class="fig">
<svg viewBox="0 0 440 172" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="calc-limits-s4-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--mark)"/></marker></defs>
<line x1="30" y1="136" x2="178" y2="136" style="stroke:var(--muted)"/>
<line x1="34" y1="140" x2="34" y2="22" style="stroke:var(--muted)"/>
<line x1="118" y1="136" x2="118" y2="68.7" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<line x1="34" y1="62.7" x2="112" y2="62.7" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<text x="118" y="151" font-size="12" text-anchor="middle" fill="currentColor">3</text>
<text x="28" y="66.7" font-size="12" text-anchor="end" fill="currentColor">6</text>
<line x1="282" y1="136" x2="430" y2="136" style="stroke:var(--muted)"/>
<line x1="286" y1="140" x2="286" y2="22" style="stroke:var(--muted)"/>
<line x1="370" y1="136" x2="370" y2="68.7" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<line x1="286" y1="62.7" x2="364" y2="62.7" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<text x="370" y="151" font-size="12" text-anchor="middle" fill="currentColor">3</text>
<text x="280" y="66.7" font-size="12" text-anchor="end" fill="currentColor">6</text>
<polyline points="39.6,96.9 76.3,80.9 113,64.9" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<polyline points="168.4,40.7 145.7,50.6 123,60.5" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="118" cy="62.7" r="4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<polyline points="291.6,96.9 356,68.8 420.4,40.7" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="370" cy="62.7" r="4.5" style="fill:var(--good)"/>
<line x1="192" y1="84" x2="268" y2="84" style="stroke:var(--mark)" stroke-width="1.8" marker-end="url(#calc-limits-s4-arr)"/>
<text x="230" y="74" font-size="12" text-anchor="middle" style="fill:var(--mark)">(x−3) cancel</text>
<text x="104" y="15" font-size="12" text-anchor="middle" fill="currentColor">(x²−9)/(x−3)</text>
<text x="356" y="15" font-size="12" text-anchor="middle" fill="currentColor">x + 3</text>
<text x="104" y="167" font-size="12" text-anchor="middle" style="fill:var(--bad)">x = 3: 0/0 (hole)</text>
<text x="356" y="167" font-size="12" text-anchor="middle" style="fill:var(--good)">limit = 6</text>
</svg>
<figcaption>Factor cancel karne se graph wahi rehta hai, sirf x = 3 ka hole bhar jaata hai. Isliye limit = bhari hui value 6.</figcaption>
</figure>

**Dhyan do:** cancel tabhi valid hai jab $x\ne a$ — aur limit me $x\ne a$ hi hota hai, isliye chalta hai.

### 5. Standard limits ($x\to0$)
| Limit | Value | Kyun |
|---|---|---|
| $\frac{\sin x}{x}$ | $1$ | chhote angle par $\sin x\approx x$ |
| $\frac{\sin ax}{bx}$, $\frac{\tan ax}{bx}$ | $\frac ab$ | $\sin ax\approx ax$, $\tan ax\approx ax$ |
| $\frac{e^{ax}-1}{x}$ | $a$ | $e^{ax}\approx1+ax$ |
| $\frac{a^x-1}{x}$ | $\ln a$ | $a^x=e^{x\ln a}$, upar wala with "$a$" $=\ln a$ |
| $\frac{\ln(1+ax)}{x}$ | $a$ | $\ln(1+u)\approx u$ |
| $\frac{1-\cos ax}{x^2}$ | $\frac{a^2}2$ | $1-\cos ax=2\sin^2\frac{ax}2\approx2\cdot\frac{a^2x^2}4$ |
| $\frac{\ln x}{x}$, $x\to\infty$ | $0$ | $\ln x$ bahut dheere badhta hai |

**Example:** $\lim_{x\to0}\frac{\sin3x}{x}=3$. $\lim_{x\to0}\frac{\sin5x}{\tan2x}=\frac{5x}{2x}=\frac52$.

<figure class="fig">
<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg">
<rect x="116" y="8" width="40" height="164" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)"/>
<line x1="12" y1="90" x2="260" y2="90" style="stroke:var(--muted)"/>
<line x1="136" y1="176" x2="136" y2="4" style="stroke:var(--muted)"/>
<line x1="16" y1="168.7" x2="256" y2="11.3" style="stroke:var(--info)" stroke-width="1.3" stroke-dasharray="5,3"/>
<line x1="95" y1="170.7" x2="177" y2="9.3" style="stroke:var(--good)" stroke-width="1.3" stroke-dasharray="5,3"/>
<polyline points="16,151.1 26,148.5 36,145.2 46,141.4 56,137.1 66,132.3 76,127 86,121.5 96,115.5 106,109.4 116,103 126,96.5 136,90 146,83.5 156,77 166,70.6 176,64.5 186,58.5 196,53 206,47.7 216,42.9 226,38.6 236,34.8 246,31.5 256,28.9" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<polyline points="16,61 22,72 28,83.6 34,95.3 40,107 46,118 52,128.2 58,137.1 64,144.5 70,150.2 76,153.9 82,155.5 88,155 94,152.5 100,147.9 106,141.4 112,133.3 118,123.7 124,113.1 130,101.7 136,90 142,78.3 148,66.9 154,56.3 160,46.7 166,38.6 172,32.1 178,27.5 184,25 190,24.5 196,26.1 202,29.8 208,35.5 214,42.9 220,51.8 226,62 232,73 238,84.7 244,96.4 250,108 256,119" fill="none" style="stroke:var(--good)" stroke-width="2.5"/>
<text x="266" y="30" font-size="12" style="fill:var(--info)">sin x ≈ x</text>
<text x="266" y="50" font-size="12" style="fill:var(--good)">sin 3x ≈ 3x</text>
<text x="266" y="70" font-size="12" fill="currentColor">(0 ke paas)</text>
<text x="266" y="106" font-size="12" style="fill:var(--good)">sin 3x / x → 3</text>
<text x="266" y="126" font-size="12" fill="currentColor">sin 3x / 3x → 1</text>
</svg>
<figcaption>Solid = sin x aur sin 3x, dashed = lines x aur 3x. 0 ke paas (rangeen patti) curve apni line se chipka hai, isliye sin 3x ki jagah 3x rakh sakte ho.</figcaption>
</figure>

**Dhyan do:** scale factor mat giraao: $\frac{\sin3x}{x}\to3$, $1$ nahi. $\frac{\sin3x}{3x}\to1$ hota hai.

### 6. L'Hôpital's rule
**Rule:** agar $x\to a$ par form $\frac00$ ya $\frac\infty\infty$ hai, to
$$\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}$$
(right side exist kare to). Upar aur neeche ko **alag-alag** differentiate karo — quotient rule nahi.

**Kyun (idea):** $a$ ke paas $f(x)\approx f(a)+f'(a)(x-a)=f'(a)(x-a)$ (kyunki $f(a)=0$), same $g$ ke liye. Ratio $\frac{f'(a)(x-a)}{g'(a)(x-a)}=\frac{f'(a)}{g'(a)}$.

**Example:** $\lim_{x\to0}\frac{e^x-1-x}{x^2}$.
1. $x=0$: $\frac{1-1-0}{0}=\frac00$. ✓ L'Hôpital.
2. $\frac{e^x-1}{2x}$ — phir $\frac00$, dobara.
3. $\frac{e^x}{2}\to\frac12$.

<figure class="fig">
<svg viewBox="0 0 480 176" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="calc-limits-s6-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--mark)"/></marker></defs>
<line x1="12" y1="150" x2="230" y2="150" style="stroke:var(--muted)"/>
<polyline points="16,22.5 24.8,42.9 33.5,61.5 42.2,78.3 51,93.3 59.8,106.6 68.5,118.1 77.2,127.9 86,135.8 94.8,142 103.5,146.5 112.2,149.1 121,150 129.8,149.1 138.5,146.5 147.2,142 156,135.8 164.8,127.9 173.5,118.1 182.2,106.6 191,93.3 199.8,78.3 208.5,61.5 217.2,42.9 226,22.5" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<polyline points="16,86.2 24.8,96.4 33.5,105.7 42.2,114.1 51,121.7 59.8,128.3 68.5,134.1 77.2,138.9 86,142.9 94.8,146 103.5,148.2 112.2,149.6 121,150 129.8,149.6 138.5,148.2 147.2,146 156,142.9 164.8,138.9 173.5,134.1 182.2,128.3 191,121.7 199.8,114.1 208.5,105.7 217.2,96.4 226,86.2" fill="none" style="stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="4,3"/>
<polyline points="16,109 24.8,114.4 33.5,119.6 42.2,124.5 51,129.2 59.8,133.5 68.5,137.4 77.2,140.9 86,144 94.8,146.5 103.5,148.4 112.2,149.6 121,150 129.8,149.5 138.5,148.1 147.2,145.5 156,141.6 164.8,136.2 173.5,129.2 182.2,120.3 191,109.3 199.8,95.9 208.5,79.7 217.2,60.5 226,37.7" fill="none" style="stroke:var(--good)" stroke-width="2.5"/>
<circle cx="121" cy="150" r="3.5" fill="currentColor"/>
<text x="121" y="40" font-size="12" text-anchor="middle" style="fill:var(--info)">x²</text>
<text x="121" y="58" font-size="12" text-anchor="middle" style="fill:var(--good)">eˣ−1−x</text>
<text x="121" y="76" font-size="12" text-anchor="middle" style="fill:var(--muted)">x²/2</text>
<text x="121" y="166" font-size="11" text-anchor="middle" fill="currentColor">0</text>
<rect x="262" y="10" width="204" height="30" rx="5" fill="none" style="stroke:var(--muted)"/>
<text x="364" y="30" font-size="12" text-anchor="middle" fill="currentColor">(eˣ−1−x) / x² : 0/0</text>
<rect x="262" y="72" width="204" height="30" rx="5" fill="none" style="stroke:var(--muted)"/>
<text x="364" y="92" font-size="12" text-anchor="middle" fill="currentColor">(eˣ−1) / 2x : 0/0</text>
<rect x="262" y="134" width="204" height="30" rx="5" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<text x="364" y="154" font-size="12" text-anchor="middle" fill="currentColor">eˣ / 2 → 1/2</text>
<line x1="290" y1="41" x2="290" y2="70" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#calc-limits-s6-arr)"/>
<line x1="290" y1="103" x2="290" y2="132" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#calc-limits-s6-arr)"/>
<text x="300" y="60" font-size="12" style="fill:var(--mark)">alag-alag d/dx</text>
<text x="300" y="122" font-size="12" style="fill:var(--mark)">phir se d/dx</text>
</svg>
<figcaption>Jab tak 0/0 rahe, upar aur neeche alag-alag differentiate karo. Graph: 0 ke paas eˣ−1−x lagbhag x²/2 hai, yaani x² ka aadha, isliye answer 1/2.</figcaption>
</figure>

**Dhyan do:** har step ke baad form check karo. Agar form $0/0$ nahi hai to L'Hôpital mat lagao: $\lim_{x\to0}\frac{x+1}{x+2}=\frac12$, par galti se derivative lo to $\frac11=1$ — galat.

### 7. Taylor substitution (aksar fastest)
$x\to0$ ke paas:
$$e^u=1+u+\tfrac{u^2}{2}+\tfrac{u^3}{6}+\cdots,\quad\sin u=u-\tfrac{u^3}{6}+\cdots,\quad\cos u=1-\tfrac{u^2}{2}+\cdots,\quad\ln(1+u)=u-\tfrac{u^2}{2}+\cdots$$
Numerator aur denominator me pehla non-zero term rakho, baaki chhod do.

**Example:** $\lim_{x\to0}\frac{x-\sin x}{x^3}$: $x-\sin x=x-(x-\frac{x^3}6)=\frac{x^3}6$. Limit $=\frac16$. (L'Hôpital se teen baar differentiate karna padta.)

<figure class="fig">
<svg viewBox="0 0 420 176" xmlns="http://www.w3.org/2000/svg">
<line x1="12" y1="88" x2="260" y2="88" style="stroke:var(--muted)"/>
<line x1="136" y1="172" x2="136" y2="4" style="stroke:var(--muted)"/>
<polyline points="20.4,167.4 28.6,151.6 36.9,138 45.1,126.5 53.4,116.9 61.7,109.1 69.9,102.8 78.2,97.9 86.4,94.3 94.7,91.6 103,89.9 111.2,88.8 119.5,88.2 127.7,88 136,88 144.3,88 152.5,87.8 160.8,87.2 169,86.1 177.3,84.4 185.6,81.7 193.8,78.1 202.1,73.2 210.3,66.9 218.6,59.1 226.9,49.5 235.1,38 243.4,24.4 251.6,8.6" fill="none" style="stroke:var(--bad)" stroke-width="1.8" stroke-dasharray="5,3"/>
<polyline points="16,157.6 24.6,145.6 33.1,134.7 41.7,125 50.3,116.6 58.9,109.3 67.4,103.3 76,98.4 84.6,94.7 93.1,91.9 101.7,90 110.3,88.9 118.9,88.3 127.4,88 136,88 144.6,88 153.1,87.7 161.7,87.1 170.3,86 178.9,84.1 187.4,81.3 196,77.6 204.6,72.7 213.1,66.7 221.7,59.4 230.3,51 238.9,41.3 247.4,30.4 256,18.4" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<text x="268" y="36" font-size="12" style="fill:var(--info)">x − sin x</text>
<text x="268" y="56" font-size="12" style="fill:var(--bad)">x³/6 (dashed)</text>
<text x="268" y="88" font-size="12" fill="currentColor">0 ke paas</text>
<text x="268" y="104" font-size="12" fill="currentColor">ek hi curve</text>
<text x="268" y="134" font-size="13" style="fill:var(--good)">ratio → 1/6</text>
</svg>
<figcaption>0 ke paas x − sin x aur uska pehla Taylor term x³/6 ek doosre par chadhe hain (door jaakar alag hote hain). Isliye (x − sin x)/x³ → 1/6.</figcaption>
</figure>

**Dhyan do:** jitni power denominator me hai, numerator me utni power tak terms rakho. $e^{3x}-1-3x$ me $e^{3x}=1+3x+\frac{9x^2}2+\cdots$, to ye $\frac92x^2$ hai.

### 8. $1^\infty$ form
**Idea:** base $\to1$, exponent $\to\infty$. Answer $1$ nahi hota! $f^g=e^{g\ln f}$, aur $f\to1$ par $\ln f\approx f-1$. To
$$\lim f^g=e^{\lim(f-1)\,g}.$$
Special case: $\left(1+\frac ax\right)^{bx}\to e^{ab}$ as $x\to\infty$ (kyunki $(f-1)g=\frac ax\cdot bx=ab$).

**Example:** $\lim_{x\to0}(1+2x)^{1/x}$: $(f-1)g=2x\cdot\frac1x=2$, answer $e^2\approx7.39$. Aur $\lim_{x\to0}(\cos x)^{1/x^2}$: $(\cos x-1)\cdot\frac1{x^2}\to-\frac12$, answer $e^{-1/2}\approx0.61$.

<figure class="fig">
<svg viewBox="0 0 430 176" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="calc-limits-s8-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--mark)"/></marker></defs>
<line x1="40" y1="150" x2="258" y2="150" style="stroke:var(--muted)"/>
<line x1="81.9" y1="154" x2="81.9" y2="6" style="stroke:var(--muted)"/>
<line x1="44" y1="76.1" x2="254" y2="76.1" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<line x1="44" y1="140" x2="254" y2="140" style="stroke:var(--bad)" stroke-dasharray="3 3"/>
<polyline points="47.4,21.4 50.5,29.6 53.5,36.8 56.5,43.2 59.6,48.8 62.6,53.8 65.7,58.3 68.7,62.3 71.7,66 74.8,69.4 77.8,72.4" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<polyline points="254,120 245.6,119.3 237.2,118.6 228.8,117.9 220.4,117.1 212,116.2 203.6,115.2 195.2,114.2 186.9,113 178.5,111.8 170.1,110.4 161.7,108.8 153.3,107.1 144.9,105.2 136.5,103 128.1,100.4 119.7,97.5 111.3,94.1 102.9,90.2 94.5,85.4 86.1,79.6" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="81.9" cy="76.1" r="4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<line x1="162.3" y1="98.4" x2="105.5" y2="79.9" style="stroke:var(--mark)" stroke-width="1.6" marker-end="url(#calc-limits-s8-arr)"/>
<text x="40" y="80.1" font-size="11" text-anchor="end" fill="currentColor">7.39</text>
<text x="40" y="144" font-size="11" text-anchor="end" style="fill:var(--bad)">1</text>
<text x="81.9" y="164" font-size="11" text-anchor="middle" fill="currentColor">0</text>
<text x="124" y="22" font-size="12" fill="currentColor">y = (1+2x)^(1/x)</text>
<text x="264" y="48" font-size="12" fill="currentColor">x = 0.1: 6.19</text>
<text x="264" y="66" font-size="12" fill="currentColor">x = 0.01: 7.24</text>
<text x="264" y="84" font-size="12" fill="currentColor">x = −0.01: 7.54</text>
<text x="264" y="112" font-size="12" style="fill:var(--good)">limit = e² ≈ 7.39</text>
<text x="264" y="138" font-size="12" style="fill:var(--bad)">1 nahi!</text>
</svg>
<figcaption>Base 1 ke paas hai, phir bhi curve 0 par height e² ≈ 7.39 ki taraf jaata hai, 1 (lal dashed line) ki taraf nahi.</figcaption>
</figure>

**Dhyan do:** "$1$ ki koi bhi power $1$" sirf tab sach hai jab base *exactly* $1$ ho. Yahan base $1$ ke paas hai, aur exponent bahut bada — dono ki takkar se $e^{(\ldots)}$ aata hai.

### 9. $\sqrt{u^2}=|u|$
Square root hamesha non-negative deta hai. $\sqrt{\sin^2x}=|\sin x|$, $\sin x$ nahi.
Useful identity: $1-\cos2x=2\sin^2x$, to $\sqrt{1-\cos2x}=\sqrt2\,|\sin x|$.

**Example:** $\lim_{x\to0^+}\frac{x}{\sqrt{1-\cos2x}}=\lim\frac{x}{\sqrt2\sin x}=\frac1{\sqrt2}\approx0.71$. Left side ($x<0$): $|\sin x|=-\sin x$, limit $-\frac1{\sqrt2}$. Dono alag → two-sided limit exist nahi karta.

<figure class="fig">
<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg">
<line x1="12" y1="85" x2="240" y2="85" style="stroke:var(--muted)"/>
<line x1="126" y1="166" x2="126" y2="4" style="stroke:var(--muted)"/>
<polyline points="236,18.5 229.5,25.2 222.9,30.7 216.4,35.1 209.9,38.8 203.3,41.9 196.8,44.4 190.3,46.6 183.7,48.4 177.2,49.9 170.7,51.1 164.2,52.2 157.6,53 151.1,53.7 144.6,54.2 138,54.5 131.5,54.7" fill="none" style="stroke:var(--good)" stroke-width="2.5"/>
<polyline points="16,151.5 22.5,144.8 29.1,139.3 35.6,134.9 42.1,131.2 48.7,128.1 55.2,125.6 61.7,123.4 68.3,121.6 74.8,120.1 81.3,118.9 87.8,117.8 94.4,117 100.9,116.3 107.4,115.8 114,115.5 120.5,115.3" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="126" cy="54.8" r="4" style="fill:none;stroke:var(--good)" stroke-width="2"/>
<circle cx="126" cy="115.2" r="4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="248" y="22" font-size="12" fill="currentColor">y = x/√(1−cos 2x)</text>
<text x="248" y="54" font-size="12" style="fill:var(--good)">right se: +0.71</text>
<text x="248" y="74" font-size="12" style="fill:var(--info)">left se: −0.71</text>
<text x="248" y="106" font-size="12" fill="currentColor">dono alag:</text>
<text x="248" y="122" font-size="12" style="fill:var(--bad)">limit nahi</text>
</svg>
<figcaption>√(1 − cos 2x) = √2 |sin x| hai, isliye 0 ke left me sign palat jaata hai: right se +1/√2, left se −1/√2. Beech me jump hai.</figcaption>
</figure>

**Dhyan do:** jahan bhi $\sqrt{(\cdot)^2}$ ya $|\cdot|$ ho, $0$ ke left aur right ka sign alag likho.

### 10. Composition aur uska limit
**Composition:** $(f\circ g)(x)=f(g(x))$ — pehle andar wala $g$, phir $f$.
Example: $f(x)=x^2+1$, $g(x)=2x-3$: $(f\circ g)(2)=f(1)=2$, jabki $(g\circ f)(2)=g(5)=7$. Order matter karta hai.

**Limit rule:** agar $g(x)\to b$ aur $f$ $b$ par continuous hai, to $f(g(x))\to f(b)$ — limit ko andar le ja sakte ho.
Example: $\lim_{x\to0}e^{\sin3x/x}=e^{3}$ (kyunki $e^u$ continuous hai).

**Agar $f$ $b$ par continuous nahi:** dekho $g$ $b$ ke paas *kaise* aata hai — kis side se, ya exactly $b$ ke barabar?
Example: $f=\lfloor\cdot\rfloor$, $g(x)=1-x^2$. $x\to0$ par $g\to1$ lekin hamesha $1$ se *neeche* se ($1-x^2<1$). To $\lfloor g(x)\rfloor=0$ paas me, limit $0$. Lekin $f(\lim g)=\lfloor1\rfloor=1$. Dono alag!

<figure class="fig">
<svg viewBox="0 0 430 180" xmlns="http://www.w3.org/2000/svg">
<line x1="12" y1="92.8" x2="250" y2="92.8" style="stroke:var(--muted)"/>
<line x1="131" y1="174" x2="131" y2="6" style="stroke:var(--muted)"/>
<polyline points="16,138.1 24.2,124.3 32.4,111.5 40.6,99.7 48.9,88.9 57.1,79.1 65.3,70.4 73.5,62.7 81.7,56.1 89.9,50.4 98.1,45.8 106.4,42.2 114.6,39.6 122.8,38.1 131,37.6 139.2,38.1 147.4,39.6 155.6,42.2 163.9,45.8 172.1,50.4 180.3,56.1 188.5,62.7 196.7,70.4 204.9,79.1 213.1,88.9 221.4,99.7 229.6,111.5 237.8,124.3 246,138.1" fill="none" style="stroke:var(--info)" stroke-width="1.5" stroke-dasharray="5,3"/>
<line x1="45.8" y1="92.8" x2="125.5" y2="92.8" style="stroke:var(--mark)" stroke-width="3.5"/>
<line x1="136.5" y1="92.8" x2="216.2" y2="92.8" style="stroke:var(--mark)" stroke-width="3.5"/>
<line x1="16" y1="147.9" x2="40.3" y2="147.9" style="stroke:var(--mark)" stroke-width="3.5"/>
<line x1="221.7" y1="147.9" x2="246" y2="147.9" style="stroke:var(--mark)" stroke-width="3.5"/>
<circle cx="45.8" cy="92.8" r="4" style="fill:var(--mark)"/>
<circle cx="45.8" cy="147.9" r="4" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<circle cx="216.2" cy="92.8" r="4" style="fill:var(--mark)"/>
<circle cx="216.2" cy="147.9" r="4" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<circle cx="131" cy="92.8" r="4" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<circle cx="131" cy="37.6" r="4.5" style="fill:var(--bad)"/>
<text x="141" y="31.6" font-size="11" fill="currentColor">1</text>
<text x="232.4" y="163.9" font-size="11" text-anchor="middle" fill="currentColor">−1</text>
<text x="258" y="28" font-size="12" style="fill:var(--info)">g = 1 − x² (dashed)</text>
<text x="258" y="48" font-size="12" style="fill:var(--mark)">⌊g⌋ (moti line)</text>
<text x="258" y="82" font-size="12" fill="currentColor">x → 0: ⌊g⌋ = 0</text>
<text x="258" y="100" font-size="12" style="fill:var(--good)">limit = 0</text>
<text x="258" y="130" font-size="12" style="fill:var(--bad)">par ⌊g(0)⌋ = 1</text>
</svg>
<figcaption>g = 1 − x² hamesha neeche se 1 ki taraf aata hai, isliye 0 ke paas ⌊g⌋ = 0 rehta hai: limit 0. Sirf x = 0 par ⌊1⌋ = 1 (lal dot).</figcaption>
</figure>

**Dhyan do:** $\lim f(g(x))=f(\lim g(x))$ blindly mat lagao jab $f$ me jump ho (floor, sgn, piecewise).

## Solved examples

**Example 1 (MCQ, easy):** $\displaystyle\lim_{x\to0}\frac{e^{4x}-1}{\sin2x}$ barabar hai:
(A) $1$ (B) $2$ (C) $4$ (D) $\frac12$

**Soch:** $\frac00$, aur dono standard forms: $e^{ax}-1\approx ax$, $\sin bx\approx bx$.

**Solution:**
1. $e^{4x}-1\approx4x$, $\sin2x\approx2x$.
2. Ratio $\frac{4x}{2x}=2$.
3. L'Hôpital se check: $\frac{4e^{4x}}{2\cos2x}\to\frac42=2$. Answer **(B)**.

**Galti kahan hoti hai:** dono standard limits ko "1" maan lena → (A). Ya sirf numerator ka factor $4$ lena → (C).

**Example 2 (NAT, easy-medium):** $f(x)=\begin{cases}\dfrac{1-\cos4x}{x^2},&x<0\\a,&x=0\\b+3x,&x>0\end{cases}$ $x=0$ par continuous hai. $a+b$ nikalo.

**Soch:** continuity → left $=f(0)=$ right.

**Solution:**
1. Left: $\frac{1-\cos4x}{x^2}\to\frac{4^2}{2}=8$.
2. Right: $b+0=b$.
3. $8=a=b$, to $a=8$, $b=8$, $a+b=16$.

**Galti kahan hoti hai:** $\frac{1-\cos4x}{x^2}\to\frac42=2$ (square bhoolna) ya $\to\frac12$ (scale factor girana). Phir $a+b=4$ ya $1$.

**Example 3 (MSQ, medium):** $g(x)=\dfrac{\sin x}{\sqrt{1-\cos2x}}$ ($x\ne0$). Kaunse sahi?
(A) $\lim_{x\to0^+}g(x)=\frac1{\sqrt2}$
(B) $\lim_{x\to0^-}g(x)=\frac1{\sqrt2}$
(C) $\lim_{x\to0}g(x)$ exist nahi karta
(D) $\lim_{x\to0}|g(x)|=\frac1{\sqrt2}$

**Soch:** $\sqrt{1-\cos2x}=\sqrt2|\sin x|$ — modulus aaya, to sides alag.

**Solution:**
1. $g(x)=\frac{\sin x}{\sqrt2|\sin x|}$.
2. $x\to0^+$: $\sin x>0$, $g=\frac1{\sqrt2}$. (A) ✓
3. $x\to0^-$: $\sin x<0$, $g=-\frac1{\sqrt2}$. (B) ✗
4. Left ≠ right, (C) ✓.
5. $|g|=\frac1{\sqrt2}$ dono side, (D) ✓.

Answer **(A), (C), (D)**.

**Galti kahan hoti hai:** $\sqrt{2\sin^2x}=\sqrt2\sin x$ likh dena; tab $g=\frac1{\sqrt2}$ har jagah lagta hai aur (B) tick ho jaata hai, (C) chhoot jaata hai.

**Example 4 (NAT, medium):** $\displaystyle\lim_{x\to0}\frac{e^{2x}-1-2x}{1-\cos x}$ nikalo.

**Soch:** $\frac00$; numerator aur denominator dono second order — Taylor sabse saaf.

**Solution:**
1. $e^{2x}=1+2x+\frac{(2x)^2}{2}+\cdots=1+2x+2x^2+\cdots$, to numerator $\approx2x^2$.
2. $1-\cos x\approx\frac{x^2}2$.
3. Ratio $\frac{2x^2}{x^2/2}=4$.
4. L'Hôpital se: $\frac{2e^{2x}-2}{\sin x}$ (phir $\frac00$) $\to\frac{4e^{2x}}{\cos x}\to4$. ✓

**Galti kahan hoti hai:** pehle L'Hôpital ke baad hi $x=0$ daal dena: $\frac{0}{0}$ ko "0" maan lena. Ya $e^{2x}$ ke expansion me $\frac{(2x)^2}{2}$ ki jagah $\frac{2x^2}{2}=x^2$ likhna → answer $2$.

**Example 5 (NAT, medium-hard):** $\displaystyle\lim_{x\to\infty}\left(\frac{x+3}{x-1}\right)^{x}$ (2 decimal tak).

**Soch:** base $\to1$, exponent $\to\infty$: $1^\infty$.

**Solution:**
1. $f-1=\frac{x+3}{x-1}-1=\frac{4}{x-1}$.
2. $(f-1)g=\frac{4x}{x-1}\to4$.
3. Answer $e^4\approx54.60$.

**Galti kahan hoti hai:** "base $\to1$, to answer $1$". Ya $f-1$ ko $\frac3x$ (sirf numerator dekhkar) lena → $e^3\approx20.09$.

**Example 6 (MCQ, hard):** $h(x)=\lfloor\cos x\rfloor$. $x=0$ par kaunsa sahi hai?
(A) $\lim_{x\to0}h(x)=1$ aur $h$ continuous hai
(B) $\lim_{x\to0}h(x)=0$, $h(0)=1$, $h$ continuous nahi
(C) $\lim_{x\to0}h(x)$ exist nahi karta
(D) $\lim_{x\to0}h(x)=0$ aur $h$ continuous hai

**Soch:** outer function floor $1$ par jump karta hai, to dekho $\cos x$ $1$ ke paas kaise aata hai.

**Solution:**
1. $x\ne0$ (paas me): $\cos x<1$ aur $\cos x>0$, to $\lfloor\cos x\rfloor=0$. Dono sides se.
2. To $\lim_{x\to0}h=0$.
3. $h(0)=\lfloor1\rfloor=1\ne0$. Continuous nahi (removable — "hole" type).

Answer **(B)**.

**Galti kahan hoti hai:** $\lim\lfloor\cos x\rfloor=\lfloor\lim\cos x\rfloor=\lfloor1\rfloor=1$ — floor $1$ par continuous nahi, isliye limit andar nahi le ja sakte → (A). Ya floor ka jump dekh kar "left ≠ right" → (C); lekin $\cos x$ dono sides se neeche se hi aata hai.

## Confusions clear karo

**Q:** Agar $f(a)$ defined nahi hai, kya limit exist kar sakta hai?
**A:** Haan. $\frac{x^2-4}{x-2}$ at $2$: value nahi, limit $4$. Limit sirf *paas* ka behaviour dekhta hai.

**Q:** Limit exist karna aur continuous hona — farak?
**A:** Limit exist: left = right. Continuous: left = right = $f(a)$. Hole wale case me limit hai, continuity nahi.

**Q:** L'Hôpital kab nahi lagana?
**A:** Jab form $\frac00$ ya $\frac\infty\infty$ nahi hai (jaise $\frac{1}{2}$, $\frac{5}{0}$). Pehle hamesha $x=a$ daal ke form check karo. Aur $\frac{f}{g}$ ka derivative (quotient rule) nahi — $f'$ aur $g'$ alag.

**Q:** $\frac{\sin x}{x}\to1$ me $x$ degrees me ho to?
**A:** Ye result sirf radians me hai. GATE me by default radians.

**Q:** $\lim_{x\to0}\frac{1}{x}$ ka answer $\infty$ hai?
**A:** Nahi — right se $+\infty$, left se $-\infty$, to two-sided limit exist nahi karta. $\frac1{x^2}\to+\infty$ (dono side same) ko "$\infty$ ki taraf jaata hai" bolte hain.

**Q:** $(1+\frac1x)^x$ ka answer $e$ kyun, $1$ kyun nahi?
**A:** Base $1$ ke *paas* hai, exactly $1$ nahi; aur exponent bada hota ja raha hai. $e^{\lim(f-1)g}=e^{\frac1x\cdot x}=e^1$.

**Q:** $f(g(x))$ me pehle kaun lagta hai?
**A:** Andar wala: $g$ pehle, phir $f$. $(f\circ g)(x)=f(g(x))$.

## Khud try karo

**1.** $\displaystyle\lim_{x\to0}\frac{\sqrt{x+9}-3}{x}$

<details><summary>Answer dekho</summary>

Conjugate: $\frac{(x+9)-9}{x(\sqrt{x+9}+3)}=\frac{1}{\sqrt{x+9}+3}\to\frac16\approx0.167$.

</details>

**2.** $\displaystyle\lim_{x\to0}\frac{3^x-1}{x}$ (3 decimal)

<details><summary>Answer dekho</summary>

Standard: $\ln3\approx1.099$.

</details>

**3.** $\lim_{x\to-2^-}\lfloor x\rfloor$ aur $\lim_{x\to-2^+}\lfloor x\rfloor$?

<details><summary>Answer dekho</summary>

Left: $x$ jaise $-2.1$ → $\lfloor x\rfloor=-3$. Right: $-1.9$ → $-2$. Integer $n=-2$ par left $n-1=-3$, right $n=-2$.

</details>

**4.** $f(x)=\begin{cases}kx^2+1,&x\le1\\3x-k,&x>1\end{cases}$ continuous ho, to $k$?

<details><summary>Answer dekho</summary>

Left (aur $f(1)$): $k+1$. Right: $3-k$. $k+1=3-k\Rightarrow k=1$.

</details>

**5.** $\displaystyle\lim_{x\to0}(1+2x)^{3/x}$ (2 decimal)

<details><summary>Answer dekho</summary>

$1^\infty$: $(f-1)g=2x\cdot\frac3x=6$. Answer $e^6\approx403.43$.

</details>

## Ek page me
- Limit exists $\iff$ left limit = right limit; $f(a)$ ka koi role nahi.
- Continuous at $a$ $\iff$ left = right = $f(a)$ — teeno ek line me likho; har break point par equation.
- $\frac00$ indeterminate hai: factor/cancel, rationalize, L'Hôpital ya Taylor.
- L'Hôpital: sirf $\frac00$/$\frac\infty\infty$; $f'$ aur $g'$ alag-alag; har step ke baad form dobara check.
- Standard: $\frac{\sin ax}{bx}\to\frac ab$, $\frac{e^{ax}-1}x\to a$, $\frac{a^x-1}x\to\ln a$, $\frac{\ln(1+ax)}x\to a$, $\frac{1-\cos ax}{x^2}\to\frac{a^2}2$, $\frac{\ln x}x\to0$ ($x\to\infty$).
- Taylor: $e^u=1+u+\frac{u^2}2$, $\sin u=u-\frac{u^3}6$, $\cos u=1-\frac{u^2}2$, $\ln(1+u)=u-\frac{u^2}2$.
- $1^\infty$: $e^{\lim(f-1)g}$; $(1+\frac ax)^{bx}\to e^{ab}$.
- $\sqrt{u^2}=|u|$; $\sqrt{1-\cos2x}=\sqrt2|\sin x|$ — left/right ka sign alag.
- Floor at integer $n$: left $n-1$, right $n$.
- $(f\circ g)(x)=f(g(x))$, andar wala pehle.
- $\lim f(g(x))=f(\lim g)$ sirf jab $f$ wahan continuous ho; warna dekho $g$ kis side se aata hai.

Revision ke liye **Short note** tab dekho.
