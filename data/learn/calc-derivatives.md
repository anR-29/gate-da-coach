# Differentiability, Taylor series and series sums

> **Time:** ~35 min · **Pehle aana chahiye:** limits aur continuity (left limit, right limit), basic derivatives ($x^n$, $e^x$, $\sin x$, $\ln x$) · **Day:** 23

## Ye topic kyun?
Machine learning me har jagah slope (derivative) chahiye: gradient descent, loss minimise karna, ReLU jaise activation. Isliye pehle ye samajhna zaroori hai ki derivative kab exist karta hai, aur ek mushkil function ko simple polynomial (Taylor series) se kaise approximate karte hain. GATE DA me is topic se 1–2 mark ke MCQ/MSQ/NAT aate hain: "kis point par differentiable nahi hai", "piecewise function ke constants nikalo", "$f'''(0)$ nikalo", "Taylor coefficient", aur "infinite series ka sum".

## Picture se samjho
Derivative ka matlab hai **graph ko bahut zoom karo, to wo kitna seedha (straight line jaisa) dikhta hai, aur us line ka slope kya hai**. Agar zoom karne par bhi ek nukila kona (corner) dikhe, to wahan ek slope define hi nahi hota.

<figure class="fig">
<svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg">
<line x1="10" y1="130" x2="190" y2="130" style="stroke:var(--muted)"/>
<line x1="100" y1="20" x2="100" y2="145" style="stroke:var(--muted)"/>
<polyline points="20,50 100,130 180,50" fill="none" style="stroke:var(--bad)" stroke-width="2.5"/>
<circle cx="100" cy="130" r="4" style="fill:var(--bad)"/>
<text x="110" y="35" font-size="12" fill="currentColor">y = |x|</text>
<text x="18" y="100" font-size="11" fill="currentColor">slope −1</text>
<text x="140" y="100" font-size="11" fill="currentColor">slope +1</text>
<text x="70" y="160" font-size="11" style="fill:var(--bad)">kona: no slope</text>
<line x1="210" y1="90" x2="390" y2="90" style="stroke:var(--muted)"/>
<line x1="300" y1="20" x2="300" y2="165" style="stroke:var(--muted)"/>
<polyline points="220,150 240,123.75 260,105 280,93.75 300,90 320,86.25 340,75 360,56.25 380,30" fill="none" style="stroke:var(--good)" stroke-width="2.5"/>
<line x1="265" y1="90" x2="335" y2="90" style="stroke:var(--mark)" stroke-width="2" stroke-dasharray="5,3"/>
<circle cx="300" cy="90" r="4" style="fill:var(--good)"/>
<text x="225" y="35" font-size="12" fill="currentColor">y = x|x|</text>
<text x="305" y="112" font-size="11" fill="currentColor">smooth, slope 0</text>
</svg>
<figcaption>Left: |x| ka graph 0 par V jaisa kona banata hai. Right: x|x| (x≥0 par x², x&lt;0 par −x²) 0 par chikna hai, tangent horizontal hai.</figcaption>
</figure>

Left graph me 0 ke left side slope $-1$ hai aur right side $+1$. Dono alag hain, isliye 0 par derivative nahi hai, jabki graph tuta nahi hai (continuous hai). Right graph me dono taraf slope 0 ki taraf jaata hai, isliye $x|x|$ ka derivative 0 par exist karta hai aur 0 hai. Yahi poore topic ka pehla idea hai: **continuous hona kaafi nahi, dono taraf ka slope bhi match hona chahiye.**

Doosra idea: koi bhi "achha" (smooth) function, ek point ke paas, ek polynomial jaisa dikhta hai. Pehle ek line se approximate karo, phir parabola se, phir cubic se — har step pe approximation aur achha hota jaata hai.

<figure class="fig">
<svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg">
<line x1="50" y1="190" x2="320" y2="190" style="stroke:var(--muted)"/>
<line x1="180" y1="5" x2="180" y2="205" style="stroke:var(--muted)"/>
<text x="183" y="205" font-size="10" fill="currentColor">0</text>
<text x="236" y="205" font-size="10" fill="currentColor">1</text>
<line x1="240" y1="187" x2="240" y2="193" style="stroke:var(--muted)"/>
<polyline points="60,185.9 90,183.3 120,179 150,171.8 180,160 210,140.5 240,108.5 270,55.5 288,8.5" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="120" y1="190" x2="288" y2="106" style="stroke:var(--bad)" stroke-width="1.8" stroke-dasharray="6,3"/>
<polyline points="60,160 90,171.2 120,175 150,171.2 180,160 210,141.2 240,115 270,81.2 288,57.4" fill="none" style="stroke:var(--good)" stroke-width="1.8" stroke-dasharray="2,2"/>
<circle cx="180" cy="160" r="3.5" fill="currentColor"/>
<text x="228" y="20" font-size="12" style="fill:var(--info)">y = eˣ</text>
<text x="294" y="110" font-size="11" style="fill:var(--bad)">1 + x</text>
<text x="294" y="62" font-size="11" style="fill:var(--good)">1+x+x²/2</text>
</svg>
<figcaption>eˣ (solid) ko x = 0 ke paas line 1 + x aur parabola 1 + x + x²/2 se approximate kiya. 0 ke paas parabola curve se lagbhag chipka hua hai.</figcaption>
</figure>

Dhyan do: teeno curves point $(0,1)$ par milte hain. Line sirf value aur slope match karti hai, isliye thoda door jaate hi alag ho jaati hai. Parabola curvature (doosra derivative) bhi match karta hai, isliye zyada door tak saath chalta hai. Taylor series isi idea ko infinite terms tak le jaati hai.

## Concept step-by-step

### 1. Derivative ka matlab aur one-sided derivatives
Derivative = ek point par slope. Point $a$ ke paas $h$ jitna aage jao, function kitna badla, uska ratio lo, aur $h\to0$ karo:
$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}.$$
Ye limit tabhi exist karti hai jab **left** ($h\to0^-$) aur **right** ($h\to0^+$) dono limits same hon. Inhe one-sided derivatives kehte hain: $f'(a^-)$ (left derivative) aur $f'(a^+)$ (right derivative).

Example: $f(x)=|x|$, $a=0$. Right side: $\frac{|h|-0}{h}=\frac{h}{h}=1$. Left side ($h<0$, to $|h|=-h$): $\frac{-h}{h}=-1$. $f'(0^+)=1\ne-1=f'(0^-)$, isliye $|x|$ 0 par differentiable nahi.

<figure class="fig">
<svg viewBox="0 0 440 178" xmlns="http://www.w3.org/2000/svg">
<line x1="20" y1="150" x2="208" y2="150" style="stroke:var(--muted)"/>
<line x1="24" y1="154" x2="24" y2="6" style="stroke:var(--muted)"/>
<line x1="78.8" y1="147.2" x2="200.1" y2="17" style="stroke:var(--bad)" stroke-width="1.4" stroke-dasharray="5,3"/>
<line x1="72.5" y1="148.6" x2="204" y2="31" style="stroke:var(--mark)" stroke-width="1.4" stroke-dasharray="5,3"/>
<line x1="63.1" y1="150" x2="204" y2="49.2" style="stroke:var(--good)" stroke-width="2"/>
<polyline points="24,150 31.8,149.7 39.7,148.9 47.5,147.5 55.3,145.5 63.1,143 71,139.9 78.8,136.3 86.6,132.1 94.4,127.3 102.3,122 110.1,116.1 117.9,109.7 125.7,102.7 133.6,95.1 141.4,87 149.2,78.3 157,69.1 164.9,59.3 172.7,48.9 180.5,38 188.3,26.5 196.2,14.5" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="180.5" cy="38" r="3.5" style="fill:var(--bad)"/>
<circle cx="141.4" cy="87" r="3.5" style="fill:var(--mark)"/>
<circle cx="102.3" cy="122" r="4" fill="currentColor"/>
<text x="30" y="22" font-size="12" style="fill:var(--bad)">h = 1: slope 3</text>
<text x="30" y="38" font-size="12" style="fill:var(--mark)">h = 0.5: slope 2.5</text>
<text x="30" y="54" font-size="12" style="fill:var(--good)">tangent: slope 2</text>
<text x="150" y="138" font-size="12" style="fill:var(--info)">y = x²</text>
<text x="102.3" y="165" font-size="12" text-anchor="middle" fill="currentColor">a = 1</text>
<line x1="246" y1="122" x2="430" y2="122" style="stroke:var(--muted)"/>
<line x1="338" y1="126" x2="338" y2="22" style="stroke:var(--muted)"/>
<line x1="250" y1="42" x2="338" y2="122" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="338" y1="122" x2="426" y2="42" style="stroke:var(--good)" stroke-width="2.5"/>
<circle cx="338" cy="122" r="4" style="fill:var(--bad)"/>
<text x="338" y="16" font-size="12" text-anchor="middle" fill="currentColor">y = |x|, a = 0</text>
<text x="250" y="142" font-size="12" style="fill:var(--info)">f′(0⁻) = −1</text>
<text x="428" y="142" font-size="12" text-anchor="end" style="fill:var(--good)">f′(0⁺) = +1</text>
<text x="338" y="165" font-size="12" text-anchor="middle" style="fill:var(--bad)">match nahi: f′(0) nahi</text>
</svg>
<figcaption>Left: h chhota karo to secant (dashed) tangent ban jaati hai; uska slope hi f′(a) hai. Right: |x| me left slope −1, right slope +1, isliye f′(0) nahi.</figcaption>
</figure>

