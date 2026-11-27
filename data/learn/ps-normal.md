# Normal, standard normal, t and chi-squared

> **Time:** ~35 min · **Pehle aana chahiye:** PDF/CDF ka idea, $E[X]$, $\mathrm{Var}(X)=E[X^2]-(E[X])^2$ · **Day:** 8

## Ye topic kyun?

Normal (bell curve) statistics ka sabse important distribution hai: heights, measurement errors, sample means — sab iske aas-paas aate hain. Chi-square aur $t$ isi se bante hain aur aage confidence intervals aur hypothesis tests me seedhe use hote hain. GATE DA me yahan se 1–2 mark ke NAT/MCQ aate hain: standardise karke $\Phi$ table se probability, $aZ+b$ ka mean/variance, aur $Z^2$ / chi-square ka mean-variance.

## Picture se samjho

Ek class ke 1000 students ki height ka histogram banao. Zyada log average ke paas, bahut lambe ya bahut chhote kam. Ye shape ek ghanti (bell) jaisi hai — symmetric, beech me peak. Yahi normal distribution hai.

<figure class="fig">
<svg viewBox="0 0 320 215" xmlns="http://www.w3.org/2000/svg">
<polygon points="120,170 120,91 130,72 140,55 150,44 160,40 170,44 180,55 190,72 200,91 200,170" style="fill:var(--mark);opacity:0.35"/>
<line x1="15" y1="170" x2="305" y2="170" stroke="currentColor"/>
<polyline points="20,170 30,169 40,169 50,167 60,164 70,160 80,152 90,142 100,128 110,110 120,91 130,72 140,55 150,44 160,40 170,44 180,55 190,72 200,91 210,110 220,128 230,142 240,152 250,160 260,164 270,167 280,169 290,169 300,170" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="160" y1="40" x2="160" y2="170" stroke="currentColor" stroke-dasharray="3 3"/>
<text x="80" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ−2σ</text>
<text x="120" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ−σ</text>
<text x="160" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ</text>
<text x="200" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ+σ</text>
<text x="240" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ+2σ</text>
<text x="160" y="140" text-anchor="middle" font-size="12" fill="currentColor">≈ 68%</text>
<text x="160" y="205" text-anchor="middle" font-size="11" fill="currentColor">±1σ: 68%   ±2σ: 95%   ±3σ: 99.7%</text>
<text x="230" y="60" font-size="11" style="fill:var(--info)">N(μ, σ²)</text>
</svg>
<figcaption>Normal curve: centre μ pe, spread σ (SD). Mean ± 1 SD ke beech lagbhag 68% area.</figcaption>
</figure>

Dhyan do: curve ka centre $\mu$ hai aur chaudai $\sigma$ (standard deviation) se tay hoti hai. Har normal curve ek hi shape ka hai — bas shift aur stretch. Isliye hum har normal ko ek "standard" curve pe le aate hain.

<figure class="fig">
<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">
<line x1="30" y1="40" x2="290" y2="40" stroke="currentColor"/>
<line x1="30" y1="100" x2="290" y2="100" stroke="currentColor"/>
<text x="10" y="44" font-size="12" style="fill:var(--info)">X</text>
<text x="10" y="104" font-size="12" style="fill:var(--good)">Z</text>
<line x1="60" y1="35" x2="60" y2="45" stroke="currentColor"/>
<line x1="110" y1="35" x2="110" y2="45" stroke="currentColor"/>
<line x1="160" y1="35" x2="160" y2="45" stroke="currentColor"/>
<line x1="210" y1="35" x2="210" y2="45" stroke="currentColor"/>
<line x1="260" y1="35" x2="260" y2="45" stroke="currentColor"/>
<text x="60" y="30" text-anchor="middle" font-size="11" fill="currentColor">42</text>
<text x="110" y="30" text-anchor="middle" font-size="11" fill="currentColor">46</text>
<text x="160" y="30" text-anchor="middle" font-size="11" fill="currentColor">50</text>
<text x="210" y="30" text-anchor="middle" font-size="11" fill="currentColor">54</text>
<text x="260" y="30" text-anchor="middle" font-size="11" fill="currentColor">58</text>
<line x1="60" y1="95" x2="60" y2="105" stroke="currentColor"/>
<line x1="110" y1="95" x2="110" y2="105" stroke="currentColor"/>
<line x1="160" y1="95" x2="160" y2="105" stroke="currentColor"/>
<line x1="210" y1="95" x2="210" y2="105" stroke="currentColor"/>
<line x1="260" y1="95" x2="260" y2="105" stroke="currentColor"/>
<text x="60" y="120" text-anchor="middle" font-size="11" fill="currentColor">−2</text>
<text x="110" y="120" text-anchor="middle" font-size="11" fill="currentColor">−1</text>
<text x="160" y="120" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="210" y="120" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<text x="260" y="120" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<line x1="210" y1="48" x2="210" y2="90" style="stroke:var(--mark)" stroke-width="1.5"/>
<polygon points="206,84 214,84 210,92" style="fill:var(--mark)"/>
<text x="218" y="72" font-size="10" fill="currentColor">(54 − 50)/4 = 1</text>
<text x="160" y="136" text-anchor="middle" font-size="10" fill="currentColor">X ~ N(50, 16): σ = 4, so subtract 50, divide by 4</text>
</svg>
<figcaption>Standardising: X ki scale ko Z ki scale pe map karna. Har 4 units (ek σ) = Z me 1 unit.</figcaption>
</figure>

Standardising ka matlab hai sirf ruler badalna: "50 se kitne SD door?" Upar wali line ka 54 neeche wali line ke 1 pe aata hai. Probability same rehti hai, kyunki hum sirf scale badal rahe hain.

<figure class="fig">
<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<polygon points="20,170 30,169 40,169 50,167 60,164 70,160 80,152 90,142 100,128 100,170" style="fill:var(--bad);opacity:0.45"/>
<polygon points="220,170 220,128 230,142 240,152 250,160 260,164 270,167 280,169 290,169 300,170" style="fill:var(--bad);opacity:0.45"/>
<line x1="15" y1="170" x2="305" y2="170" stroke="currentColor"/>
<polyline points="20,170 30,169 40,169 50,167 60,164 70,160 80,152 90,142 100,128 110,110 120,91 130,72 140,55 150,44 160,40 170,44 180,55 190,72 200,91 210,110 220,128 230,142 240,152 250,160 260,164 270,167 280,169 290,169 300,170" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<text x="100" y="186" text-anchor="middle" font-size="11" fill="currentColor">−z</text>
<text x="160" y="186" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="220" y="186" text-anchor="middle" font-size="11" fill="currentColor">z</text>
<text x="60" y="130" text-anchor="middle" font-size="11" fill="currentColor">Φ(−z)</text>
<text x="262" y="130" text-anchor="middle" font-size="11" fill="currentColor">1 − Φ(z)</text>
<text x="160" y="22" text-anchor="middle" font-size="11" fill="currentColor">mirror image: the two red tails are equal</text>
</svg>
<figcaption>Symmetry: Φ(−z) = 1 − Φ(z). Left tail ka area right tail ke barabar.</figcaption>
</figure>

Table me aksar sirf positive $z$ ke liye $\Phi(z)=P(Z\le z)$ diya hota hai. Negative $z$ chahiye to mirror use karo: left tail = right tail = $1-\Phi(z)$.

## Concept step-by-step

### 1. Normal distribution $N(\mu,\sigma^2)$