Dhyan do: one-sided derivative ka matlab hai "us side ka slope", na ki "us side ka function value".

### 2. Differentiable ⇒ continuous, par ulta nahi
Agar $f'(a)$ exist karta hai, to
$$f(a+h)-f(a)=\frac{f(a+h)-f(a)}{h}\cdot h\;\to\; f'(a)\cdot 0=0,$$
yaani $f(a+h)\to f(a)$: function continuous hai. Lekin ulta galat hai: $|x|$ aur ReLU $=\max(0,x)$ dono 0 par continuous hain (graph tuta nahi), par kona hai, isliye differentiable nahi.

ReLU: $x<0$ par $0$ (slope 0), $x>0$ par $x$ (slope 1). $f'(0^-)=0$, $f'(0^+)=1$ → not differentiable.

<figure class="fig">
<svg viewBox="0 0 440 170" xmlns="http://www.w3.org/2000/svg">
<line x1="12" y1="122.8" x2="210" y2="122.8" style="stroke:var(--muted)"/>
<line x1="111" y1="144" x2="111" y2="20" style="stroke:var(--muted)"/>
<line x1="16" y1="122.8" x2="111" y2="122.8" style="stroke:var(--info)" stroke-width="3"/>
<line x1="111" y1="122.8" x2="206" y2="36.9" style="stroke:var(--good)" stroke-width="3"/>
<circle cx="111" cy="122.8" r="4.5" style="fill:var(--bad)"/>
<text x="63.5" y="114.8" font-size="12" text-anchor="middle" style="fill:var(--info)">slope 0</text>
<text x="160.9" y="107.8" font-size="12" style="fill:var(--good)">slope 1</text>
<text x="103" y="138.8" font-size="12" text-anchor="end" style="fill:var(--bad)">kona</text>
<text x="111" y="14" font-size="12" text-anchor="middle" fill="currentColor">ReLU = max(0, x)</text>
<text x="111" y="163" font-size="12" text-anchor="middle" fill="currentColor">tuta nahi, par kona</text>
<rect x="240" y="8" width="192" height="154" rx="8" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<rect x="256" y="84" width="160" height="66" rx="8" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<text x="250" y="27" font-size="12" style="fill:var(--info)">continuous</text>
<text x="250" y="49" font-size="12" fill="currentColor">|x|, ReLU yahan:</text>
<text x="250" y="67" font-size="12" style="fill:var(--bad)">kona → andar nahi</text>
<text x="336" y="108" font-size="12" text-anchor="middle" style="fill:var(--good)">differentiable</text>
<text x="336" y="130" font-size="12" text-anchor="middle" fill="currentColor">x², eˣ, sin x</text>
</svg>
<figcaption>ReLU ka graph 0 par tuta nahi (continuous), par slope 0 se seedha 1 ho jaata hai (kona). Har differentiable function continuous hai, ulta nahi.</figcaption>
</figure>

Dhyan do: "continuous hai to differentiable bhi hoga" — ye GATE ka sabse common trap hai. Hamesha slopes compare karo.

### 3. Piecewise function ke joint par: do equations
Agar $f(x)=\begin{cases}p(x), & x\le a\\ q(x), & x>a\end{cases}$ hai, to joint $a$ par differentiable hone ke liye **dono** chahiye:
1. Continuity: $p(a)=q(a)$.
2. Slope match: $p'(a)=q'(a)$.

Kyun dono? Agar sirf slope match ho par values alag hon, to graph me jump hai (jump par derivative ho hi nahi sakta, step 2 dekho). Agar values match hon par slope nahi, to kona hai.

Tiny example: $f(x)=x^2$ ($x\le1$), $f(x)=2x+c$ ($x>1$). Slopes: $2x=2$ at 1, aur $2$ → match. Continuity: $1=2+c$ → $c=-1$. To $c=-1$ par hi differentiable.

<figure class="fig">
<svg viewBox="0 0 440 178" xmlns="http://www.w3.org/2000/svg">
<line x1="30" y1="132" x2="198" y2="132" style="stroke:var(--muted)"/>
<line x1="34" y1="136" x2="34" y2="24" style="stroke:var(--muted)"/>
<text x="106.7" y="147" font-size="12" text-anchor="middle" fill="currentColor">1</text>
<line x1="34" y1="111.2" x2="100.7" y2="111.2" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<text x="28" y="115.2" font-size="11" text-anchor="end" fill="currentColor">1</text>
<polyline points="34,132 41.3,131.8 48.5,131.2 55.8,130.1 63.1,128.7 70.4,126.8 77.6,124.5 84.9,121.8 92.2,118.7 99.5,115.2 106.7,111.2" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="250" y1="132" x2="418" y2="132" style="stroke:var(--muted)"/>
<line x1="254" y1="136" x2="254" y2="24" style="stroke:var(--muted)"/>
<text x="326.7" y="147" font-size="12" text-anchor="middle" fill="currentColor">1</text>
<line x1="254" y1="111.2" x2="320.7" y2="111.2" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<text x="248" y="115.2" font-size="11" text-anchor="end" fill="currentColor">1</text>
<polyline points="254,132 261.3,131.8 268.5,131.2 275.8,130.1 283.1,128.7 290.4,126.8 297.6,124.5 304.9,121.8 312.2,118.7 319.5,115.2 326.7,111.2" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="34" y1="90.4" x2="100.7" y2="90.4" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<text x="28" y="94.4" font-size="11" text-anchor="end" fill="currentColor">2</text>
<polyline points="194,40.5 152.8,64.1 111.5,87.7" fill="none" style="stroke:var(--good)" stroke-width="2.5"/>
<circle cx="106.7" cy="90.4" r="4" style="fill:none;stroke:var(--good)" stroke-width="2"/>
<circle cx="106.7" cy="111.2" r="4" style="fill:var(--info)"/>
<polyline points="326.7,111.2 370.4,86.2 414,61.3" fill="none" style="stroke:var(--good)" stroke-width="2.5"/>
<circle cx="326.7" cy="111.2" r="4.5" style="fill:var(--good)"/>
<text x="114" y="16" font-size="12" text-anchor="middle" style="fill:var(--bad)">c = 0: jump ✗</text>
<text x="334" y="16" font-size="12" text-anchor="middle" style="fill:var(--good)">c = −1: smooth ✓</text>
<text x="114" y="168" font-size="12" text-anchor="middle" fill="currentColor">value 1 ≠ 2 (slope same)</text>
<text x="334" y="168" font-size="12" text-anchor="middle" fill="currentColor">value 1 = 1, slope 2 = 2</text>
</svg>
<figcaption>Neela = x² (x ≤ 1), hara = 2x + c (x > 1). c = 0 par slope to match hai par graph me jump hai. c = −1 par value aur slope dono match: joint chikna.</figcaption>
</figure>

Dhyan do: do unknowns hon to do equations likho, ek continuity se, ek slope se. Ek skip kiya to answer galat.

### 4. $|g(x)|$ me kona kahan banta hai
$|g(x)|$ ka graph $g$ ke graph jaisa hi hai, bas jo hissa x-axis ke neeche tha wo upar flip ho jaata hai. Kona sirf wahan ban sakta hai jahan $g(a)=0$.
- Agar $g(a)=0$ aur $g'(a)\ne0$ (**simple root**, graph axis ko slant me cross karta hai), to paas me $g(x)\approx g'(a)(x-a)$, isliye $|g(x)|\approx|g'(a)|\,|x-a|$ — bilkul $|x|$ jaisa kona. Not differentiable.
- Agar $g'(a)=0$ bhi (double/triple root), to $g(x)\approx c(x-a)^2$ ya $c(x-a)^3$, aur $|g|$ chikna rehta hai.

Isliye: $x|x|$, $|x|^3$, $(\max(0,x))^2$ — teeno 0 par differentiable hain (derivative 0). Example: $|x|^3$ ka derivative $x>0$ par $3x^2$, $x<0$ par $-3x^2$; dono $\to0$. Asal me $\frac{d}{dx}|x|^3=3x|x|$.

Aur $\frac{d}{dx}\big(x|x|\big)$: $x>0$ par $x^2$ → $2x$; $x<0$ par $-x^2$ → $-2x$; dono ko ek saath likho to $2|x|$ (0 par bhi 0, sahi).

Counting example: $f(x)=|x^2-1|$. Roots $\pm1$, dono simple ($g'=2x=\pm2\ne0$) → 2 kone.

<figure class="fig">
<svg viewBox="0 0 440 172" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="calc-derivatives-s4-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--mark)"/></marker></defs>
<line x1="16" y1="98" x2="204" y2="98" style="stroke:var(--muted)"/>
<line x1="236" y1="98" x2="424" y2="98" style="stroke:var(--muted)"/>
<polyline points="60,98 66.2,105 72.5,111.1 78.8,116.3 85,120.5 91.2,123.8 97.5,126.1 103.8,127.5 110,128 116.2,127.5 122.5,126.1 128.8,123.8 135,120.5 141.2,116.3 147.5,111.1 153.7,105 160,98" fill="none" style="stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="4,3"/>
<polyline points="20,30.8 25,41.3 30,51.2 35,60.5 40,69.2 45,77.3 50,84.8 55,91.7 60,98 66.2,91 72.5,84.9 78.8,79.7 85,75.5 91.2,72.2 97.5,69.9 103.8,68.5 110,68 116.2,68.5 122.5,69.9 128.8,72.2 135,75.5 141.2,79.7 147.5,84.9 153.7,91 160,98 165,91.7 170,84.8 175,77.3 180,69.2 185,60.5 190,51.2 195,41.3 200,30.8" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<line x1="110" y1="122" x2="110" y2="74" style="stroke:var(--mark)" stroke-width="1.5" marker-end="url(#calc-derivatives-s4-arr)"/>
<text x="114" y="110.6" font-size="11" style="fill:var(--mark)">flip</text>
<circle cx="60" cy="98" r="4" style="fill:var(--bad)"/>
<circle cx="160" cy="98" r="4" style="fill:var(--bad)"/>
<text x="57" y="113" font-size="11" text-anchor="end" fill="currentColor">−1</text>
<text x="163" y="113" font-size="11" fill="currentColor">1</text>
<text x="110" y="16" font-size="12" text-anchor="middle" fill="currentColor">|x² − 1|: 2 kone</text>
<text x="110" y="164" font-size="12" text-anchor="middle" style="fill:var(--bad)">simple root → kona</text>
<polyline points="262.5,132.7 269.2,123.3 276,115.8 282.8,109.9 289.5,105.5 296.2,102.3 303,100.2 309.8,98.9 316.5,98.3 323.2,98 330,98" fill="none" style="stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="4,3"/>
<polyline points="246.4,32.1 252.9,46.2 259.3,58.1 265.7,68 272.1,76.1 278.6,82.6 285,87.7 291.4,91.5 297.9,94.2 304.3,96.1 310.7,97.2 317.1,97.8 323.6,98 330,98 336.4,98 342.9,97.8 349.3,97.2 355.7,96.1 362.1,94.2 368.6,91.5 375,87.7 381.4,82.6 387.9,76.1 394.3,68 400.7,58.1 407.1,46.2 413.6,32.1" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="330" cy="98" r="4" style="fill:var(--good)"/>
<text x="330" y="113" font-size="11" text-anchor="middle" fill="currentColor">0</text>
<text x="330" y="16" font-size="12" text-anchor="middle" fill="currentColor">|x³|: kona nahi</text>
<text x="330" y="164" font-size="12" text-anchor="middle" style="fill:var(--good)">triple root → smooth</text>
</svg>
<figcaption>Dashed hissa axis ke neeche tha, |·| ne use upar flip kiya. Jahan graph axis ko slant me kaatta hai (x = ±1) wahan kona; jahan flat hokar chhoota hai (x³ ka 0) wahan nahi.</figcaption>
</figure>

Dhyan do: kone gin rahe ho to har $|\cdot|$ ke andar ke simple roots gino; $|x^3|$ ya $|(x-2)^2|$ jaise multiple roots wale term kone nahi dete.

### 5. Derivative rules — aur wo kyun sahi hain
- **Product:** $(uv)'=u'v+uv'$. Kyun: $u$ thoda badla ($\Delta u$) aur $v$ thoda badla ($\Delta v$), to rectangle ka area $uv$ badhta hai $\Delta u\cdot v+u\cdot\Delta v+\Delta u\,\Delta v$; aakhri term bahut chhota hai, $h$ se divide karke $h\to0$ par gayab.
- **Chain:** $(f(g(x)))'=f'(g(x))\cdot g'(x)$. Kyun: $x$ badla → $g$ utna $g'$ guna badla → $f$ uska $f'$ guna badla. Rates multiply hote hain. "Bahar ka derivative (andar ko waisa hi rakh ke) × andar ka derivative."
- **Quotient:** $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$. Kyun: $\frac uv=u\cdot v^{-1}$; product + chain: $u'v^{-1}+u\cdot(-v^{-2}v')=\frac{u'v-uv'}{v^2}$.

Tiny examples:
- $\frac{d}{dx}\ln(x^2+1)=\frac{1}{x^2+1}\cdot2x$. At $x=1$: $\frac{2}{2}=1$.
- $\frac{d}{dx}\frac{x}{1+x}=\frac{1\cdot(1+x)-x\cdot1}{(1+x)^2}=\frac{1}{(1+x)^2}$.

<figure class="fig">
<svg viewBox="0 0 470 172" xmlns="http://www.w3.org/2000/svg">
<rect x="40" y="44" width="110" height="84" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<rect x="150" y="44" width="24" height="84" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<rect x="40" y="24" width="110" height="20" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<rect x="150" y="24" width="24" height="20" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)"/>
<text x="95" y="91" font-size="13" text-anchor="middle" fill="currentColor">u·v</text>
<text x="95" y="39" font-size="12" text-anchor="middle" style="fill:var(--good)">u·Δv</text>
<text x="180" y="91" font-size="12" style="fill:var(--good)">v·Δu</text>
<text x="180" y="39" font-size="12" style="fill:var(--mark)">ΔuΔv ≈ 0</text>
<text x="95" y="143" font-size="12" text-anchor="middle" fill="currentColor">u</text>
<text x="162" y="143" font-size="12" text-anchor="middle" fill="currentColor">Δu</text>
<text x="32" y="90" font-size="12" text-anchor="end" fill="currentColor">v</text>
<text x="34" y="39" font-size="12" text-anchor="end" fill="currentColor">Δv</text>
<text x="40" y="14" font-size="12" fill="currentColor">product rule</text>
<text x="110" y="165" font-size="12" text-anchor="middle" fill="currentColor">(uv)′ = u′v + uv′</text>
<text x="262" y="14" font-size="12" fill="currentColor">chain rule: ln(x²+1)</text>
<rect x="262" y="24" width="196" height="88" rx="6" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<text x="272" y="44" font-size="12" style="fill:var(--info)">bahar: ln( ) → 1/( )</text>
<rect x="282" y="58" width="156" height="40" rx="6" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<text x="360" y="83" font-size="12" text-anchor="middle" style="fill:var(--good)">andar: x²+1 → 2x</text>
<text x="360" y="136" font-size="12" text-anchor="middle" fill="currentColor">bahar × andar =</text>
<text x="360" y="160" font-size="13" text-anchor="middle" style="fill:var(--good)">1/(x²+1) · 2x</text>
</svg>
<figcaption>Product: rectangle uv ka area do patli strips (v·Δu aur u·Δv) se badhta hai; kona ΔuΔv na ke barabar. Chain: dabbe ke andar dabba, bahar ka derivative × andar ka derivative.</figcaption>
</figure>

Dhyan do: quotient rule ke numerator me **minus** hai aur order $u'v$ pehle. Chain rule me andar ka derivative bhoolna sabse common galti hai.