Normal ki density:
$$f(x)=\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}.$$
Isme do parameters: $\mu$ = mean (centre), $\sigma^2$ = **variance**. Curve $\mu$ ke around symmetric hai, isliye mean = median = mode = $\mu$. Thumb rule: $\mu\pm\sigma$ me ~68%, $\mu\pm2\sigma$ me ~95%, $\mu\pm3\sigma$ me ~99.7%.

**Example:** $X\sim N(50,16)$ ka matlab mean 50, variance 16, SD $\sigma=\sqrt{16}=4$. Median bhi 50.

<figure class="fig">
<svg viewBox="0 0 400 158" xmlns="http://www.w3.org/2000/svg">
<path d="M148,118L148,66.4L154.5,60L161,53.8L167.5,48.1L174,43L180.5,38.8L187,35.6L193.5,33.7L200,33L206.5,33.7L213,35.6L219.5,38.8L226,43L232.5,48.1L239,53.8L245.5,60L252,66.4L252,118Z" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)"/>
<line x1="30" y1="118" x2="370" y2="118" stroke="currentColor"/>
<polyline points="31,117.6 37.5,117.4 44,117.1 50.5,116.6 57,116.1 63.5,115.3 70,114.3 76.5,112.9 83,111.2 89.5,109.1 96,106.5 102.5,103.3 109,99.6 115.5,95.3 122,90.4 128.5,85 135,79.1 141.5,72.9 148,66.4 154.5,60 161,53.8 167.5,48.1 174,43 180.5,38.8 187,35.6 193.5,33.7 200,33 206.5,33.7 213,35.6 219.5,38.8 226,43 232.5,48.1 239,53.8 245.5,60 252,66.4 258.5,72.9 265,79.1 271.5,85 278,90.4 284.5,95.3 291,99.6 297.5,103.3 304,106.5 310.5,109.1 317,111.2 323.5,112.9 330,114.3 336.5,115.3 343,116.1 349.5,116.6 356,117.1 362.5,117.4 369,117.6" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<line x1="200" y1="118" x2="200" y2="33" stroke="currentColor" stroke-dasharray="3 3"/>
<line x1="200" y1="84" x2="252" y2="84" stroke="currentColor" stroke-width="1.5"/>
<path d="M252,84L246,87L246,81ZM200,84L206,81L206,87Z" style="fill:currentColor;stroke:currentColor"/>
<text x="226" y="78" text-anchor="middle" font-size="12" fill="currentColor">σ = 4</text>
<text x="174" y="104" text-anchor="middle" font-size="12" fill="currentColor">≈ 68%</text>
<text x="30" y="24" font-size="12" style="fill:var(--info)">N(50, 16)</text>
<text x="392" y="24" text-anchor="end" font-size="12" fill="currentColor">16 = variance</text>
<text x="392" y="42" text-anchor="end" font-size="12" style="fill:var(--mark)">σ = √16 = 4</text>
<text x="96" y="133" text-anchor="middle" font-size="11" fill="currentColor">42</text>
<text x="148" y="133" text-anchor="middle" font-size="11" fill="currentColor">46</text>
<text x="200" y="133" text-anchor="middle" font-size="11" fill="currentColor">50</text>
<text x="252" y="133" text-anchor="middle" font-size="11" fill="currentColor">54</text>
<text x="304" y="133" text-anchor="middle" font-size="11" fill="currentColor">58</text>
<text x="200" y="151" text-anchor="middle" font-size="12" fill="currentColor">mean = median = mode = 50</text>
</svg>
<figcaption>N(50, 16) me 16 variance hai; chaudai SD σ = √16 = 4 se naapte hain. 46 se 54 (μ ± σ) ke beech lagbhag 68% area hai.</figcaption>
</figure>

**Dhyan do:** $N(50,16)$ me 16 variance hai, SD nahi. GATE question aksar "(variance 16)" likhta hai — hamesha $\sigma=\sqrt{\text{second parameter}}$ lo.

### 2. Standard normal $Z$ aur $\Phi$

$Z\sim N(0,1)$: mean 0, variance 1. Iski CDF ko $\Phi(z)=P(Z\le z)$ likhte hain. Iska closed form nahi hai, isliye table use hoti hai. Yaad rakhne layak values:

| $z$ | 0 | 0.5 | 1 | 1.645 | 1.96 | 2 | 3 |
|---|---|---|---|---|---|---|---|
| $\Phi(z)$ | 0.5 | 0.6915 | 0.8413 | 0.95 | 0.975 | 0.9772 | 0.9987 |

Symmetry se: $\Phi(-z)=1-\Phi(z)$ aur $P(Z>z)=1-\Phi(z)$.

**Example:** $\Phi(-1)=1-0.8413=0.1587$. $P(-1<Z<1)=0.8413-0.1587=0.6826$ (yahi "68%" hai).

**Har probability ko $\Phi$ me kaise badlo (4 patterns):**
1. $P(Z\le z)=\Phi(z)$ — seedha table.
2. $P(Z>z)=1-\Phi(z)$ — right tail.
3. $P(Z\le-z)=1-\Phi(z)$ — negative $z$, mirror.
4. $P(z_1<Z<z_2)=\Phi(z_2)-\Phi(z_1)$ — interval; agar $z_1$ negative hai to $\Phi(z_1)=1-\Phi(|z_1|)$.

Exam me hamesha ek chhoti bell curve banao aur jo area chahiye use shade karo. Phir upar ke 4 me se pattern match karo. Isse "wrong tail" wali galti almost khatam ho jaati hai.