### 6. Higher derivatives aur pattern
$f''$ = derivative ka derivative, $f^{(n)}$ = $n$ baar differentiate kiya. Kabhi kabhi pattern dikhta hai. $f(x)=\frac{1}{1-x}=(1-x)^{-1}$:
- $f'=(-1)(1-x)^{-2}\cdot(-1)=(1-x)^{-2}$ (do minus cancel: ek power se, ek chain se $\frac{d}{dx}(1-x)=-1$)
- $f''=2(1-x)^{-3}$, $f'''=6(1-x)^{-4}$
- Pattern: $f^{(n)}(x)=\frac{n!}{(1-x)^{n+1}}$, isliye $f^{(n)}(0)=n!$. Example: $f^{(5)}(0)=120$.

<figure class="fig">
<svg viewBox="0 0 450 108" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="calc-derivatives-s6-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--mark)"/></marker></defs>
<rect x="140" y="10" width="300" height="56" fill="none" style="stroke:var(--muted)"/>
<line x1="140" y1="36" x2="440" y2="36" style="stroke:var(--muted)"/>
<text x="10" y="28" font-size="12" fill="currentColor">n (kitni baar)</text>
<text x="10" y="56" font-size="12" fill="currentColor">0 par value</text>
<text x="165" y="28" font-size="12" text-anchor="middle" fill="currentColor">0</text>
<text x="165" y="56" font-size="13" text-anchor="middle" style="fill:var(--good)">1</text>
<text x="215" y="28" font-size="12" text-anchor="middle" fill="currentColor">1</text>
<text x="215" y="56" font-size="13" text-anchor="middle" style="fill:var(--good)">1</text>
<line x1="175" y1="78" x2="205" y2="78" style="stroke:var(--mark)" stroke-width="1.5" marker-end="url(#calc-derivatives-s6-arr)"/>
<text x="190" y="98" font-size="12" text-anchor="middle" style="fill:var(--mark)">×1</text>
<text x="265" y="28" font-size="12" text-anchor="middle" fill="currentColor">2</text>
<text x="265" y="56" font-size="13" text-anchor="middle" style="fill:var(--good)">2</text>
<line x1="225" y1="78" x2="255" y2="78" style="stroke:var(--mark)" stroke-width="1.5" marker-end="url(#calc-derivatives-s6-arr)"/>
<text x="240" y="98" font-size="12" text-anchor="middle" style="fill:var(--mark)">×2</text>
<text x="315" y="28" font-size="12" text-anchor="middle" fill="currentColor">3</text>
<text x="315" y="56" font-size="13" text-anchor="middle" style="fill:var(--good)">6</text>
<line x1="275" y1="78" x2="305" y2="78" style="stroke:var(--mark)" stroke-width="1.5" marker-end="url(#calc-derivatives-s6-arr)"/>
<text x="290" y="98" font-size="12" text-anchor="middle" style="fill:var(--mark)">×3</text>
<text x="365" y="28" font-size="12" text-anchor="middle" fill="currentColor">4</text>
<text x="365" y="56" font-size="13" text-anchor="middle" style="fill:var(--good)">24</text>
<line x1="325" y1="78" x2="355" y2="78" style="stroke:var(--mark)" stroke-width="1.5" marker-end="url(#calc-derivatives-s6-arr)"/>
<text x="340" y="98" font-size="12" text-anchor="middle" style="fill:var(--mark)">×4</text>
<text x="415" y="28" font-size="12" text-anchor="middle" fill="currentColor">5</text>
<text x="415" y="56" font-size="13" text-anchor="middle" style="fill:var(--good)">120</text>
<line x1="375" y1="78" x2="405" y2="78" style="stroke:var(--mark)" stroke-width="1.5" marker-end="url(#calc-derivatives-s6-arr)"/>
<text x="390" y="98" font-size="12" text-anchor="middle" style="fill:var(--mark)">×5</text>
<text x="10" y="98" font-size="12" fill="currentColor">f = 1/(1−x)</text>
</svg>
<figcaption>1/(1−x) ko baar-baar differentiate karo: n-th baar ek naya factor n aata hai. Isliye 0 par values 1, 1, 2, 6, 24, 120 yaani n! hain.</figcaption>
</figure>

Dhyan do: $\frac{1}{1+x}$ me signs alternate karte hain ($f^{(n)}(0)=(-1)^n n!$), $\frac1{1-x}$ me nahi.

### 7. Taylor series: function ko polynomial banao
Idea: $f(x)$ ko point $a$ ke paas polynomial $c_0+c_1(x-a)+c_2(x-a)^2+\dots$ se likhna hai, aur har derivative $a$ par match karna hai. $x=a$ rakho → $c_0=f(a)$. Ek baar differentiate karke $x=a$ → $c_1=f'(a)$. Do baar → $2c_2=f''(a)$. $n$ baar → $n!\,c_n=f^{(n)}(a)$. Isliye
$$f(x)=\sum_{n\ge0}\frac{f^{(n)}(a)}{n!}(x-a)^n,\qquad c_n=\frac{f^{(n)}(a)}{n!}\iff f^{(n)}(a)=n!\,c_n.$$
$a=0$ wali series ko **Maclaurin series** kehte hain.

Yaad rakhne wali series (sab $a=0$):

| Function | Series |
|---|---|
| $e^x$ | $1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots=\sum\frac{x^n}{n!}$ |
| $\sin x$ | $x-\frac{x^3}{6}+\frac{x^5}{120}-\dots$ (sirf odd powers) |
| $\cos x$ | $1-\frac{x^2}{2}+\frac{x^4}{24}-\dots$ (sirf even powers) |
| $\ln(1+x)$ | $x-\frac{x^2}{2}+\frac{x^3}{3}-\dots$, valid $-1<x\le1$ |
| $\frac1{1-x}$ | $1+x+x^2+\dots$, valid $\lvert x\rvert<1$ |

Tiny example: $\ln(1+x)$ me $x^3$ ka coefficient $c_3=\frac13$. To $f'''(0)=3!\cdot\frac13=2$. (Check: $f'=(1+x)^{-1}$, $f''=-(1+x)^{-2}$, $f'''=2(1+x)^{-3}$ → $f'''(0)=2$. ✓)

<figure class="fig">
<svg viewBox="0 0 430 186" xmlns="http://www.w3.org/2000/svg">
<line x1="12" y1="81.7" x2="270" y2="81.7" style="stroke:var(--muted)"/>
<line x1="99.3" y1="182" x2="99.3" y2="4" style="stroke:var(--muted)"/>
<line x1="16" y1="127" x2="234.7" y2="8" style="stroke:var(--bad)" stroke-width="1.6" stroke-dasharray="6,3"/>
<polyline points="16,145.1 26.4,135.2 36.8,125.9 47.2,117.1 57.7,108.9 68.1,101.2 78.5,94.1 88.9,87.6 99.3,81.7 109.7,76.3 120.2,71.5 130.6,67.2 141,63.5 151.4,60.4 161.8,57.9 172.2,55.9 182.7,54.5 193.1,53.6 203.5,53.3 213.9,53.6 224.3,54.5 234.7,55.9 245.2,57.9 255.6,60.4 266,63.5" fill="none" style="stroke:var(--good)" stroke-width="1.6" stroke-dasharray="2,2"/>
<polyline points="16,154.8 25.4,142.9 34.9,132.1 44.3,122.3 53.8,113.5 63.2,105.5 72.6,98.4 82.1,91.9 91.5,86.1 101,80.8 110.4,75.9 119.8,71.5 129.3,67.3 138.7,63.3 148.2,59.4 157.6,55.5 167,51.6 176.5,47.6 185.9,43.3 195.4,38.7 204.8,33.7 214.2,28.3 223.7,22.3 233.1,15.6 242.6,8.2" fill="none" style="stroke:var(--mark)" stroke-width="1.6" stroke-dasharray="7,2,2,2"/>
<polyline points="16,172.9 24.3,153.8 32.7,139.6 41,128.2 49.3,118.7 57.7,110.6 66,103.5 74.3,97.2 82.7,91.5 91,86.4 99.3,81.7 107.7,77.3 116,73.3 124.3,69.5 132.7,65.9 141,62.6 149.3,59.5 157.7,56.5 166,53.6 174.3,50.9 182.7,48.4 191,45.9 199.3,43.5 207.7,41.3 216,39.1 224.3,37 232.7,35 241,33 249.3,31.1 257.7,29.3 266,27.5" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="99.3" cy="81.7" r="3.5" fill="currentColor"/>
<text x="278" y="30" font-size="12" style="fill:var(--info)">ln(1+x)</text>
<text x="278" y="58" font-size="12" style="fill:var(--bad)">T1 = x</text>
<text x="278" y="78" font-size="12" style="fill:var(--good)">T2 = x − x²/2</text>
<text x="278" y="98" font-size="12" style="fill:var(--mark)">T3 = T2 + x³/3</text>
<text x="278" y="132" font-size="12" fill="currentColor">x = 0 ke paas</text>
<text x="278" y="148" font-size="12" fill="currentColor">sab chipke hain</text>
</svg>
<figcaption>ln(1+x) (solid) aur uske Taylor polynomials: har naya term curve ko 0 ke paas aur door tak pakadta hai. x³ ka coefficient 1/3, isliye f‴(0) = 3! × 1/3 = 2.</figcaption>
</figure>

Dhyan do: coefficient aur derivative alag cheezen hain; $n!$ se multiply/divide karna mat bhoolo.

### 8. Series me substitute karna aur expansion point badalna
- $e^{2x}$: $e^u$ me $u=2x$ rakho: $\sum\frac{(2x)^n}{n!}$. $x^3$ ka coefficient $\frac{2^3}{3!}=\frac86=\frac43\approx1.33$. Andar ki power $2^3$ bhoolna common hai.
- $e^{-x^2}=1-x^2+\frac{x^4}{2}-\dots$ ($u=-x^2$).
- $\ln x$ about $a=1$: powers $(x-1)$ ki hongi. $f(1)=0$, $f'(1)=1$, $f''(1)=-1$, to $\ln x\approx(x-1)-\frac{(x-1)^2}{2}$. (Ye wahi hai jo $\ln(1+u)$ me $u=x-1$ rakhne se milta.)

**Square root shortcut:** $\sqrt{a^2+h}$, $f(t)=\sqrt t$ about $t=a^2$: $f=a$, $f'=\frac{1}{2\sqrt t}=\frac1{2a}$, $f''=-\frac14t^{-3/2}=-\frac1{4a^3}$. Second order (yahan $\frac1{2!}$ lagta hai):
$$\sqrt{a^2+h}\approx a+\frac{h}{2a}-\frac{1}{2!}\cdot\frac{h^2}{4a^3}=a+\frac{h}{2a}-\frac{h^2}{8a^3}.$$
Example: $\sqrt{4.2}$, $a=2$, $h=0.2$: $2+0.05-\frac{0.04}{64}=2.049375\approx2.0494$ (true $2.04939$).

<figure class="fig">
<svg viewBox="0 0 430 180" xmlns="http://www.w3.org/2000/svg">
<line x1="26" y1="150" x2="264" y2="150" style="stroke:var(--muted)"/>
<line x1="30" y1="154" x2="30" y2="6" style="stroke:var(--muted)"/>
<line x1="122" y1="150" x2="122" y2="74.3" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<line x1="30" y1="74.3" x2="122" y2="74.3" style="stroke:var(--muted)" stroke-dasharray="3 3"/>
<line x1="30" y1="112.2" x2="260" y2="17.6" style="stroke:var(--bad)" stroke-width="1.6" stroke-dasharray="6,3"/>
<polyline points="30,121.6 39.6,115.8 49.2,110.2 58.8,104.8 68.3,99.6 77.9,94.6 87.5,89.8 97.1,85.3 106.7,80.9 116.2,76.7 125.8,72.8 135.4,69 145,65.5 154.6,62.1 164.2,59 173.8,56 183.3,53.3 192.9,50.8 202.5,48.5 212.1,46.3 221.7,44.4 231.2,42.7 240.8,41.2 250.4,39.9 260,38.9" fill="none" style="stroke:var(--good)" stroke-width="1.6" stroke-dasharray="2,2"/>
<polyline points="30,150 30.3,146 31,142 32.3,138 34.1,134 36.4,130.1 39.2,126.1 42.5,122.1 46.4,118.1 50.7,114.1 55.6,110.1 60.9,106.1 66.8,102.1 73.2,98.2 80.1,94.2 87.5,90.2 95.4,86.2 103.9,82.2 112.8,78.2 122.3,74.2 132.2,70.2 142.7,66.2 153.7,62.3 165.2,58.3 177.2,54.3 189.7,50.3 202.8,46.3 216.3,42.3 230.4,38.3 244.9,34.3 260,30.3" fill="none" style="stroke:var(--info)" stroke-width="2.5"/>
<circle cx="122" cy="74.3" r="4" fill="currentColor"/>
<text x="122" y="165" font-size="12" text-anchor="middle" fill="currentColor">t = 4</text>
<text x="26" y="78.3" font-size="12" text-anchor="end" fill="currentColor">2</text>
<text x="272" y="30" font-size="12" style="fill:var(--info)">√t</text>
<text x="272" y="52" font-size="12" style="fill:var(--bad)">2 + h/4</text>
<text x="272" y="72" font-size="12" style="fill:var(--good)">2 + h/4 − h²/64</text>
<text x="272" y="92" font-size="12" fill="currentColor">(h = t − 4)</text>
<text x="272" y="124" font-size="12" fill="currentColor">√4.2: h = 0.2</text>
<text x="272" y="142" font-size="13" style="fill:var(--good)">≈ 2.0494</text>
</svg>
<figcaption>Expansion point t = 4 (jahan √t = 2 aasaan hai). Line aur parabola wahin curve se chipke hain, isliye paas wale 4.2 par answer bahut sahi; door jaoge to alag ho jaayenge.</figcaption>
</figure>

Dhyan do: second-order term me $\frac{f''(a)}{2!}$ hai, sirf $f''(a)$ nahi.

### 9. Do series ka product: saare pairs collect karo
Agar $A(x)=\sum a_kx^k$ aur $B(x)=\sum b_kx^k$, to $A\cdot B$ me $x^n$ ka coefficient $=\sum_{k=0}^{n}a_kb_{n-k}$ — matlab har woh pair jiski powers ka jod $n$ ho.

Example: $e^x\cos x$ me $x^2$ ka coefficient. $e^x=1+x+\frac{x^2}{2}+\dots$, $\cos x=1-\frac{x^2}{2}+\dots$ Pairs with power-sum 2: $(1)\cdot(-\frac{x^2}{2})$, $(x)\cdot(0\cdot x)$, $(\frac{x^2}{2})\cdot1$ → $-\frac12+0+\frac12=0$.

<figure class="fig">
<svg viewBox="0 0 440 132" xmlns="http://www.w3.org/2000/svg">
<rect x="202" y="36" width="66" height="28" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)"/>
<rect x="136" y="64" width="66" height="28" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)"/>
<rect x="70" y="92" width="66" height="28" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)"/>
<rect x="10" y="10" width="258" height="110" fill="none" style="stroke:var(--muted)"/>
<line x1="10" y1="36" x2="268" y2="36" style="stroke:var(--muted)"/>
<line x1="70" y1="10" x2="70" y2="120" style="stroke:var(--muted)"/>
<text x="40" y="28" font-size="12" text-anchor="middle" fill="currentColor">×</text>
<text x="103" y="28" font-size="12" text-anchor="middle" style="fill:var(--info)">1</text>
<text x="169" y="28" font-size="12" text-anchor="middle" style="fill:var(--info)">0·x</text>
<text x="235" y="28" font-size="12" text-anchor="middle" style="fill:var(--info)">−x²/2</text>
<text x="40" y="55" font-size="12" text-anchor="middle" style="fill:var(--good)">1</text>
<text x="103" y="55" font-size="12" text-anchor="middle" style="fill:var(--muted)">1</text>
<text x="169" y="55" font-size="12" text-anchor="middle" style="fill:var(--muted)">0</text>
<text x="235" y="55" font-size="12" text-anchor="middle" fill="currentColor">−x²/2</text>
<text x="40" y="83" font-size="12" text-anchor="middle" style="fill:var(--good)">x</text>
<text x="103" y="83" font-size="12" text-anchor="middle" style="fill:var(--muted)">x</text>
<text x="169" y="83" font-size="12" text-anchor="middle" fill="currentColor">0·x²</text>
<text x="235" y="83" font-size="12" text-anchor="middle" style="fill:var(--muted)">−x³/2</text>
<text x="40" y="111" font-size="12" text-anchor="middle" style="fill:var(--good)">x²/2</text>
<text x="103" y="111" font-size="12" text-anchor="middle" fill="currentColor">x²/2</text>
<text x="169" y="111" font-size="12" text-anchor="middle" style="fill:var(--muted)">0</text>
<text x="235" y="111" font-size="12" text-anchor="middle" style="fill:var(--muted)">−x⁴/4</text>
<text x="280" y="30" font-size="12" style="fill:var(--good)">rows: eˣ</text>
<text x="280" y="48" font-size="12" style="fill:var(--info)">columns: cos x</text>
<text x="280" y="80" font-size="12" style="fill:var(--mark)">x² wale pairs:</text>
<text x="280" y="100" font-size="12" fill="currentColor">−1/2 + 0 + 1/2</text>
<text x="280" y="120" font-size="13" style="fill:var(--good)">= 0</text>
</svg>
<figcaption>Har row-term × har column-term. x² sirf tirchhi (diagonal) patti ke teen cells me banta hai: −1/2 + 0 + 1/2 = 0. Sirf ek cell lena galat hota.</figcaption>
</figure>

Dhyan do: sirf "pehla × pehla" mat lo; har combination jiska power-sum $n$ ho, sab add karo.

### 10. Geometric series aur uska derivative
$S=1+r+r^2+\dots$. $rS=r+r^2+\dots$, subtract: $S-rS=1$ → $S=\frac1{1-r}$, sirf jab $|r|<1$ (warna terms bade hote jaate hain).
- $n=0$ se: $\sum_{n\ge0}r^n=\frac{1}{1-r}$.
- $n=1$ se (pehla term 1 hata do): $\sum_{n\ge1}r^n=\frac{r}{1-r}$.
- General: pehla term $\div(1-r)$.

Example: $\sum_{n\ge0}(\frac23)^n=\frac{1}{1/3}=3$; $\sum_{n\ge1}(\frac12)^n=\frac{1/2}{1/2}=1$.

<figure class="fig">
<svg viewBox="0 0 420 114" xmlns="http://www.w3.org/2000/svg">
<rect x="20" y="30" width="190" height="36" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<text x="115" y="53" font-size="12" text-anchor="middle" fill="currentColor">1/2</text>
<text x="210" y="22" font-size="11" text-anchor="middle" style="fill:var(--mark)">1/2</text>
<rect x="210" y="30" width="95" height="36" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<text x="257.5" y="53" font-size="12" text-anchor="middle" fill="currentColor">1/4</text>
<text x="305" y="22" font-size="11" text-anchor="middle" style="fill:var(--mark)">3/4</text>
<rect x="305" y="30" width="47.5" height="36" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<text x="328.8" y="53" font-size="12" text-anchor="middle" fill="currentColor">1/8</text>
<text x="352.5" y="22" font-size="11" text-anchor="middle" style="fill:var(--mark)">7/8</text>
<rect x="352.5" y="30" width="23.8" height="36" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<rect x="376.2" y="30" width="11.9" height="36" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<rect x="388.1" y="30" width="11.9" height="36" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<text x="20" y="22" font-size="11" text-anchor="middle" style="fill:var(--mark)">0</text>
<text x="400" y="22" font-size="11" text-anchor="middle" style="fill:var(--mark)">1</text>
<text x="210" y="88" font-size="13" text-anchor="middle" style="fill:var(--good)">1/2 + 1/4 + 1/8 + … = 1</text>
<text x="210" y="106" font-size="12" text-anchor="middle" fill="currentColor">pehla term ÷ (1 − r) = (1/2) ÷ (1/2)</text>
</svg>
<figcaption>Lambai 1 ki patti: har term bachi hui jagah ka aadha bharta hai. Upar ke number = ab tak ka sum, jo 1 ke paas jaata hai par usse aage nahi.</figcaption>
</figure>

**Differentiated geometric:** $\sum_{n\ge0}x^n=\frac1{1-x}$ ko differentiate karo: $\sum_{n\ge1}nx^{n-1}=\frac{1}{(1-x)^2}$. Dono side $x$ se multiply:
$$\sum_{n\ge1}nx^n=\frac{x}{(1-x)^2}.$$
Example: $\sum\frac{n}{2^n}$, $x=\frac12$: $\frac{1/2}{1/4}=2$.

Dhyan do: start index dekho ($n=0$ ya $n=1$), aur $\frac{1}{(1-x)^2}$ vs $\frac{x}{(1-x)^2}$ me farak ($x$ se multiply kiya ya nahi).

### 11. Telescoping series
Jab term $\frac{1}{n(n+k)}$ jaisa ho, partial fractions se todo:
$$\frac{1}{n(n+k)}=\frac1k\left(\frac1n-\frac1{n+k}\right).$$
(Check: $\frac1n-\frac1{n+k}=\frac{k}{n(n+k)}$, isliye $\frac1k$ chahiye.) Ab pehle kuch terms likho; zyada tar cancel ho jaate hain, sirf shuru ke kuch "survivors" bachte hain.

<figure class="fig">
<svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg">
<text x="10" y="25" font-size="12" fill="currentColor">n</text>
<text x="10" y="55" font-size="12" fill="currentColor">+1/n</text>
<text x="10" y="90" font-size="12" fill="currentColor">−1/(n+2)</text>
<rect x="80" y="10" width="300" height="90" fill="none" style="stroke:var(--muted)"/>
<line x1="80" y1="35" x2="380" y2="35" style="stroke:var(--muted)"/>
<line x1="80" y1="68" x2="380" y2="68" style="stroke:var(--muted)"/>
<text x="105" y="27" font-size="12" fill="currentColor">1</text>
<text x="165" y="27" font-size="12" fill="currentColor">2</text>
<text x="225" y="27" font-size="12" fill="currentColor">3</text>
<text x="285" y="27" font-size="12" fill="currentColor">4</text>
<text x="345" y="27" font-size="12" fill="currentColor">5</text>
<text x="98" y="56" font-size="12" style="fill:var(--good)">+1</text>
<text x="155" y="56" font-size="12" style="fill:var(--good)">+1/2</text>
<text x="215" y="56" font-size="12" fill="currentColor">+1/3</text>
<text x="275" y="56" font-size="12" fill="currentColor">+1/4</text>
<text x="335" y="56" font-size="12" fill="currentColor">+1/5</text>
<text x="95" y="90" font-size="12" fill="currentColor">−1/3</text>
<text x="155" y="90" font-size="12" fill="currentColor">−1/4</text>
<text x="215" y="90" font-size="12" fill="currentColor">−1/5</text>
<text x="275" y="90" font-size="12" fill="currentColor">−1/6</text>
<text x="335" y="90" font-size="12" fill="currentColor">−1/7</text>
<line x1="120" y1="80" x2="212" y2="58" style="stroke:var(--bad)" stroke-width="1.5"/>
<line x1="180" y1="80" x2="272" y2="58" style="stroke:var(--bad)" stroke-width="1.5"/>
<line x1="240" y1="80" x2="332" y2="58" style="stroke:var(--bad)" stroke-width="1.5"/>
<text x="10" y="115" font-size="10" fill="currentColor">Har −1/m, do column baad wale +1/m ko kaat deta hai; sirf +1, +1/2 bachte.</text>
</svg>
<figcaption>Telescoping: Σ 1/(n(n+2)) = ½ Σ (1/n − 1/(n+2)). Red lines cancel hone wale pairs dikhati hain.</figcaption>
</figure>

$$\sum_{n\ge1}\frac{1}{n(n+2)}=\frac12\left(1+\frac12\right)=\frac34,\qquad \sum_{n\ge1}\frac{1}{n(n+1)}=1\cdot(1)=1.$$
Rule: gap $k$ ho to pehle $k$ positive terms bachte hain: $\frac1k\left(1+\frac12+\dots+\frac1k\right)$.

Dhyan do: $\frac12$ factor bhoolne se $\frac32$ aata hai (galat).

### 12. Series converge karti hai ya nahi
Infinite sum ek finite number tak pahunchta hai to **converge**, warna **diverge**.
- **n-th term test:** agar terms 0 ki taraf nahi jaate, to series diverge. Example: $\sum\frac{n}{n+1}$, terms $\to1$ → diverge.
- Lekin terms $\to0$ hona **kaafi nahi**: harmonic $\sum\frac1n$ diverge karti hai. Kyun: $\frac13+\frac14>\frac12$, $\frac15+\dots+\frac18>\frac12$, … aise infinite $\frac12$ ke groups ban jaate hain. (Partial sum lagbhag $\ln N$ jaisa badhta hai.)
- **p-series:** $\sum\frac1{n^p}$ converge iff $p>1$ (jaise $\sum\frac1{n^2}$ converge).
- **Geometric:** $|r|<1$ to converge.
- **Alternating series:** signs $+,-,+,-$ aur terms ka size ghatke 0 → converge. $\sum\frac{(-1)^{n+1}}{n}=1-\frac12+\frac13-\dots=\ln2$ (yahi $\ln(1+x)$ at $x=1$ hai).
- **Ratio test:** $\left|\frac{a_{n+1}}{a_n}\right|\to L<1$ → converge; $L>1$ → diverge. Example $\frac{n}{2^n}$: ratio $\frac{n+1}{2n}\to\frac12<1$ → converge.

<figure class="fig">
<svg viewBox="0 0 440 186" xmlns="http://www.w3.org/2000/svg">
<line x1="30" y1="150" x2="304" y2="150" style="stroke:var(--muted)"/>
<line x1="30" y1="150" x2="30" y2="6" style="stroke:var(--muted)"/>
<line x1="30" y1="96.4" x2="300" y2="96.4" style="stroke:var(--good)" stroke-dasharray="3 3"/>
<line x1="30" y1="127.4" x2="300" y2="127.4" style="stroke:var(--info)" stroke-dasharray="3 3"/>
<polyline points="38.7,117.4 47.4,101.2 56.1,90.3 64.8,82.2 73.5,75.7 82.3,70.2 91,65.6 99.7,61.5 108.4,57.9 117.1,54.6 125.8,51.7 134.5,49 143.2,46.5 151.9,44.1 160.6,42 169.4,39.9 178.1,38 186.8,36.2 195.5,34.5 204.2,32.9 212.9,31.3 221.6,29.8 230.3,28.4 239,27.1 247.7,25.8 256.5,24.5 265.2,23.3 273.9,22.1 282.6,21 291.3,19.9" fill="none" style="stroke:var(--bad)" stroke-width="2.2"/>
<polyline points="38.7,117.4 47.4,109.3 56.1,105.7 64.8,103.6 73.5,102.3 82.3,101.4 91,100.8 99.7,100.3 108.4,99.9 117.1,99.5 125.8,99.3 134.5,99 143.2,98.9 151.9,98.7 160.6,98.5 169.4,98.4 178.1,98.3 186.8,98.2 195.5,98.1 204.2,98 212.9,98 221.6,97.9 230.3,97.8 239,97.8 247.7,97.7 256.5,97.7 265.2,97.6 273.9,97.6 282.6,97.5 291.3,97.5" fill="none" style="stroke:var(--good)" stroke-width="2.2"/>
<polyline points="38.7,117.4 47.4,133.7 56.1,122.9 64.8,131 73.5,124.5 82.3,129.9 91,125.3 99.7,129.3 108.4,125.7 117.1,129 125.8,126 134.5,128.7 143.2,126.2 151.9,128.6 160.6,126.4 169.4,128.4 178.1,126.5 186.8,128.3 195.5,126.6 204.2,128.2 212.9,126.7 221.6,128.2 230.3,126.7 239,128.1 247.7,126.8 256.5,128 265.2,126.8 273.9,128 282.6,126.9 291.3,128" fill="none" style="stroke:var(--info)" stroke-width="1.6"/>
<line x1="27" y1="117.4" x2="30" y2="117.4" style="stroke:var(--muted)"/>
<text x="24" y="121.4" font-size="11" text-anchor="end" fill="currentColor">1</text>
<line x1="27" y1="84.9" x2="30" y2="84.9" style="stroke:var(--muted)"/>
<text x="24" y="88.9" font-size="11" text-anchor="end" fill="currentColor">2</text>
<line x1="27" y1="52.3" x2="30" y2="52.3" style="stroke:var(--muted)"/>
<text x="24" y="56.3" font-size="11" text-anchor="end" fill="currentColor">3</text>
<line x1="27" y1="19.8" x2="30" y2="19.8" style="stroke:var(--muted)"/>
<text x="24" y="23.8" font-size="11" text-anchor="end" fill="currentColor">4</text>
<text x="165" y="168" font-size="12" text-anchor="middle" fill="currentColor">N = kitne terms jode</text>
<text x="291.3" y="166" font-size="11" text-anchor="middle" fill="currentColor">30</text>
<text x="308" y="22" font-size="12" style="fill:var(--bad)">Σ 1/n:</text>
<text x="308" y="38" font-size="12" style="fill:var(--bad)">rukta nahi</text>
<text x="308" y="96" font-size="12" style="fill:var(--good)">Σ 1/n² → 1.64</text>
<text x="308" y="130" font-size="12" style="fill:var(--info)">+ − + − → ln 2</text>
</svg>
<figcaption>Pehle N terms ka sum: Σ 1/n dheere par hamesha badhta rehta hai (diverge). Σ 1/n² aur alternating 1 − 1/2 + 1/3 − … ek height par ruk jaate hain (converge).</figcaption>
</figure>

Dhyan do: "$n$ badh raha hai to diverge" — galat; neeche ka $2^n$ bahut tez badhta hai.

## Solved examples

**Example 1 (MSQ, easy):** Kaun se functions $x=0$ par differentiable hain?
(A) $|x^2-x|$ (B) $|x|\sin x$ (C) $\cos|x|$ (D) $|x|+x$

**Soch:** Har option me $|\cdot|$ hai → andar wale ka 0 par root simple hai ya nahi, ya directly dono side slope nikalo.

**Solution:**
1. (A) $g=x^2-x$, $g(0)=0$, $g'(0)=-1\ne0$ → simple root → kona. Check: $x<0$ par $g>0$, $f=x^2-x$, slope $\to-1$; $x>0$ (chhota) par $g<0$, $f=x-x^2$, slope $\to+1$. Not differentiable.
2. (B) $x>0$: $f=x\sin x$, $f'=\sin x+x\cos x\to0$. $x<0$: $f=-x\sin x$, $f'\to-0=0$. Dono 0 → differentiable.
3. (C) $\cos$ even hai, $\cos|x|=\cos x$ har jagah → differentiable ($f'(0)=0$).
4. (D) $x>0$: $2x$, slope 2; $x<0$: $0$, slope 0 → kona. Not differentiable.
5. **Answer: (B), (C).**

**Galti kahan hoti hai:** (A) ko "polynomial hai, smooth hoga" soch ke select karna — bahar ka $|\cdot|$ simple root par kona banata hai. Ya (B) ko "|x| hai to kona" soch ke chhodna — $\sin x$ se multiply hone par kona flat ho jaata hai (jaise $x|x|$).

**Example 2 (MCQ, medium):** $f(x)=\begin{cases}ax^2+1, & x\le2\\ bx-3, & x>2\end{cases}$ $x=2$ par differentiable hai. $(a,b)=$?
(A) $(1,4)$ (B) $(2,6)$ (C) $(0,2)$ (D) koi pair nahi

**Soch:** Joint par do unknowns → do equations: continuity aur slope match.

**Solution:**
1. Slope match: $\frac{d}{dx}(ax^2+1)=2ax$ → at 2: $4a$. Right: $b$. So $b=4a$.
2. Continuity: $4a+1=2b-3$.
3. $b=4a$ rakho: $4a+1=8a-3$ → $4a=4$ → $a=1$, $b=4$.
4. Check: left value $4+1=5$, right $8-3=5$ ✓; slopes $4=4$ ✓. **Answer (A).**

**Galti kahan hoti hai:** (B) aur (C) dono sirf continuity satisfy karte hain ($9=9$, $1=1$); slope check skip kiya to inme se koi bhi pick ho sakta hai.

**Example 3 (NAT, medium):** $f(x)=e^x\sin x$. $f'''(0)$ = ?

**Soch:** Teen baar product rule lambi hai. Maclaurin series multiply karo, $x^3$ ka coefficient $c_3$ lo, phir $f'''(0)=3!\,c_3$.

**Solution:**
1. $e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+\dots$, $\sin x=x-\frac{x^3}{6}+\dots$
2. $x^3$ ke pairs: $1\cdot(-\frac{x^3}{6})$ aur $\frac{x^2}{2}\cdot x$. ($x\cdot$ ($x^2$ term of $\sin$) $=0$, kyunki $\sin$ me $x^2$ nahi.)
3. $c_3=-\frac16+\frac12=\frac13$.
4. $f'''(0)=6\cdot\frac13=$ **2**.

**Galti kahan hoti hai:** $c_3=\frac13\approx0.33$ ko hi answer likh dena (coefficient ≠ derivative). Ya sirf $1\cdot(-\frac{x^3}{6})$ lekar $-1$ nikalna (pairs collect nahi kiye).

**Example 4 (NAT, medium):** $\sqrt{x}$ ka second-order Taylor polynomial $x=9$ ke around use karke $\sqrt{9.3}$ approximate karo (4 decimal).

**Soch:** "Second-order Taylor about 9" → $\sqrt{a^2+h}$ shortcut, $a=3$, $h=0.3$.

**Solution:**
1. $f(9)=3$, $f'(9)=\frac{1}{2\cdot3}=\frac16$, $f''(9)=-\frac{1}{4\cdot27}=-\frac1{108}$.
2. $P_2=3+\frac16(0.3)+\frac{1}{2!}\cdot\left(-\frac1{108}\right)(0.09)$.
3. $=3+0.05-0.000416\overline{6}=3.0495833\ldots$
4. **Answer ≈ 3.0496** (true $\sqrt{9.3}=3.04959$).

**Galti kahan hoti hai:** $\frac1{2!}$ bhool kar $0.09/108=0.000833$ ghatana → $3.0492$. Ya sirf first order → $3.05$.

**Example 5 (NAT, medium):** $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n(n+3)}$ = ? (3 decimal)