<figure class="fig">
<svg viewBox="0 0 480 134" xmlns="http://www.w3.org/2000/svg">
<path d="M12,66L12,65.4L17.3,64.6L22.7,62.7L28,59.3L33.3,53.6L38.7,45.5L44,35.8L49.3,26.1L54.7,18.8L60,16.1L65.3,18.8L70.7,26.1L76,35.8L76,66Z" style="fill:var(--mark);fill-opacity:0.4;stroke:var(--mark)"/>
<line x1="8" y1="66" x2="112" y2="66" stroke="currentColor"/>
<polyline points="12,65.4 16,64.9 20,63.8 24,62 28,59.3 32,55.2 36,49.8 40,43.2 44,35.8 48,28.4 52,22 56,17.7 60,16.1 64,17.7 68,22 72,28.4 76,35.8 80,43.2 84,49.8 88,55.2 92,59.3 96,62 100,63.8 104,64.9 108,65.4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="76" y="78" text-anchor="middle" font-size="10" fill="currentColor">1</text>
<text x="60" y="94" text-anchor="middle" font-size="12" fill="currentColor">P(Z ≤ 1)</text>
<text x="60" y="110" text-anchor="middle" font-size="11" style="fill:var(--info)">Φ(1)</text>
<text x="60" y="126" text-anchor="middle" font-size="12" style="fill:var(--mark)">= 0.8413</text>
<path d="M196,66L196,35.8L198.7,40.8L201.3,45.5L204,49.8L206.7,53.6L209.3,56.7L212,59.3L214.7,61.2L217.3,62.7L220,63.8L222.7,64.6L225.3,65.1L228,65.4L228,66Z" style="fill:var(--mark);fill-opacity:0.4;stroke:var(--mark)"/>
<line x1="128" y1="66" x2="232" y2="66" stroke="currentColor"/>
<polyline points="132,65.4 136,64.9 140,63.8 144,62 148,59.3 152,55.2 156,49.8 160,43.2 164,35.8 168,28.4 172,22 176,17.7 180,16.1 184,17.7 188,22 192,28.4 196,35.8 200,43.2 204,49.8 208,55.2 212,59.3 216,62 220,63.8 224,64.9 228,65.4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="196" y="78" text-anchor="middle" font-size="10" fill="currentColor">1</text>
<text x="180" y="94" text-anchor="middle" font-size="12" fill="currentColor">P(Z &gt; 1)</text>
<text x="180" y="110" text-anchor="middle" font-size="11" style="fill:var(--info)">1 − Φ(1)</text>
<text x="180" y="126" text-anchor="middle" font-size="12" style="fill:var(--mark)">= 0.1587</text>
<path d="M252,66L252,65.4L254.7,65.1L257.3,64.6L260,63.8L262.7,62.7L265.3,61.2L268,59.3L270.7,56.7L273.3,53.6L276,49.8L278.7,45.5L281.3,40.8L284,35.8L284,66Z" style="fill:var(--mark);fill-opacity:0.4;stroke:var(--mark)"/>
<line x1="248" y1="66" x2="352" y2="66" stroke="currentColor"/>
<polyline points="252,65.4 256,64.9 260,63.8 264,62 268,59.3 272,55.2 276,49.8 280,43.2 284,35.8 288,28.4 292,22 296,17.7 300,16.1 304,17.7 308,22 312,28.4 316,35.8 320,43.2 324,49.8 328,55.2 332,59.3 336,62 340,63.8 344,64.9 348,65.4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="284" y="78" text-anchor="middle" font-size="10" fill="currentColor">−1</text>
<text x="300" y="94" text-anchor="middle" font-size="12" fill="currentColor">P(Z ≤ −1)</text>
<text x="300" y="110" text-anchor="middle" font-size="11" style="fill:var(--info)">1 − Φ(1)</text>
<text x="300" y="126" text-anchor="middle" font-size="12" style="fill:var(--mark)">= 0.1587</text>
<path d="M404,66L404,35.8L406.7,30.8L409.3,26.1L412,22L414.7,18.8L417.3,16.8L420,16.1L422.7,16.8L425.3,18.8L428,22L430.7,26.1L433.3,30.8L436,35.8L436,66Z" style="fill:var(--mark);fill-opacity:0.4;stroke:var(--mark)"/>
<line x1="368" y1="66" x2="472" y2="66" stroke="currentColor"/>
<polyline points="372,65.4 376,64.9 380,63.8 384,62 388,59.3 392,55.2 396,49.8 400,43.2 404,35.8 408,28.4 412,22 416,17.7 420,16.1 424,17.7 428,22 432,28.4 436,35.8 440,43.2 444,49.8 448,55.2 452,59.3 456,62 460,63.8 464,64.9 468,65.4" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<text x="404" y="78" text-anchor="middle" font-size="10" fill="currentColor">−1</text>
<text x="436" y="78" text-anchor="middle" font-size="10" fill="currentColor">1</text>
<text x="420" y="94" text-anchor="middle" font-size="12" fill="currentColor">P(−1 &lt; Z &lt; 1)</text>
<text x="420" y="110" text-anchor="middle" font-size="11" style="fill:var(--info)">Φ(1) − Φ(−1)</text>
<text x="420" y="126" text-anchor="middle" font-size="12" style="fill:var(--mark)">= 0.6826</text>
</svg>
<figcaption>Chaaron patterns ek hi table value Φ(1) = 0.8413 se nikalte hain: left area seedha, right tail aur mirror wali left tail 1 − Φ, beech ka hissa do Φ ka farak.</figcaption>
</figure>

**Dhyan do:** $z_{0.025}=1.96$ ka matlab: right tail me 0.025 area, yaani $\Phi(1.96)=0.975$. Isi tarah $z_{0.05}=1.645$.

### 3. Standardising: $Z=\frac{X-\mu}{\sigma}$

Agar $X\sim N(\mu,\sigma^2)$, to $Z=\frac{X-\mu}{\sigma}\sim N(0,1)$. Kyun? $X-\mu$ ka mean 0 ho jaata hai; $\sigma$ se divide karne par variance $\sigma^2/\sigma^2=1$ ho jaata hai; aur normal ko shift/stretch karne se wo normal hi rehta hai. Isliye
$$P(a<X<b)=\Phi\!\left(\frac{b-\mu}{\sigma}\right)-\Phi\!\left(\frac{a-\mu}{\sigma}\right).$$

**Example:** $X\sim N(50,16)$, $\sigma=4$.
1. $P(X<54)=\Phi\!\left(\frac{54-50}{4}\right)=\Phi(1)=0.8413$.
2. $P(X>58)=1-\Phi(2)=1-0.9772=0.0228$.
3. $P(46<X<58)=\Phi(2)-\Phi(-1)=0.9772-0.1587=0.8185$.

<figure class="fig">
<svg viewBox="0 0 400 172" xmlns="http://www.w3.org/2000/svg">
<path d="M148,100L148,56.3L154.5,50.9L161,45.7L167.5,40.8L174,36.5L180.5,32.9L187,30.2L193.5,28.6L200,28L206.5,28.6L213,30.2L219.5,32.9L226,36.5L232.5,40.8L239,45.7L245.5,50.9L252,56.3L258.5,61.8L265,67L271.5,72L278,76.6L284.5,80.8L291,84.4L297.5,87.6L304,90.3L304,100Z" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)"/>
<line x1="30" y1="100" x2="370" y2="100" stroke="currentColor"/>
<polyline points="31,99.6 37.5,99.5 44,99.2 50.5,98.8 57,98.4 63.5,97.7 70,96.8 76.5,95.7 83,94.3 89.5,92.5 96,90.3 102.5,87.6 109,84.4 115.5,80.8 122,76.6 128.5,72 135,67 141.5,61.8 148,56.3 154.5,50.9 161,45.7 167.5,40.8 174,36.5 180.5,32.9 187,30.2 193.5,28.6 200,28 206.5,28.6 213,30.2 219.5,32.9 226,36.5 232.5,40.8 239,45.7 245.5,50.9 252,56.3 258.5,61.8 265,67 271.5,72 278,76.6 284.5,80.8 291,84.4 297.5,87.6 304,90.3 310.5,92.5 317,94.3 323.5,95.7 330,96.8 336.5,97.7 343,98.4 349.5,98.8 356,99.2 362.5,99.5 369,99.6" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<line x1="30" y1="126" x2="370" y2="126" stroke="currentColor"/>
<path d="M148,119V130M304,119V130" style="fill:none;stroke:var(--mark)" stroke-width="1.5"/>
<text x="212" y="80" text-anchor="middle" font-size="12" fill="currentColor">0.8185</text>
<text x="10" y="20" font-size="12" style="fill:var(--info)">X ~ N(50, 16), σ = 4</text>
<text x="392" y="20" text-anchor="end" font-size="12" style="fill:var(--good)">z = (x − 50)/4</text>
<text x="14" y="115" font-size="12" style="fill:var(--info)">X</text>
<text x="14" y="142" font-size="12" style="fill:var(--good)">Z</text>
<text x="96" y="115" text-anchor="middle" font-size="11" fill="currentColor">42</text>
<text x="96" y="142" text-anchor="middle" font-size="11" fill="currentColor">−2</text>
<text x="148" y="115" text-anchor="middle" font-size="11" style="fill:var(--mark)">46</text>
<text x="148" y="142" text-anchor="middle" font-size="11" style="fill:var(--mark)">−1</text>
<text x="200" y="115" text-anchor="middle" font-size="11" fill="currentColor">50</text>
<text x="200" y="142" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="252" y="115" text-anchor="middle" font-size="11" fill="currentColor">54</text>
<text x="252" y="142" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<text x="304" y="115" text-anchor="middle" font-size="11" style="fill:var(--mark)">58</text>
<text x="304" y="142" text-anchor="middle" font-size="11" style="fill:var(--mark)">2</text>
<text x="200" y="165" text-anchor="middle" font-size="12" fill="currentColor">P(46 &lt; X &lt; 58) = Φ(2) − Φ(−1) = 0.8185</text>
</svg>
<figcaption>Upar X ki scale, neeche wahi points Z ki scale par: 46 → −1, 58 → 2. Shaded area dono scale par same hai: 0.8185.</figcaption>
</figure>

**Ulta sawaal (parameters nikaalo):** Agar $P(X<40)=0.5$ to $\mu=40$ (median = mean). Agar saath me $P(X<43)=0.8413$, to $\frac{43-40}{\sigma}=1\Rightarrow\sigma=3$, variance 9.

**Dhyan do:** $X>c$ ke liye $1-\Phi(z)$ lo, $\Phi(z)$ nahi. Aur lower limit ka $z$ negative ho to $\Phi(-1)=0.1587$ lagao, $\Phi(1)$ nahi.

### 4. Linear transform $aX+b$

Kisi bhi random variable ke liye: $E[aX+b]=a\mu+b$ aur $\mathrm{Var}(aX+b)=a^2\sigma^2$ ($b$ sirf shift karta hai, spread nahi badalta; $a$ spread ko $|a|$ guna karta hai, variance ko $a^2$ guna). Normal ke liye bonus: result bhi normal hai. Isliye
$$aZ+b\sim N(b,\,a^2).$$

Square ka expectation chahiye to: $E[W^2]=\mathrm{Var}(W)+(E[W])^2$ (ye bas variance formula ko ulta likhna hai).

**Example:** $W=3Z-1$. $E[W]=-1$, $\mathrm{Var}(W)=9$. $E[W^2]=9+(-1)^2=10$.

<figure class="fig">
<svg viewBox="0 0 420 160" xmlns="http://www.w3.org/2000/svg">
<line x1="16" y1="122" x2="404" y2="122" stroke="currentColor"/>
<polyline points="25,121.6 31.3,121.5 37.7,121.3 44,121.1 50.3,120.8 56.7,120.4 63,119.9 69.3,119.3 75.7,118.6 82,117.7 88.3,116.6 94.7,115.4 101,114 107.3,112.5 113.7,110.7 120,108.8 126.3,106.8 132.7,104.7 139,102.6 145.3,100.4 151.7,98.4 158,96.4 164.3,94.6 170.7,93 177,91.7 183.3,90.8 189.7,90.2 196,90 202.3,90.2 208.7,90.8 215,91.7 221.3,93 227.7,94.6 234,96.4 240.3,98.4 246.7,100.4 253,102.6 259.3,104.7 265.7,106.8 272,108.8 278.3,110.7 284.7,112.5 291,114 297.3,115.4 303.7,116.6 310,117.7 316.3,118.6 322.7,119.3 329,119.9 335.3,120.4 341.7,120.8 348,121.1 354.3,121.3 360.7,121.5 367,121.6" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<polyline points="148.5,121.8 151.7,121.6 154.8,121.4 158,120.9 161.2,120.3 164.3,119.3 167.5,117.8 170.7,115.7 173.8,112.8 177,109 180.2,104.1 183.3,98.1 186.5,90.8 189.7,82.5 192.8,73.4 196,63.8 199.2,54.2 202.3,45.1 205.5,37.3 208.7,31.2 211.8,27.3 215,26 218.2,27.3 221.3,31.2 224.5,37.3 227.7,45.1 230.8,54.2 234,63.8 237.2,73.4 240.3,82.5 243.5,90.8 246.7,98.1 249.8,104.1 253,109 256.2,112.8 259.3,115.7 262.5,117.8 265.7,119.3 268.8,120.3 272,120.9 275.2,121.4 278.3,121.6 281.5,121.8" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<line x1="215" y1="122" x2="215" y2="26" style="stroke:var(--info)" stroke-dasharray="3 3"/>
<line x1="196" y1="122" x2="196" y2="90" style="stroke:var(--mark)" stroke-dasharray="3 3"/>
<text x="250" y="30" font-size="12" style="fill:var(--info)">Z: mean 0, SD 1</text>
<text x="250" y="58" font-size="12" style="fill:var(--mark)">W = 3Z − 1</text>
<text x="250" y="74" font-size="12" style="fill:var(--mark)">mean −1, SD 3, Var 9</text>
<text x="10" y="30" font-size="11" fill="currentColor">3 guna chauda,</text>
<text x="10" y="46" font-size="11" fill="currentColor">1 left khiska</text>
<text x="82" y="137" text-anchor="middle" font-size="11" style="fill:var(--mark)">−7</text>
<text x="139" y="137" text-anchor="middle" font-size="11" style="fill:var(--mark)">−4</text>
<text x="196" y="137" text-anchor="middle" font-size="11" style="fill:var(--mark)">−1</text>
<text x="253" y="137" text-anchor="middle" font-size="11" style="fill:var(--mark)">2</text>
<text x="310" y="137" text-anchor="middle" font-size="11" style="fill:var(--mark)">5</text>
<text x="215" y="137" text-anchor="middle" font-size="11" style="fill:var(--info)">0</text>
<text x="210" y="153" text-anchor="middle" font-size="12" fill="currentColor">E[W²] = Var + mean² = 9 + 1 = 10</text>
</svg>
<figcaption>W = 3Z − 1 ka bell: centre −1 par khiska (b ka kaam), aur 3 guna chauda (a ka kaam), isliye variance 3² = 9.</figcaption>
</figure>

**Dhyan do:** $\mathrm{Var}(3Z-1)$ = 9, 3 nahi. $a$ hamesha square hota hai, aur minus sign gayab ho jaata hai: $\mathrm{Var}(-2Z)=4$.

### 5. $Z$ ke moments: $E[Z^2]=1$, $E[Z^4]=3$, $\mathrm{Var}(Z^2)=2$

- $E[Z]=0$ (symmetry).
- $E[Z^2]=\mathrm{Var}(Z)+0^2=1$.
- $E[Z^4]=3$. Kyun: density $\varphi(z)$ ka derivative $-z\varphi(z)$ hai. By parts: $\int z^3\cdot z\varphi\,dz=\left[-z^3\varphi\right]+\int3z^2\varphi\,dz=0+3\cdot1=3$.
- Isliye $\mathrm{Var}(Z^2)=E[Z^4]-(E[Z^2])^2=3-1=2$.