**Soch:** $\frac{1}{n(n+k)}$ form → telescoping, gap $k=3$.

**Solution:**
1. $\frac{1}{n(n+3)}=\frac13\left(\frac1n-\frac1{n+3}\right)$.
2. Terms: $(1-\frac14)+(\frac12-\frac15)+(\frac13-\frac16)+(\frac14-\frac17)+\dots$ — $-\frac14$ chauthe term ke $+\frac14$ se cancel, etc.
3. Survivors: $1+\frac12+\frac13=\frac{11}{6}$.
4. Sum $=\frac13\cdot\frac{11}{6}=\frac{11}{18}\approx$ **0.611**.

**Galti kahan hoti hai:** $\frac13$ bhoolna → $\frac{11}6\approx1.833$. Ya survivors me sirf $1$ lena → $\frac13$.

**Example 6 (MCQ, hard):** $\displaystyle\sum_{n=1}^{\infty}\frac{n+1}{3^n}=$ ?
(A) $\frac54$ (B) $\frac34$ (C) $\frac94$ (D) $\frac{11}{4}$

**Soch:** Numerator ko todo: $\sum\frac{n}{3^n}+\sum\frac{1}{3^n}$. Pehla differentiated geometric, doosra simple geometric (dono $n=1$ se).

**Solution:**
1. $\sum_{n\ge1}nx^n=\frac{x}{(1-x)^2}$, $x=\frac13$: $\frac{1/3}{4/9}=\frac34$.
2. $\sum_{n\ge1}(\frac13)^n=\frac{1/3}{2/3}=\frac12$.
3. Total $=\frac34+\frac12=\frac54$. **Answer (A).**