<figure class="fig">
<svg viewBox="0 0 400 162" xmlns="http://www.w3.org/2000/svg">
<path d="M20,122L20,121.3L26,120.8L32,120L38,118.9L44,117.1L50,114.6L56,111.1L62,106.3L68,100.2L74,92.7L80,83.8L86,73.7L92,63L98,52.4L104,42.9L110,35.4L116,30.9L122,30.2L128,33.7L134,41.3L140,52.2L146,65.3L152,79.1L158,92.2L164,103.4L170,111.9L176,117.4L182,120.4L188,121.7L194,122L200,122L206,122L212,121.7L218,120.4L224,117.4L230,111.9L236,103.4L242,92.2L248,79.1L254,65.3L260,52.2L266,41.3L272,33.7L278,30.2L284,30.9L290,35.4L296,42.9L302,52.4L308,63L314,73.7L320,83.8L326,92.7L332,100.2L338,106.3L344,111.1L350,114.6L356,117.1L362,118.9L368,120L374,120.8L380,121.3L380,122Z" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)"/>
<path d="M20,122L20,122L26,121.9L32,121.9L38,121.8L44,121.7L50,121.5L56,121.2L62,120.7L68,120L74,119L80,117.8L86,116.1L92,113.9L98,111.3L104,108.3L110,104.9L116,101.3L122,97.9L128,94.8L134,92.3L140,91L146,90.9L152,92.2L158,95L164,99L170,104L176,109.2L182,114.2L188,118.3L194,121.1L200,122L206,121.1L212,118.3L218,114.2L224,109.2L230,104L236,99L242,95L248,92.2L254,90.9L260,91L266,92.3L272,94.8L278,97.9L284,101.3L290,104.9L296,108.3L302,111.3L308,113.9L314,116.1L320,117.8L326,119L332,120L338,120.7L344,121.2L350,121.5L356,121.7L362,121.8L368,121.9L374,121.9L380,122L380,122Z" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)"/>
<line x1="14" y1="122" x2="386" y2="122" stroke="currentColor"/>
<text x="200" y="30" text-anchor="middle" font-size="12" style="fill:var(--mark)">z⁴φ: area 3</text>
<text x="200" y="76" text-anchor="middle" font-size="12" style="fill:var(--info)">z²φ: area 1</text>
<text x="40" y="137" text-anchor="middle" font-size="11" fill="currentColor">−4</text>
<text x="120" y="137" text-anchor="middle" font-size="11" fill="currentColor">−2</text>
<text x="200" y="137" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="280" y="137" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<text x="360" y="137" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="200" y="155" text-anchor="middle" font-size="12" fill="currentColor">E[Z²] = 1, E[Z⁴] = 3 → Var(Z²) = 3 − 1² = 2</text>
</svg>
<figcaption>E[Z²] aur E[Z⁴] bhi area hi hain. z⁴ door ki values ko bahut zyada weight deta hai, isliye uska area 3 hai jabki z² wala sirf 1.</figcaption>
</figure>

**Example:** $\mathrm{Var}(5Z^2)=25\times2=50$.

**Dhyan do:** $E[Z^2]=1$ hai, par $\mathrm{Var}(Z^2)=2$. Dono ko mix mat karo.

### 6. Chi-square $\chi^2_k$

Agar $Z_1,\ldots,Z_k$ independent $N(0,1)$ hain, to
$$Z_1^2+Z_2^2+\cdots+Z_k^2\sim\chi^2_k\quad(k=\text{degrees of freedom, df}).$$
Mean: har $Z_i^2$ ka mean 1, to total $k$. Variance: independent hain to variances add hote hain, har ek ka 2, to total $2k$. Do independent chi-square add karo to df add: $\chi^2_a+\chi^2_b=\chi^2_{a+b}$. Ye hamesha $\ge0$ hota hai aur right-skewed.

**Example:** $\chi^2_5$: mean 5, var 10. Agar $V\sim\chi^2_4$ aur $Z$ independent, to $Z^2+V\sim\chi^2_5$.

<figure class="fig">
<svg viewBox="0 0 400 168" xmlns="http://www.w3.org/2000/svg">
<path d="M40,128L40,128L46.8,114.1L53.6,95.7L60.4,79.5L67.2,66.8L74,58L80.8,52.7L87.6,50.3L94.4,50.2L101.2,52L108,55.2L114.8,59.2L121.6,63.8L128.4,68.7L135.2,73.8L142,78.8L148.8,83.6L155.6,88.2L162.4,92.5L169.2,96.5L176,100.1L182.8,103.4L189.6,106.4L196.4,109.1L203.2,111.5L210,113.7L216.8,115.6L223.6,117.2L230.4,118.7L237.2,120L244,121.1L250.8,122L257.6,122.9L264.4,123.6L271.2,124.2L278,124.8L284.8,125.3L291.6,125.7L298.4,126L305.2,126.3L312,126.6L318.8,126.8L325.6,127L332.4,127.1L339.2,127.3L346,127.4L352.8,127.5L359.6,127.5L366.4,127.6L373.2,127.7L380,127.7L380,128Z" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<line x1="28" y1="128" x2="392" y2="128" stroke="currentColor"/>
<polyline points="40,128 46.8,114.1 53.6,95.7 60.4,79.5 67.2,66.8 74,58 80.8,52.7 87.6,50.3 94.4,50.2 101.2,52 108,55.2 114.8,59.2 121.6,63.8 128.4,68.7 135.2,73.8 142,78.8 148.8,83.6 155.6,88.2 162.4,92.5 169.2,96.5 176,100.1 182.8,103.4 189.6,106.4 196.4,109.1 203.2,111.5 210,113.7 216.8,115.6 223.6,117.2 230.4,118.7 237.2,120 244,121.1 250.8,122 257.6,122.9 264.4,123.6 271.2,124.2 278,124.8 284.8,125.3 291.6,125.7 298.4,126 305.2,126.3 312,126.6 318.8,126.8 325.6,127 332.4,127.1 339.2,127.3 346,127.4 352.8,127.5 359.6,127.5 366.4,127.6 373.2,127.7 380,127.7" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<line x1="125" y1="128" x2="125" y2="66.3" style="stroke:var(--mark)" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="44" y="24" font-size="12" style="fill:var(--info)">χ²₅ = Z₁² + … + Z₅²</text>
<rect x="204" y="12" width="31" height="22" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<text x="219.5" y="28" text-anchor="middle" font-size="12" fill="currentColor">Z²</text>
<rect x="241" y="12" width="31" height="22" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<text x="256.5" y="28" text-anchor="middle" font-size="12" fill="currentColor">Z²</text>
<rect x="278" y="12" width="31" height="22" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<text x="293.5" y="28" text-anchor="middle" font-size="12" fill="currentColor">Z²</text>
<rect x="315" y="12" width="31" height="22" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<text x="330.5" y="28" text-anchor="middle" font-size="12" fill="currentColor">Z²</text>
<rect x="352" y="12" width="31" height="22" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<text x="367.5" y="28" text-anchor="middle" font-size="12" fill="currentColor">Z²</text>
<text x="204" y="52" font-size="11" style="fill:var(--good)">har dabba: mean 1, var 2</text>
<text x="204" y="70" font-size="12" style="fill:var(--mark)">5 dabbe: mean 5, var 10</text>
<text x="40" y="143" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="210" y="143" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<text x="295" y="143" text-anchor="middle" font-size="11" fill="currentColor">15</text>
<text x="380" y="143" text-anchor="middle" font-size="11" fill="currentColor">20</text>
<text x="125" y="143" text-anchor="middle" font-size="11" style="fill:var(--mark)">mean 5</text>
<text x="200" y="161" text-anchor="middle" font-size="12" fill="currentColor">hamesha ≥ 0, right tail lambi (right-skewed)</text>
</svg>
<figcaption>Paanch independent Z² jodo to chi-square with 5 df: har Z² mean 1 aur variance 2 laata hai, to total mean 5, variance 10.</figcaption>
</figure>

**Kya chi-square NAHI hai:**
- $(Z_1+Z_2+Z_3)^2$: yahan $Z_1+Z_2+Z_3\sim N(0,3)=\sqrt3\,Z$, to square $=3Z^2=3\chi^2_1$. Mean 3 same hai, par variance $9\times2=18$, jabki $\chi^2_3$ ka 6.
- $3Z_1^2$: wahi $3\chi^2_1$, variance 18.