**Galti kahan hoti hai:** (B): "+1" wala part chhod diya. (C): doosre part ko $n=0$ se liya ($\frac{1}{1-1/3}=\frac32$) → $\frac34+\frac32$. (D): $\frac{1}{(1-x)^2}=\frac94$ use kiya ($x$ se multiply bhoole) → $\frac94+\frac12$.

## Confusions clear karo

**Q:** Continuous aur differentiable me farak kya hai?
**A:** Continuous = graph me koi gap/jump nahi (pen uthaye bina bana sakte ho). Differentiable = graph chikna hai, koi nukila kona nahi. Har differentiable function continuous hai, par $|x|$ continuous hokar bhi differentiable nahi.

**Q:** $|x|^3$ me bhi $|x|$ hai, to kona kyun nahi?
**A:** Kona tab banta hai jab andar wala function axis ko slope ke saath cross kare (simple root). $x^3$ ka 0 par slope 0 hai, isliye flip karne par bhi graph flat hi milta hai; derivative $3x|x|\to0$ dono taraf.

**Q:** Taylor coefficient se derivative kaise nikalta hai?
**A:** $c_n=\frac{f^{(n)}(a)}{n!}$, isliye $f^{(n)}(a)=n!\,c_n$. Example: $c_4=\frac12$ to $f^{(4)}(0)=24\cdot\frac12=12$.