**Dhyan do:** Pehle square karo, phir add karo. "Add phir square" chi-square nahi deta.

### 7. Non-standard normal ka square: $\sigma^4$ wala trap

Agar $X_i\sim N(0,\sigma^2)$, to $X_i=\sigma Z_i$, aur $X_i^2=\sigma^2Z_i^2$. Isliye
$$E[X_i^2]=\sigma^2,\qquad\mathrm{Var}(X_i^2)=(\sigma^2)^2\cdot2=2\sigma^4.$$
$k$ independent ka sum: $\sum X_i^2=\sigma^2\chi^2_k$, mean $k\sigma^2$, variance $2k\sigma^4$.

**Example:** $X_1,X_2\sim N(0,9)$ iid. $\mathrm{Var}(X_1^2)=2\times81=162$.

<figure class="fig">
<svg viewBox="0 0 420 116" xmlns="http://www.w3.org/2000/svg">
<text x="210" y="18" text-anchor="middle" font-size="12" fill="currentColor">X ~ N(0, 9): X = 3Z, X² = 9Z²</text>
<rect x="14" y="30" width="140" height="46" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<text x="84" y="49" text-anchor="middle" font-size="12" style="fill:var(--info)">Z²</text>
<text x="84" y="67" text-anchor="middle" font-size="12" fill="currentColor">mean 1, var 2</text>
<line x1="160" y1="53" x2="250" y2="53" stroke="currentColor" stroke-width="1.5"/>
<path d="M250,53L243,56.5L243,49.5Z" style="fill:currentColor;stroke:currentColor"/>
<text x="205" y="46" text-anchor="middle" font-size="12" fill="currentColor">× σ² = 9</text>
<text x="205" y="70" text-anchor="middle" font-size="12" style="fill:var(--mark)">var × 9²</text>
<rect x="256" y="30" width="150" height="46" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)"/>
<text x="331" y="49" text-anchor="middle" font-size="12" style="fill:var(--mark)">X² = 9Z²</text>
<text x="331" y="67" text-anchor="middle" font-size="12" fill="currentColor">mean 9, var 162</text>
<text x="30" y="104" font-size="12" style="fill:var(--bad)">galat: 2 × 9 = 18</text>
<text x="230" y="104" font-size="12" style="fill:var(--good)">sahi: 2 × 9² = 162</text>
</svg>
<figcaption>X² = σ²Z² me constant σ² = 9 hai. Mean 9 guna hota hai, par variance 9² = 81 guna: 2 × 81 = 162.</figcaption>
</figure>

**Dhyan do:** Constant $c=\sigma^2$ se multiply kiya to variance $c^2=\sigma^4$ se multiply hoga, $\sigma^2$ se nahi.

### 8. Student's $t$ distribution

Agar $Z\sim N(0,1)$ aur $V\sim\chi^2_k$ independent hain, to
$$t_k=\frac{Z}{\sqrt{V/k}}.$$
Shape: $Z$ jaisa symmetric bell, centre 0, par **tails moti (heavier)** — kyunki denominator bhi random hai, kabhi chhota aakar value ko bada kar deta hai. Jaise-jaise $k\to\infty$, $V/k\to1$ aur $t_k\to N(0,1)$. (Extra: $k>2$ ke liye $\mathrm{Var}(t_k)=\frac{k}{k-2}>1$.)

<figure class="fig">
<svg viewBox="0 0 400 158" xmlns="http://www.w3.org/2000/svg">
<path d="M20,118L20,117.1L26.8,116.9L33.5,116.8L40.2,116.6L47,116.4L53.8,116.1L60.5,115.8L67.2,115.4L74,114.9L80.8,114.3L87.5,113.5L94.2,112.6L101,111.5L107.8,110L114.5,108.2L121.2,106L128,103.1L128,118ZM272,118L272,103.1L278.8,106L285.5,108.2L292.2,110L299,111.5L305.8,112.6L312.5,113.5L319.2,114.3L326,114.9L332.8,115.4L339.5,115.8L346.2,116.1L353,116.4L359.8,116.6L366.5,116.8L373.2,116.9L380,117.1L380,118Z" style="fill:var(--mark);fill-opacity:0.35;stroke:var(--mark)"/>
<line x1="14" y1="118" x2="386" y2="118" stroke="currentColor"/>
<polyline points="20,118 26,118 32,118 38,118 44,118 50,118 56,118 62,117.9 68,117.9 74,117.8 80,117.7 86,117.4 92,117 98,116.4 104,115.5 110,114.1 116,112.2 122,109.6 128,106.1 134,101.6 140,96.1 146,89.4 152,81.8 158,73.4 164,64.6 170,55.8 176,47.5 182,40.3 188,34.8 194,31.2 200,30 206,31.2 212,34.8 218,40.3 224,47.5 230,55.8 236,64.6 242,73.4 248,81.8 254,89.4 260,96.1 266,101.6 272,106.1 278,109.6 284,112.2 290,114.1 296,115.5 302,116.4 308,117 314,117.4 320,117.7 326,117.8 332,117.9 338,117.9 344,118 350,118 356,118 362,118 368,118 374,118 380,118" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<polyline points="20,117.1 26,116.9 32,116.8 38,116.7 44,116.5 50,116.2 56,116 62,115.7 68,115.3 74,114.9 80,114.3 86,113.7 92,112.9 98,112 104,110.9 110,109.5 116,107.8 122,105.7 128,103.1 134,100 140,96.1 146,91.5 152,86 158,79.6 164,72.4 170,64.5 176,56.5 182,48.9 188,42.6 194,38.4 200,36.9 206,38.4 212,42.6 218,48.9 224,56.5 230,64.5 236,72.4 242,79.6 248,86 254,91.5 260,96.1 266,100 272,103.1 278,105.7 284,107.8 290,109.5 296,110.9 302,112 308,112.9 314,113.7 320,114.3 326,114.9 332,115.3 338,115.7 344,116 350,116.2 356,116.5 362,116.7 368,116.8 374,116.9 380,117.1" style="fill:none;stroke:var(--mark)" stroke-width="2"/>
<text x="228" y="34" font-size="12" style="fill:var(--info)">Z = N(0, 1)</text>
<text x="282" y="84" font-size="12" style="fill:var(--mark)">t: tails moti</text>
<text x="10" y="34" font-size="12" fill="currentColor">k badhao: t → Z</text>
<text x="56" y="133" text-anchor="middle" font-size="11" fill="currentColor">−4</text>
<text x="128" y="133" text-anchor="middle" font-size="11" fill="currentColor">−2</text>
<text x="200" y="133" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="272" y="133" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<text x="344" y="133" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="200" y="151" text-anchor="middle" font-size="12" fill="currentColor">t = Z / √(V/k), V ~ χ² with k df</text>
</svg>
<figcaption>t ka bell Z jaisa symmetric hai, par tails moti: door ki values zyada aati hain. df k badhao to t dheere-dheere Z ban jaata hai (yahan k = 3 dikhaya hai).</figcaption>
</figure>

**Example:** $Z$ aur $V\sim\chi^2_6$ independent: $\frac{Z}{\sqrt{V/6}}\sim t_6$. Numerator aur denominator dono me df same (6) hona chahiye.

**Dhyan do:** $V$ ko uske df se divide karna zaroori hai. $Z/\sqrt V$ $t$ nahi hai.

### 9. Normal sample se aane wale results