**Q:** Taylor aur Maclaurin me kya farak hai?
**A:** Maclaurin bas Taylor hai jab $a=0$. Agar question "about $x=1$" bole to powers $(x-1)$ ki likhni hain, $x$ ki nahi.

**Q:** Geometric sum me $\frac1{1-r}$ kab aur $\frac r{1-r}$ kab?
**A:** Formula = (pehla term)/(1 − r). $n=0$ se pehla term $r^0=1$; $n=1$ se pehla term $r$; $n=2$ se $r^2$.

**Q:** Terms 0 ki taraf ja rahe hain, to sum finite hoga na?
**A:** Zaroori nahi. $\sum\frac1n$ ke terms 0 ki taraf jaate hain par sum infinite hai. Terms 0 na jaayein to diverge pakka; jaayein to aur test lagao.

**Q:** Do series ko multiply karte waqt kitne terms lene chahiye?
**A:** Jitni power chahiye usse tak hi. $x^4$ chahiye to dono series $x^4$ tak likho, aur har pair jiski powers ka jod 4 ho, add karo. Zero coefficients (jaise $\cos$ me odd powers) ko bhi dhyan me rakho.

**Q:** Kai $|\cdot|$ terms ka sum ho to non-differentiable points kaise gine?
**A:** Har term ke simple roots ki list banao aur union lo. Alag-alag points par kone ek doosre ko cancel nahi karte. (Same point par same kona $+$ aur $-$ me ho, jaise $|x|-|x|$, to cancel ho sakta hai — aisa case dikhe to directly slopes check karo.)

## Khud try karo

**1.** $f(x)=|x^2-9|+|x-1|+|(x-2)^2|+|x^3|$ kitne points par differentiable **nahi** hai?

<details><summary>Answer dekho</summary>

- $|x^2-9|$: simple roots $x=\pm3$ → 2 kone.
- $|x-1|$: $x=1$ → 1 kona.
- $|(x-2)^2|=(x-2)^2$ (double root, always $\ge0$) → koi kona nahi.
- $|x^3|$: triple root → smooth.

Total **3** points ($-3, 1, 3$).

</details>

**2.** $e^{-x^2}$ ki Maclaurin series me $x^4$ ka coefficient kya hai, aur $f^{(4)}(0)$ kya hai?

<details><summary>Answer dekho</summary>

$e^u=1+u+\frac{u^2}{2}+\dots$, $u=-x^2$: $1-x^2+\frac{x^4}{2}-\dots$
Coefficient $=\frac12$. $f^{(4)}(0)=4!\cdot\frac12=$ **12**.

</details>

**3.** $\displaystyle\sum_{n=2}^{\infty}\left(\frac13\right)^n$ = ?

<details><summary>Answer dekho</summary>

Pehla term ($n=2$) $=\frac19$. Sum $=\frac{1/9}{1-1/3}=\frac{1/9}{2/3}=\frac16\approx$ **0.1667**.

</details>

**4.** $f(x)=(x^2+1)^3$. $f'(1)$ = ?

<details><summary>Answer dekho</summary>

Chain rule: $f'=3(x^2+1)^2\cdot2x$. At $x=1$: $3\cdot4\cdot2=$ **24**.

</details>

**5. (MSQ)** Kaun si series converge karti hain?
(A) $\sum\frac1{n^2}$ (B) $\sum\frac{n}{2n+1}$ (C) $\sum\frac{(-1)^n}{\sqrt n}$ (D) $\sum\frac{2^n}{n!}$

<details><summary>Answer dekho</summary>

- (A) p-series, $p=2>1$ → converge (sum $\frac{\pi^2}{6}\approx1.645$).
- (B) terms $\to\frac12\ne0$ → diverge.
- (C) alternating, $\frac1{\sqrt n}$ ghatke 0 → converge.
- (D) ratio $\frac{2}{n+1}\to0<1$ → converge (sum $e^2-1$).

**Answer: (A), (C), (D).**

</details>

## Ek page me
- Differentiable ⇒ continuous; ulta galat ($|x|$, ReLU 0 par kona).
- Joint par differentiable: continuity **aur** $f'(a^-)=f'(a^+)$ — dono equations likho.
- $|g(x)|$ me kona sirf simple root par ($g(a)=0$, $g'(a)\ne0$); $x|x|$, $|x|^3$, $(\max(0,x))^2$ smooth hain; $\frac{d}{dx}x|x|=2|x|$.
- Product $u'v+uv'$; quotient $\frac{u'v-uv'}{v^2}$; chain = bahar ka derivative × andar ka derivative.
- $\frac{d^n}{dx^n}\frac1{1-x}\Big|_0=n!$.
- Taylor: $c_n=\frac{f^{(n)}(a)}{n!}$, isliye $f^{(n)}(a)=n!\,c_n$.
- Series yaad: $e^x,\ \sin x,\ \cos x,\ \ln(1+x),\ \frac1{1-x}$; substitute karo to andar ki power bhi ($e^{2x}$ → $\frac{2^n}{n!}$).
- About $a$ expand karo to powers $(x-a)$ ki; second order me $\frac1{2!}$; $\sqrt{a^2+h}\approx a+\frac h{2a}-\frac{h^2}{8a^3}$.
- Product of series: $x^n$ coefficient $=\sum a_kb_{n-k}$ (saare pairs).
- Geometric = (pehla term)/(1−r), $|r|<1$; $\sum_{n\ge1}nx^n=\frac{x}{(1-x)^2}$.
- Telescoping: $\frac1{n(n+k)}=\frac1k(\frac1n-\frac1{n+k})$; $\sum\frac1{n(n+1)}=1$, $\sum\frac1{n(n+2)}=\frac34$.
- Terms $\to0$ kaafi nahi: $\sum\frac1n$ diverge, $\sum\frac{(-1)^n}{n}$ converge; $\ln(1+x)$ series $x=1$ par $\ln2$.

Revision ke liye **Short note** tab dekho.