$X_1,\ldots,X_n$ iid $N(\mu,\sigma^2)$, sample mean $\bar X$, sample variance $s^2=\frac{1}{n-1}\sum(X_i-\bar X)^2$:
$$\frac{(n-1)s^2}{\sigma^2}\sim\chi^2_{n-1},\qquad\frac{\bar X-\mu}{s/\sqrt n}\sim t_{n-1}.$$
Ek df "kharch" hota hai kyunki $\bar X$ data se estimate hua hai. Pehle result se: $E[s^2]=\frac{\sigma^2}{n-1}(n-1)=\sigma^2$ aur $\mathrm{Var}(s^2)=\frac{\sigma^4}{(n-1)^2}\cdot2(n-1)=\frac{2\sigma^4}{n-1}$.

**Example:** $n=10$, $\sigma^2=4$, observed $s^2=8$. Statistic $=\frac{9\times8}{4}=18$, compare with $\chi^2_9$.

<figure class="fig">
<svg viewBox="0 0 400 162" xmlns="http://www.w3.org/2000/svg">
<path d="M247,122L247,113.3L253.9,114.8L260.8,116L267.7,117.1L274.6,117.9L281.5,118.7L288.4,119.3L295.3,119.8L302.2,120.2L309.1,120.5L316,120.8L322.9,121L329.8,121.2L336.7,121.4L343.6,121.5L350.5,121.6L357.4,121.7L364.3,121.7L371.2,121.8L378.1,121.8L385,121.9L385,122Z" style="fill:var(--bad);fill-opacity:0.35;stroke:var(--bad)"/>
<line x1="28" y1="122" x2="392" y2="122" stroke="currentColor"/>
<polyline points="40,122 45.8,121.8 51.5,120.3 57.2,116.4 63,110.2 68.8,101.9 74.5,92.3 80.2,82.3 86,72.7 91.8,64 97.5,56.7 103.2,51 109,47 114.8,44.7 120.5,44 126.2,44.7 132,46.5 137.8,49.3 143.5,52.8 149.2,56.9 155,61.4 160.8,66 166.5,70.7 172.2,75.3 178,79.8 183.8,84.1 189.5,88.1 195.2,91.9 201,95.4 206.8,98.5 212.5,101.4 218.2,104 224,106.4 229.8,108.4 235.5,110.3 241.2,111.9 247,113.3 252.8,114.5 258.5,115.6 264.2,116.6 270,117.4 275.8,118.1 281.5,118.7 287.2,119.2 293,119.6 298.8,120 304.5,120.3 310.2,120.6 316,120.8 321.8,121 327.5,121.2 333.2,121.3 339,121.4 344.8,121.5 350.5,121.6 356.2,121.7 362,121.7 367.8,121.8 373.5,121.8 379.2,121.8 385,121.9" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<line x1="143.5" y1="122" x2="143.5" y2="52.8" stroke="currentColor" stroke-dasharray="3 3"/>
<line x1="247" y1="122" x2="247" y2="66" style="stroke:var(--bad)" stroke-width="2"/>
<text x="392" y="22" text-anchor="end" font-size="12" style="fill:var(--info)">χ²₉ (df = n − 1 = 9)</text>
<text x="392" y="58" text-anchor="end" font-size="12" style="fill:var(--bad)">statistic = 9 × 8 / 4 = 18</text>
<text x="40" y="137" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="143.5" y="137" text-anchor="middle" font-size="11" fill="currentColor">mean 9</text>
<text x="247" y="137" text-anchor="middle" font-size="11" style="fill:var(--bad)">18</text>
<text x="385" y="137" text-anchor="middle" font-size="11" fill="currentColor">30</text>
<text x="200" y="155" text-anchor="middle" font-size="12" fill="currentColor">(n − 1)s²/σ² = 18 ko χ²₉ se compare karo</text>
</svg>
<figcaption>n = 10 hai to df 9 (ek df X-bar par kharch hua). Statistic 18 is curve par mean 9 se kaafi right me girta hai.</figcaption>
</figure>

**Dhyan do:** df $n-1$ hai, $n$ nahi. Aur $t$ tab aata hai jab $\sigma$ unknown ho aur $s$ use karo.

## Solved examples

**Example 1 (MCQ, easy):** $Z\sim N(0,1)$ and $W=4-2Z$. Then $(E[W],\mathrm{Var}(W))$ is
(A) $(4,-4)$  (B) $(4,2)$  (C) $(4,4)$  (D) $(0,4)$

**Soch:** Linear transform $aZ+b$ with $a=-2$, $b=4$ → $N(b,a^2)$.

**Solution:**
1. $E[W]=4-2\cdot0=4$.
2. $\mathrm{Var}(W)=(-2)^2\cdot1=4$.
Answer: **(C)**.

**Galti kahan hoti hai:** (A) — $a$ ko square kiye bina sign ke saath le lena; (B) — $|a|$ lena, $a^2$ nahi.

**Example 2 (NAT, easy):** $X\sim N(60,25)$ (variance 25). Find $P(X<55)$. Use $\Phi(1)=0.8413$.

**Soch:** Normal + probability → standardise with SD.

**Solution:**
1. $\sigma=\sqrt{25}=5$.
2. $z=\frac{55-60}{5}=-1$.
3. $P=\Phi(-1)=1-0.8413=0.1587$.
Answer: **0.1587**.

**Galti kahan hoti hai:** 25 se divide karna: $z=-5/25=-0.2$, jisse $\Phi(-0.2)\approx0.42$ aata hai — bilkul galat.

**Example 3 (NAT, medium):** $X\sim N(70,100)$. Find $P(60<X<100)$. Use $\Phi(1)=0.8413$, $\Phi(3)=0.9987$.

**Soch:** Interval → dono ends standardise, $\Phi(z_2)-\Phi(z_1)$.

**Solution:**
1. $\sigma=10$.
2. $z_1=\frac{60-70}{10}=-1$, $z_2=\frac{100-70}{10}=3$.
3. $P=\Phi(3)-\Phi(-1)=0.9987-(1-0.8413)=0.9987-0.1587=0.8400$.
Answer: **0.84**.

**Galti kahan hoti hai:** $\Phi(3)-\Phi(1)=0.1574$ likh dena — lower end ka minus sign bhool gaye.

**Example 4 (MCQ, medium):** $X$ is normal with $P(X<30)=0.5$ and $P(X>36)=0.0228$. Given $\Phi(2)=0.9772$, the variance of $X$ is
(A) 3  (B) 6  (C) 9  (D) 36

**Soch:** $P(X<\cdot)=0.5$ → wahi mean. Right tail 0.0228 → $\Phi(z)=0.9772$ → $z=2$.

**Solution:**
1. $\mu=30$.
2. $P(X\le36)=0.9772=\Phi(2)$, so $\frac{36-30}{\sigma}=2\Rightarrow\sigma=3$.
3. Variance $=9$. Answer: **(C)**.

**Galti kahan hoti hai:** (A) — $\sigma=3$ nikaal ke wahi likh dena; sawaal variance pooch raha hai.

**Example 5 (MSQ, medium):** $Z_1,Z_2,Z_3,Z_4$ are iid $N(0,1)$. Which statements are true?
(A) $Z_1^2+Z_2^2+Z_3^2+Z_4^2$ has mean 4 and variance 8
(B) $(Z_1+Z_2)^2\sim\chi^2_2$
(C) $\dfrac{Z_1}{\sqrt{(Z_2^2+Z_3^2+Z_4^2)/3}}\sim t_3$
(D) $\mathrm{Var}(Z_1^2+Z_2^2)=2$

**Soch:** Chi-square = square then add; $t$ = $Z$ over $\sqrt{\chi^2/\text{df}}$, independent.

**Solution:**
1. (A) $\chi^2_4$: mean 4, var 8. True.
2. (B) $Z_1+Z_2\sim N(0,2)$, square $=2\chi^2_1$, not $\chi^2_2$. False.
3. (C) Numerator $Z_1$, denominator uses $Z_2,Z_3,Z_4$ (independent of $Z_1$), $\chi^2_3/3$. True.
4. (D) $\chi^2_2$ variance $=4$. False.
Answer: **(A), (C)**.

**Galti kahan hoti hai:** (B) "do $Z$ hain to $\chi^2_2$" — par ye add karke square hai. (D) — $E[Z^2]=1$ ki tarah $\mathrm{Var}(Z^2)=1$ maan lena.

**Example 6 (NAT, hard):** $X_1,X_2$ are iid $N(0,9)$. Find $\mathrm{Var}(X_1^2+X_2^2)$.

**Soch:** Non-standard normal ka square → $X_i=3Z_i$, factor $\sigma^4$.

**Solution:**
1. $X_i^2=9Z_i^2$.
2. $\mathrm{Var}(X_i^2)=81\times2=162$.
3. Independent, to add: $162+162=324$.
Answer: **324**.

**Galti kahan hoti hai:** $9\times\mathrm{Var}(\chi^2_2)=9\times4=36$ — scale factor ko square karna bhool gaye ($\sigma^2$ ki jagah $\sigma^4$ chahiye).

## Confusions clear karo

**Q:** $N(\mu,\sigma^2)$ me doosra number SD hai ya variance?
**A:** Variance. Standardise karte waqt uska square root lo. $N(100,225)$ → $\sigma=15$.

**Q:** Table me $\Phi(-1.5)$ nahi hai, kya karu?
**A:** $\Phi(-1.5)=1-\Phi(1.5)$. Picture: left tail = right tail.

**Q:** $P(X>c)$ aur $P(X\ge c)$ me farak?
**A:** Normal continuous hai, to koi farak nahi.

**Q:** $E[Z^2]$ aur $\mathrm{Var}(Z^2)$ me farak?
**A:** $E[Z^2]=1$ (average square). $\mathrm{Var}(Z^2)=E[Z^4]-1=3-1=2$ (squares kitne bikhre hain).

**Q:** $(Z_1+Z_2+Z_3)^2$ ka mean bhi 3 hai, to wo $\chi^2_3$ kyun nahi?
**A:** Mean same hai par distribution alag: wo $3\times\chi^2_1$ hai, variance 18. $\chi^2_3$ ka variance 6 hai. Mean match hona kaafi nahi.

**Q:** $t$ kab use karte hain, $Z$ kab?
**A:** Population $\sigma$ pata ho → $Z$. $\sigma$ unknown, sample $s$ use kiya → $t_{n-1}$. Bade $n$ pe dono lagbhag same.

**Q:** Chi-square negative ho sakta hai?
**A:** Nahi, ye squares ka sum hai, hamesha $\ge0$. Isliye iska shape symmetric nahi, right side ko khincha hua (right-skewed) hota hai. Jaise-jaise $k$ badhta hai, shape dheere-dheere bell jaisa ho jaata hai.

**Q:** 68–95–99.7 rule kab kaam aata hai?
**A:** Jab table na diya ho aur rough answer chahiye, ya options me se galat wale jaldi kaatne hon. Jaise $N(50,16)$ me $P(42<X<58)$ = $\mu\pm2\sigma$ = lagbhag 0.95. Exact NAT ke liye question me diye $\Phi$ values hi use karo.

**Q:** $\chi^2$ aur $t$ ke "degrees of freedom" ka simple matlab kya hai?
**A:** $\chi^2_k$ me $k$ = kitne independent squared normals jode. $t_k$ me wahi $k$ denominator wale chi-square ka hai. Sample se aane par ek df $\bar X$ estimate karne me chala jaata hai, isliye $n-1$.

## Khud try karo

**1.** $X\sim N(20,9)$. Find $P(17<X<26)$. Use $\Phi(1)=0.8413$, $\Phi(2)=0.9772$.

<details><summary>Answer dekho</summary>

$\sigma=3$. $z_1=\frac{17-20}{3}=-1$, $z_2=\frac{26-20}{3}=2$. $P=0.9772-0.1587=0.8185$.

</details>

**2.** $Z\sim N(0,1)$. Find $E[(3Z-1)^2]$.

<details><summary>Answer dekho</summary>

$W=3Z-1$: $\mathrm{Var}=9$, mean $=-1$. $E[W^2]=9+1=10$.

</details>

**3.** $Z_1,Z_2,Z_3$ iid $N(0,1)$. Find $\mathrm{Var}\big((Z_1+Z_2+Z_3)^2\big)$.

<details><summary>Answer dekho</summary>

$Z_1+Z_2+Z_3\sim N(0,3)$, so it equals $\sqrt3Z$ in distribution. Square $=3Z^2$. Variance $=9\times2=18$ (not 6).

</details>

**4.** A sample of $n=11$ comes from a normal population with $\sigma^2=5$. Find $E[s^2]$ and $\mathrm{Var}(s^2)$.

<details><summary>Answer dekho</summary>

$\frac{10s^2}{5}=2s^2\sim\chi^2_{10}$. So $E[2s^2]=10\Rightarrow E[s^2]=5$. $\mathrm{Var}(2s^2)=20\Rightarrow\mathrm{Var}(s^2)=5$. (Formula: $\frac{2\sigma^4}{n-1}=\frac{50}{10}=5$.)

</details>

**5.** $X\sim N(100,16)$. Find $c$ with $P(X<c)=0.975$.

<details><summary>Answer dekho</summary>

$\Phi(1.96)=0.975$, so $\frac{c-100}{4}=1.96\Rightarrow c=100+7.84=107.84$.

</details>

## Ek page me

- $N(\mu,\sigma^2)$: second parameter **variance**; symmetric, mean = median = $\mu$.
- Standardise: $Z=\frac{X-\mu}{\sigma}$ — SD se divide karo.
- $P(a<X<b)=\Phi(z_b)-\Phi(z_a)$; $P(X>c)=1-\Phi(z_c)$; $\Phi(-z)=1-\Phi(z)$.
- Yaad: $\Phi(1)=0.8413$, $\Phi(2)=0.9772$, $\Phi(3)=0.9987$; $z_{0.025}=1.96$, $z_{0.05}=1.645$.
- $aZ+b\sim N(b,a^2)$; $\mathrm{Var}(aX+b)=a^2\sigma^2$.
- $E[W^2]=\mathrm{Var}(W)+(E[W])^2$.
- $E[Z^2]=1$, $E[Z^4]=3$, $\mathrm{Var}(Z^2)=2$.
- $\chi^2_k=\sum Z_i^2$ (square then add): mean $k$, var $2k$; independent df add.
- $(Z_1+\cdots+Z_k)^2=k\chi^2_1$, not $\chi^2_k$.
- $X_i\sim N(0,\sigma^2)$: $\mathrm{Var}(X_i^2)=2\sigma^4$.
- $t_k=Z/\sqrt{V/k}$: heavier tails, $\to N(0,1)$ as $k\to\infty$.
- Normal sample: $(n-1)s^2/\sigma^2\sim\chi^2_{n-1}$, $(\bar X-\mu)/(s/\sqrt n)\sim t_{n-1}$.

Revision ke liye **Short note** tab dekho.
