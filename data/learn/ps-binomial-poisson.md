# Bernoulli, binomial and Poisson models

> **Time:** ~35 min · **Pehle aana chahiye:** Counting ($\binom nk$, "at least one" via complement), PMF aur $E[X]$, $\mathrm{Var}(X)$ · **Day:** 5

## Ye topic kyun?

Bahut saari real situations ek hi saanche (model) me fit hoti hain: "20 sawaal guess kiye, kitne sahi?" (binomial), "ek ghante me kitne calls?" (Poisson), "bina wapas daale kitne defective?" (hypergeometric). Model pehchan liya to formula seedha mil jaata hai. GATE DA me 1–2 mark ke sawaal aate hain: sahi model chuno, $\lambda$ nikalo, "at least / at most" ka sahi tail lo, ya mean/variance batao. Galtiyan zyaadatar tail ki direction aur rate ko interval se scale karne me hoti hain.

## Picture se samjho

Socho ek coin jiska heads (success) ka chance 0.4 hai, use 5 baar uchhalo. $X$ = kitni baar success. $X$ 0 se 5 tak kuch bhi ho sakta hai. Har value ki probability ka danda-chart:

<figure class="fig">
<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg">
<text x="190" y="18" text-anchor="middle" font-size="12" fill="currentColor">Binomial(5, 0.4)</text>
<line x1="20" y1="180" x2="360" y2="180" stroke="currentColor"/>
<rect x="35" y="149" width="30" height="31" style="fill:var(--muted)"/>
<rect x="90" y="76" width="30" height="104" style="fill:var(--muted)"/>
<rect x="145" y="42" width="30" height="138" style="fill:var(--mark)"/>
<rect x="200" y="88" width="30" height="92" style="fill:var(--mark)"/>
<rect x="255" y="149" width="30" height="31" style="fill:var(--mark)"/>
<rect x="310" y="176" width="30" height="4" style="fill:var(--mark)"/>
<text x="50" y="143" text-anchor="middle" font-size="10" fill="currentColor">0.078</text>
<text x="105" y="70" text-anchor="middle" font-size="10" fill="currentColor">0.259</text>
<text x="160" y="36" text-anchor="middle" font-size="10" fill="currentColor">0.346</text>
<text x="215" y="82" text-anchor="middle" font-size="10" fill="currentColor">0.230</text>
<text x="270" y="143" text-anchor="middle" font-size="10" fill="currentColor">0.077</text>
<text x="325" y="170" text-anchor="middle" font-size="10" fill="currentColor">0.010</text>
<text x="50" y="196" text-anchor="middle" font-size="12" fill="currentColor">0</text>
<text x="105" y="196" text-anchor="middle" font-size="12" fill="currentColor">1</text>
<text x="160" y="196" text-anchor="middle" font-size="12" fill="currentColor">2</text>
<text x="215" y="196" text-anchor="middle" font-size="12" fill="currentColor">3</text>
<text x="270" y="196" text-anchor="middle" font-size="12" fill="currentColor">4</text>
<text x="325" y="196" text-anchor="middle" font-size="12" fill="currentColor">5</text>
<text x="190" y="220" text-anchor="middle" font-size="12" fill="currentColor">P(X ≥ 2) = 1 − P(0) − P(1) ≈ 0.663</text>
</svg>
<figcaption>Gehre dande X ≥ 2 hain. Unhe jodne ki jagah, halke do dande (0 aur 1) 1 me se ghatao.</figcaption>
</figure>

Dhyan do: "at least 2" ke chaar dande hain, par complement me sirf do. Isliye $P(X\ge2)=1-P(X\le1)$ — complement **1 par** rukta hai, 2 par nahi. Chart ka peak $np=2$ ke paas hai, jo mean hai.

Ab Poisson ki picture. Calls ek ghante me average 9 aate hain, par bilkul random waqt par. Ghante ko teen 20-minute ke tukdon me baanto:

<figure class="fig">
<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg">
<line x1="20" y1="70" x2="380" y2="70" stroke="currentColor" stroke-width="2"/>
<line x1="140" y1="30" x2="140" y2="80" stroke="currentColor" stroke-dasharray="4 3"/>
<line x1="260" y1="30" x2="260" y2="80" stroke="currentColor" stroke-dasharray="4 3"/>
<circle cx="50" cy="70" r="5" style="fill:var(--info)"/>
<circle cx="104" cy="70" r="5" style="fill:var(--info)"/>
<circle cx="158" cy="70" r="5" style="fill:var(--info)"/>
<circle cx="182" cy="70" r="5" style="fill:var(--info)"/>
<circle cx="206" cy="70" r="5" style="fill:var(--info)"/>
<circle cx="248" cy="70" r="5" style="fill:var(--info)"/>
<circle cx="290" cy="70" r="5" style="fill:var(--info)"/>
<circle cx="332" cy="70" r="5" style="fill:var(--info)"/>
<circle cx="362" cy="70" r="5" style="fill:var(--info)"/>
<text x="80" y="45" text-anchor="middle" font-size="11" fill="currentColor">2 calls</text>
<text x="200" y="45" text-anchor="middle" font-size="11" fill="currentColor">4 calls</text>
<text x="320" y="45" text-anchor="middle" font-size="11" fill="currentColor">3 calls</text>
<text x="20" y="92" text-anchor="middle" font-size="10" fill="currentColor">0</text>
<text x="140" y="92" text-anchor="middle" font-size="10" fill="currentColor">20</text>
<text x="260" y="92" text-anchor="middle" font-size="10" fill="currentColor">40</text>
<text x="372" y="92" text-anchor="middle" font-size="10" fill="currentColor">60 min</text>
<text x="200" y="125" text-anchor="middle" font-size="11" fill="currentColor">rate 9 per hour → 20-min window: λ = 9 × 20/60 = 3</text>
</svg>
<figcaption>Har window me calls ki ginti random hai (2, 4, 3, …), par average λ = rate × window ki lambai.</figcaption>
</figure>

Har 20-minute window me ginti badalti hai, par average 3 hai. Poisson ka $\lambda$ hamesha "is interval me average kitne" hota hai — isliye rate ko interval ki lambai se guna karna padta hai (units match karke).

## Concept step-by-step

### 1. Bernoulli: ek trial

**Bernoulli trial** = ek experiment jiske do hi result hain: success (1) ya failure (0). $P(X=1)=p$, $P(X=0)=1-p=q$.

- $E[X]=1\cdot p+0\cdot q=p$.
- $E[X^2]=1^2p+0^2q=p$, to $\mathrm{Var}(X)=p-p^2=p(1-p)$.

Example: fair die par six = success. $p=1/6$, mean $1/6$, variance $\frac16\cdot\frac56=\frac5{36}$.

<figure class="fig">
<svg viewBox="0 0 400 142" xmlns="http://www.w3.org/2000/svg">
<text x="100" y="16" text-anchor="middle" font-size="12" fill="currentColor">Bernoulli(p = 1/6)</text>
<line x1="24" y1="112" x2="176" y2="112" stroke="currentColor"/>
<rect x="45" y="45.3" width="40" height="66.7" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="115" y="98.7" width="40" height="13.3" style="fill:var(--mark);stroke:var(--mark)"/>
<text x="65" y="40.3" text-anchor="middle" font-size="11" fill="currentColor">5/6</text>
<text x="135" y="93.7" text-anchor="middle" font-size="11" fill="currentColor">1/6</text>
<text x="65" y="127" text-anchor="middle" font-size="11" fill="currentColor">0 (fail)</text>
<text x="135" y="127" text-anchor="middle" font-size="11" fill="currentColor">1 (six)</text>
<text x="305" y="16" text-anchor="middle" font-size="12" fill="currentColor">Var = p(1 − p)</text>
<line x1="222" y1="112" x2="386" y2="112" stroke="currentColor"/>
<polyline points="230,112 235,103 240,94.6 245,86.8 250,79.6 255,73.1 260,67.2 265,61.9 270,57.2 275,53.2 280,49.8 285,47 290,44.8 295,43.2 300,42.3 305,42 310,42.3 315,43.2 320,44.8 325,47 330,49.8 335,53.2 340,57.2 345,61.9 350,67.2 355,73.1 360,79.6 365,86.8 370,94.6 375,103 380,112" style="fill:none;stroke:var(--info)" stroke-width="2"/>
<circle cx="305" cy="42" r="3" style="fill:var(--info);stroke:var(--info)"/>
<text x="305" y="35" text-anchor="middle" font-size="11" fill="currentColor">0.25</text>
<line x1="255" y1="73.1" x2="255" y2="112" style="stroke:var(--mark)" stroke-dasharray="3 3"/>
<circle cx="255" cy="73.1" r="3" style="fill:var(--mark);stroke:var(--mark)"/>
<text x="263" y="87.1" font-size="11" style="fill:var(--mark)">5/36</text>
<text x="230" y="127" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="255" y="127" text-anchor="middle" font-size="11" style="fill:var(--mark)">1/6</text>
<text x="305" y="127" text-anchor="middle" font-size="11" fill="currentColor">0.5</text>
<text x="380" y="127" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<text x="342.5" y="127" text-anchor="middle" font-size="11" fill="currentColor">p →</text>
</svg>
<figcaption>Ek trial, do hi result: six (1) ka chance 1/6, baaki 5/6. Variance p(1 − p) sabse bada p = 0.5 par hota hai (0.25).</figcaption>
</figure>

Dhyan do: variance $p(1-p)$ sabse bada $p=0.5$ par hota hai (0.25); $p$ 0 ya 1 ke paas ho to result lagbhag pakka, variance chhota.

### 2. Binomial: $n$ trials me kitne success

**Binomial($n,p$)** tab, jab chaaron shartein hon:
1. trials ki ginti $n$ **pehle se fixed**,
2. trials **independent**,
3. har trial me sirf success/failure,
4. success ka chance $p$ har trial me **same**.

$X$ = successes ki ginti. Formula:

$$P(X=k)=\binom nk p^k(1-p)^{n-k},\quad k=0,1,\dots,n.$$

**Kyun?** Ek specific sequence lo jisme $k$ success aur $n-k$ failure hain (jaise SSFFF). Independence se uska chance $p^k q^{n-k}$. Aise kitne sequences? $n$ positions me se success ki $k$ jagah chunni hain: $\binom nk$. Sab sequences disjoint hain, to jod do.

Example: Binomial(5, 0.4), $P(X=2)=\binom52(0.4)^2(0.6)^3=10\times0.16\times0.216=0.3456$.

<figure class="fig">
<svg viewBox="0 0 400 112" xmlns="http://www.w3.org/2000/svg">
<text x="200" y="16" text-anchor="middle" font-size="12" fill="currentColor">5 trials me 2 success: 10 alag orders</text>
<path d="M16,28h12v12h-12ZM29,28h12v12h-12ZM92,28h12v12h-12ZM118,28h12v12h-12ZM168,28h12v12h-12ZM207,28h12v12h-12ZM244,28h12v12h-12ZM296,28h12v12h-12ZM333,28h12v12h-12ZM346,28h12v12h-12ZM29,50h12v12h-12ZM55,50h12v12h-12ZM105,50h12v12h-12ZM144,50h12v12h-12ZM194,50h12v12h-12ZM207,50h12v12h-12ZM270,50h12v12h-12ZM296,50h12v12h-12ZM359,50h12v12h-12ZM372,50h12v12h-12Z" style="fill:var(--mark);stroke:var(--mark)"/>
<path d="M16,28h12v12h-12ZM29,28h12v12h-12ZM42,28h12v12h-12ZM55,28h12v12h-12ZM68,28h12v12h-12ZM92,28h12v12h-12ZM105,28h12v12h-12ZM118,28h12v12h-12ZM131,28h12v12h-12ZM144,28h12v12h-12ZM168,28h12v12h-12ZM181,28h12v12h-12ZM194,28h12v12h-12ZM207,28h12v12h-12ZM220,28h12v12h-12ZM244,28h12v12h-12ZM257,28h12v12h-12ZM270,28h12v12h-12ZM283,28h12v12h-12ZM296,28h12v12h-12ZM320,28h12v12h-12ZM333,28h12v12h-12ZM346,28h12v12h-12ZM359,28h12v12h-12ZM372,28h12v12h-12ZM16,50h12v12h-12ZM29,50h12v12h-12ZM42,50h12v12h-12ZM55,50h12v12h-12ZM68,50h12v12h-12ZM92,50h12v12h-12ZM105,50h12v12h-12ZM118,50h12v12h-12ZM131,50h12v12h-12ZM144,50h12v12h-12ZM168,50h12v12h-12ZM181,50h12v12h-12ZM194,50h12v12h-12ZM207,50h12v12h-12ZM220,50h12v12h-12ZM244,50h12v12h-12ZM257,50h12v12h-12ZM270,50h12v12h-12ZM283,50h12v12h-12ZM296,50h12v12h-12ZM320,50h12v12h-12ZM333,50h12v12h-12ZM346,50h12v12h-12ZM359,50h12v12h-12ZM372,50h12v12h-12Z" style="fill:none;stroke:currentColor"/>
<text x="200" y="84" text-anchor="middle" font-size="12" fill="currentColor">har order: 0.4² × 0.6³ = 0.03456</text>
<text x="200" y="104" text-anchor="middle" font-size="12" style="fill:var(--mark)">P(X = 2) = 10 × 0.03456 = 0.3456</text>
</svg>
<figcaption>Bhara dabba = success, khali = fail. Har order ka chance same hai; kul C(5,2) = 10 orders hain, isliye 10 se guna.</figcaption>
</figure>

Dhyan do: $\binom nk$ bhoolna common hai — wo sirf ek order (SSFFF) ka chance hai, saare orders ka nahi.

### 3. Binomial ka mean aur variance

$X$ ko $n$ Bernoullis ka sum socho: $X=X_1+\dots+X_n$ (har $X_i$ = trial $i$ success hua to 1).
- Expectation sum me baant jaati hai: $E[X]=p+p+\dots+p=np$.
- Independent variables ke variance bhi judte hain: $\mathrm{Var}(X)=np(1-p)=npq$.

Example: 20 MCQ, har ek me 5 options, sab guess. $X\sim$ Binomial(20, 0.2). Expected sahi $=20\times0.2=4$, variance $=20\times0.2\times0.8=3.2$.

<figure class="fig">
<svg viewBox="0 0 400 168" xmlns="http://www.w3.org/2000/svg">
<line x1="24" y1="128" x2="372" y2="128" stroke="currentColor"/>
<rect x="30" y="123.2" width="18" height="4.8" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="56" y="104.2" width="18" height="23.8" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="82" y="71.5" width="18" height="56.5" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="108" y="43.3" width="18" height="84.7" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="134" y="38" width="18" height="90" style="fill:var(--mark);stroke:var(--mark)"/>
<rect x="160" y="56" width="18" height="72" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="186" y="83" width="18" height="45" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="212" y="105.5" width="18" height="22.5" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="238" y="118.9" width="18" height="9.1" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="264" y="125" width="18" height="3" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="290" y="127.2" width="18" height="0.8" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="316" y="127.8" width="18" height="0.6" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="342" y="128" width="18" height="0.6" style="fill:var(--muted);stroke:var(--muted)"/>
<text x="39" y="142" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="91" y="142" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<text x="143" y="142" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="195" y="142" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="247" y="142" text-anchor="middle" font-size="11" fill="currentColor">8</text>
<text x="299" y="142" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<text x="351" y="142" text-anchor="middle" font-size="11" fill="currentColor">12</text>
<text x="392" y="24" text-anchor="end" font-size="12" fill="currentColor">Binomial(20, 0.2)</text>
<text x="392" y="42" text-anchor="end" font-size="12" style="fill:var(--mark)">mean np = 20 × 0.2 = 4</text>
<text x="392" y="60" text-anchor="end" font-size="12" fill="currentColor">var npq = 4 × 0.8 = 3.2</text>
<line x1="96.5" y1="154" x2="189.5" y2="154" style="stroke:var(--info)" stroke-width="1.5"/>
<path d="M189.5,154L183.5,157L183.5,151ZM96.5,154L102.5,151L102.5,157Z" style="fill:var(--info);stroke:var(--info)"/>
<text x="197.5" y="158" font-size="11" style="fill:var(--info)">SD = √3.2 ≈ 1.79</text>
</svg>
<figcaption>20 guesses me sahi jawab: chart ka centre np = 4 par hai; variance npq = 3.2 batata hai chart kitna phaila hai.</figcaption>
</figure>

Dhyan do: "expected number" poochha hai to sirf $np$ — poora PMF lagane ki zaroorat nahi. "Probability of exactly $k$" poochha hai to poora PMF chahiye.

### 4. Shabdon se event: tail ki direction

Calculate karne se **pehle** event ko symbols me likho:

| Shabd | Event | Kaise nikaalo |
|---|---|---|
| at most $k$ / no more than $k$ | $X\le k$ | $P(0)+\dots+P(k)$ |
| fewer than $k$ / less than $k$ | $X\le k-1$ | $P(0)+\dots+P(k-1)$ |
| at least $k$ / no fewer than $k$ | $X\ge k$ | $1-P(X\le k-1)$ |
| more than $k$ | $X\ge k+1$ | $1-P(X\le k)$ |

<figure class="fig">
<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg">
<rect x="210" y="6" width="28" height="116" style="fill:var(--mark);fill-opacity:0.12;stroke:var(--mark)"/>
<text x="152" y="20" text-anchor="middle" font-size="12" fill="currentColor">0</text>
<text x="188" y="20" text-anchor="middle" font-size="12" fill="currentColor">1</text>
<text x="224" y="20" text-anchor="middle" font-size="12" fill="currentColor">2</text>
<text x="260" y="20" text-anchor="middle" font-size="12" fill="currentColor">3</text>
<text x="296" y="20" text-anchor="middle" font-size="12" fill="currentColor">4</text>
<text x="332" y="20" text-anchor="middle" font-size="12" fill="currentColor">5</text>
<line x1="152" y1="40" x2="333" y2="40" style="stroke:var(--muted);stroke-opacity:0.35" stroke-width="10" stroke-dasharray="0.1 35.9" stroke-linecap="round"/>
<line x1="152" y1="40" x2="225" y2="40" style="stroke:var(--info)" stroke-width="10" stroke-dasharray="0.1 35.9" stroke-linecap="round"/>
<text x="128" y="44" text-anchor="end" font-size="12" fill="currentColor">at most 2</text>
<text x="352" y="44" font-size="12" style="fill:var(--info)">X ≤ 2</text>
<line x1="152" y1="64" x2="333" y2="64" style="stroke:var(--muted);stroke-opacity:0.35" stroke-width="10" stroke-dasharray="0.1 35.9" stroke-linecap="round"/>
<line x1="152" y1="64" x2="189" y2="64" style="stroke:var(--info)" stroke-width="10" stroke-dasharray="0.1 35.9" stroke-linecap="round"/>
<text x="128" y="68" text-anchor="end" font-size="12" fill="currentColor">fewer than 2</text>
<text x="352" y="68" font-size="12" style="fill:var(--info)">X ≤ 1</text>
<line x1="152" y1="88" x2="333" y2="88" style="stroke:var(--muted);stroke-opacity:0.35" stroke-width="10" stroke-dasharray="0.1 35.9" stroke-linecap="round"/>
<line x1="224" y1="88" x2="333" y2="88" style="stroke:var(--mark)" stroke-width="10" stroke-dasharray="0.1 35.9" stroke-linecap="round"/>
<text x="128" y="92" text-anchor="end" font-size="12" fill="currentColor">at least 2</text>
<text x="352" y="92" font-size="12" style="fill:var(--mark)">X ≥ 2</text>
<line x1="152" y1="112" x2="333" y2="112" style="stroke:var(--muted);stroke-opacity:0.35" stroke-width="10" stroke-dasharray="0.1 35.9" stroke-linecap="round"/>
<line x1="260" y1="112" x2="333" y2="112" style="stroke:var(--mark)" stroke-width="10" stroke-dasharray="0.1 35.9" stroke-linecap="round"/>
<text x="128" y="116" text-anchor="end" font-size="12" fill="currentColor">more than 2</text>
<text x="352" y="116" font-size="12" style="fill:var(--mark)">X ≥ 3</text>
<text x="210" y="142" text-anchor="middle" font-size="12" fill="currentColor">P(X ≥ 2) = 1 − P(X ≤ 1), 1 − P(X ≤ 2) nahi</text>
</svg>
<figcaption>k = 2 par chaaron phrases: rangeen gole event me shamil hain. At least 2 ka ulta fewer than 2 hai, yani X ≤ 1 — complement 1 par rukta hai.</figcaption>
</figure>

**Complement kyun $k-1$ par rukta hai?** $X\ge k$ ka ulta "$X$, $k$ se chhota" hai, yani $X\le k-1$. $k$ khud "at least $k$" me shamil hai, complement me nahi.

Example: Binomial(5, 0.4), $P(X\ge2)=1-[P(0)+P(1)]=1-[0.07776+0.2592]=0.66304$.

Dhyan do: $P(X\ge3)=1-P(X\le2)$; $1-P(X\le3)$ likhne se $P(X=3)$ dono jagah se gayab ho jaata hai.

### 5. Poisson: rate par hone wali ginti

Jab events ek **constant average rate** par, ek-doosre se independent, kisi interval (time, length, area, pages) me hote hain, aur upar koi fixed $n$ nahi hai — tab ginti $X\sim$ Poisson($\lambda$):

$$P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!},\quad k=0,1,2,\dots$$

$\lambda$ = us interval me average ginti. Khaas baat: **mean = variance = $\lambda$**.

Kaam ke shortcuts:
- $P(X=0)=e^{-\lambda}$ (kyunki $\lambda^0/0!=1$).
- $P(X\le1)=e^{-\lambda}(1+\lambda)$.
- $P(X\ge1)=1-e^{-\lambda}$.

Example: $\lambda=3$: $P(0)=e^{-3}\approx0.0498$, $P(X\le1)=4e^{-3}\approx0.1991$, $P(X=2)=e^{-3}\cdot9/2\approx0.2240$.

<figure class="fig">
<svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg">
<line x1="24" y1="128" x2="372" y2="128" stroke="currentColor"/>
<rect x="30" y="108.4" width="24" height="19.6" style="fill:var(--mark);stroke:var(--mark)"/>
<rect x="64" y="69.3" width="24" height="58.7" style="fill:var(--mark);stroke:var(--mark)"/>
<rect x="98" y="40" width="24" height="88" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="132" y="40" width="24" height="88" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="166" y="62" width="24" height="66" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="200" y="88.4" width="24" height="39.6" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="234" y="108.2" width="24" height="19.8" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="268" y="119.5" width="24" height="8.5" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="302" y="124.8" width="24" height="3.2" style="fill:var(--muted);stroke:var(--muted)"/>
<rect x="336" y="126.9" width="24" height="1.1" style="fill:var(--muted);stroke:var(--muted)"/>
<text x="42" y="142" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="76" y="142" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<text x="110" y="142" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<text x="144" y="142" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<text x="178" y="142" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="212" y="142" text-anchor="middle" font-size="11" fill="currentColor">5</text>
<text x="246" y="142" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="280" y="142" text-anchor="middle" font-size="11" fill="currentColor">7</text>
<text x="314" y="142" text-anchor="middle" font-size="11" fill="currentColor">8</text>
<text x="348" y="142" text-anchor="middle" font-size="11" fill="currentColor">9</text>
<text x="42" y="103.4" text-anchor="middle" font-size="11" fill="currentColor">0.0498</text>
<text x="110" y="35" text-anchor="middle" font-size="11" fill="currentColor">0.2240</text>
<text x="392" y="22" text-anchor="end" font-size="12" fill="currentColor">Poisson(λ = 3)</text>
<text x="392" y="40" text-anchor="end" font-size="12" fill="currentColor">mean = variance = 3</text>
<path d="M30,147v5H88v-5" style="fill:none;stroke:var(--mark)" stroke-width="1.5"/>
<text x="30" y="166" font-size="12" style="fill:var(--mark)">P(X ≤ 1) = 4e^(−3) ≈ 0.1991</text>
</svg>
<figcaption>Poisson(3) ka chart: peak λ = 3 ke paas. Gehre do dande (0 aur 1) milkar P(X ≤ 1) = 0.1991 dete hain.</figcaption>
</figure>

Dhyan do: $k!$ mat bhoolo. $P(X=2)=e^{-\lambda}\lambda^2/2$, sirf $e^{-\lambda}\lambda^2$ nahi.

### 6. $\lambda$ = rate × interval

Rate aur interval ki units same karo, phir guna karo.

Example: 9 calls/hour, 20 minute me: $\lambda=9\times\frac{20}{60}=3$. Typos 0.4 per page, 5 pages: $\lambda=2$.

<figure class="fig">
<svg viewBox="0 0 400 132" xmlns="http://www.w3.org/2000/svg">
<rect x="30" y="34" width="300" height="16" style="fill:none;stroke:currentColor"/>
<rect x="30" y="34" width="100" height="16" style="fill:var(--mark);fill-opacity:0.35;stroke:var(--mark)"/>
<text x="80" y="26" text-anchor="middle" font-size="12" style="fill:var(--mark)">λ = 9 × 20/60 = 3</text>
<text x="250" y="26" text-anchor="middle" font-size="12" fill="currentColor">1 hour: average 9</text>
<text x="30" y="64" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="130" y="64" text-anchor="middle" font-size="11" fill="currentColor">20 min</text>
<text x="330" y="64" text-anchor="middle" font-size="11" fill="currentColor">60 min</text>
<rect x="30" y="92" width="36" height="30" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<text x="48" y="112" text-anchor="middle" font-size="11" fill="currentColor">0.4</text>
<rect x="76" y="92" width="36" height="30" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<text x="94" y="112" text-anchor="middle" font-size="11" fill="currentColor">0.4</text>
<rect x="122" y="92" width="36" height="30" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<text x="140" y="112" text-anchor="middle" font-size="11" fill="currentColor">0.4</text>
<rect x="168" y="92" width="36" height="30" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<text x="186" y="112" text-anchor="middle" font-size="11" fill="currentColor">0.4</text>
<rect x="214" y="92" width="36" height="30" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/>
<text x="232" y="112" text-anchor="middle" font-size="11" fill="currentColor">0.4</text>
<text x="30" y="86" font-size="11" fill="currentColor">5 pages, har page 0.4 typos</text>
<text x="266" y="112" font-size="12" style="fill:var(--info)">λ = 0.4 × 5 = 2</text>
</svg>
<figcaption>Interval ghante ka ek-tihai hai to average bhi ek-tihai: 9 → 3. Pages me bhi wahi: 0.4 per page × 5 pages = 2.</figcaption>
</figure>

Kyun chalta hai? Agar 1 ghante me average 9 aur rate constant hai, to ghante ke ek-tihai me average bhi ek-tihai, yani 3.

Dhyan do: interval badla to $\lambda$ badlega. "6 per hour, 20 minute" ke liye $\lambda=6$ lena (scale na karna) sabse common galti hai.

### 7. Binomial → Poisson approximation

Jab $n$ bahut bada aur $p$ bahut chhota ho (jaise $n\ge50$, $p\le0.05$), Binomial($n,p$) ≈ Poisson($\lambda=np$).

**Kyun?** $P(X=0)=(1-p)^n=\left(1-\frac{\lambda}{n}\right)^n\to e^{-\lambda}$ jab $n$ bada ho (ye $e$ ki standard limit hai). Baaki terms bhi isi tarah Poisson ban jaate hain. Aur variance $np(1-p)\approx np=\lambda$ kyunki $1-p\approx1$.

Example: 600 items, har ek independently 0.005 chance se defective. $\lambda=600\times0.005=3$. $P(\text{koi defective nahi})\approx e^{-3}\approx0.0498$. Exact binomial: $0.995^{600}\approx0.0494$. Bahut kareeb.

<figure class="fig">
<svg viewBox="0 0 400 162" xmlns="http://www.w3.org/2000/svg">
<line x1="24" y1="124" x2="372" y2="124" stroke="currentColor"/>
<rect x="34" y="104.6" width="13" height="19.4" style="fill:var(--info);stroke:var(--info)"/>
<rect x="49" y="104.5" width="13" height="19.5" style="fill:var(--mark);stroke:var(--mark)"/>
<text x="48" y="138" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<rect x="76" y="65.6" width="13" height="58.4" style="fill:var(--info);stroke:var(--info)"/>
<rect x="91" y="65.5" width="13" height="58.5" style="fill:var(--mark);stroke:var(--mark)"/>
<text x="90" y="138" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<rect x="118" y="36.1" width="13" height="87.9" style="fill:var(--info);stroke:var(--info)"/>
<rect x="133" y="36.2" width="13" height="87.8" style="fill:var(--mark);stroke:var(--mark)"/>
<text x="132" y="138" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<rect x="160" y="36" width="13" height="88" style="fill:var(--info);stroke:var(--info)"/>
<rect x="175" y="36.2" width="13" height="87.8" style="fill:var(--mark);stroke:var(--mark)"/>
<text x="174" y="138" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<rect x="202" y="58" width="13" height="66" style="fill:var(--info);stroke:var(--info)"/>
<rect x="217" y="58.2" width="13" height="65.8" style="fill:var(--mark);stroke:var(--mark)"/>
<text x="216" y="138" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<rect x="244" y="84.5" width="13" height="39.5" style="fill:var(--info);stroke:var(--info)"/>
<rect x="259" y="84.5" width="13" height="39.5" style="fill:var(--mark);stroke:var(--mark)"/>
<text x="258" y="138" text-anchor="middle" font-size="11" fill="currentColor">5</text>
<rect x="286" y="104.3" width="13" height="19.7" style="fill:var(--info);stroke:var(--info)"/>
<rect x="301" y="104.2" width="13" height="19.8" style="fill:var(--mark);stroke:var(--mark)"/>
<text x="300" y="138" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<rect x="328" y="115.6" width="13" height="8.4" style="fill:var(--info);stroke:var(--info)"/>
<rect x="343" y="115.5" width="13" height="8.5" style="fill:var(--mark);stroke:var(--mark)"/>
<text x="342" y="138" text-anchor="middle" font-size="11" fill="currentColor">7</text>
<rect x="218" y="12" width="10" height="10" style="fill:var(--info);stroke:var(--info)"/>
<text x="234" y="22" font-size="11" fill="currentColor">Binomial(600, 0.005)</text>
<rect x="218" y="30" width="10" height="10" style="fill:var(--mark);stroke:var(--mark)"/>
<text x="234" y="40" font-size="11" fill="currentColor">Poisson(3)</text>
<text x="200" y="156" text-anchor="middle" font-size="12" fill="currentColor">P(0): exact 0.0494, Poisson e^(−3) ≈ 0.0498</text>
</svg>
<figcaption>n bada, p chhota: Binomial(600, 0.005) aur Poisson(np = 3) ke dande lagbhag barabar hain.</figcaption>
</figure>

Dhyan do: approximation me $\lambda=np$ lo, $n$ ya $p$ akela nahi.

### 8. Independent Poissons judte hain

Agar $X\sim$ Poisson($\lambda_1$) aur $Y\sim$ Poisson($\lambda_2$) independent hain, to $X+Y\sim$ Poisson($\lambda_1+\lambda_2$). Soch: do alag darwazon se log aa rahe hain, 2/min aur 3/min; kul milakar 5/min.

<figure class="fig">
<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg">
<line x1="130" y1="28" x2="390" y2="28" stroke="currentColor"/>
<text x="8" y="32" font-size="12" style="fill:var(--info)">Gate A: 2/min</text>
<line x1="130" y1="62" x2="390" y2="62" stroke="currentColor"/>
<text x="8" y="66" font-size="12" style="fill:var(--good)">Gate B: 3/min</text>
<line x1="130" y1="106" x2="390" y2="106" stroke="currentColor"/>
<text x="8" y="110" font-size="12" fill="currentColor">Kul: 5/min</text>
<line x1="187.2" y1="28" x2="187.2" y2="106" style="stroke:var(--info)" stroke-dasharray="3 3"/>
<circle cx="187.2" cy="28" r="5" style="fill:var(--info);stroke:var(--info)"/>
<circle cx="187.2" cy="106" r="5" style="fill:var(--info);stroke:var(--info)"/>
<line x1="314.6" y1="28" x2="314.6" y2="106" style="stroke:var(--info)" stroke-dasharray="3 3"/>
<circle cx="314.6" cy="28" r="5" style="fill:var(--info);stroke:var(--info)"/>
<circle cx="314.6" cy="106" r="5" style="fill:var(--info);stroke:var(--info)"/>
<line x1="156" y1="62" x2="156" y2="106" style="stroke:var(--good)" stroke-dasharray="3 3"/>
<circle cx="156" cy="62" r="5" style="fill:var(--good);stroke:var(--good)"/>
<circle cx="156" cy="106" r="5" style="fill:var(--good);stroke:var(--good)"/>
<line x1="247" y1="62" x2="247" y2="106" style="stroke:var(--good)" stroke-dasharray="3 3"/>
<circle cx="247" cy="62" r="5" style="fill:var(--good);stroke:var(--good)"/>
<circle cx="247" cy="106" r="5" style="fill:var(--good);stroke:var(--good)"/>
<line x1="353.6" y1="62" x2="353.6" y2="106" style="stroke:var(--good)" stroke-dasharray="3 3"/>
<circle cx="353.6" cy="62" r="5" style="fill:var(--good);stroke:var(--good)"/>
<circle cx="353.6" cy="106" r="5" style="fill:var(--good);stroke:var(--good)"/>
<text x="130" y="124" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="390" y="124" text-anchor="middle" font-size="11" fill="currentColor">1 min</text>
<text x="210" y="143" text-anchor="middle" font-size="12" fill="currentColor">P(1 min me koi nahi) = e^(−5) ≈ 0.0067</text>
</svg>
<figcaption>Do darwazon ke log ek hi line me mil gaye: rates judte hain, 2 + 3 = 5 per minute.</figcaption>
</figure>

Example: total 1 minute me koi nahi aaya: $e^{-5}\approx0.0067$.

Dhyan do: ye sirf **independent** Poissons ke liye. Aur rates jodte hain, probabilities nahi.

### 9. Model kaise chunein

| Situation | Model | Mean |
|---|---|---|
| fixed $n$ independent trials, same $p$, count successes | Binomial($n,p$) | $np$ |
| rate over time/space, koi fixed $n$ nahi | Poisson($\lambda$) | $\lambda$ |
| finite lot se bina replacement, count special | Hypergeometric($N,K,n$) | $nK/N$ |
| pehla success aane tak kitne trials | Geometric($p$) | $1/p$ |

<figure class="fig">
<svg viewBox="0 0 460 146" xmlns="http://www.w3.org/2000/svg">
<path d="M27,16h12v12h-12ZM57,16h12v12h-12Z" style="fill:var(--mark);stroke:var(--mark)"/>
<path d="M12,16h12v12h-12ZM27,16h12v12h-12ZM42,16h12v12h-12ZM57,16h12v12h-12ZM72,16h12v12h-12Z" style="fill:none;stroke:currentColor"/>
<line x1="12" y1="56" x2="86" y2="56" stroke="currentColor"/>
<line x1="18" y1="56" x2="86" y2="56" style="stroke:var(--info)" stroke-width="8" stroke-dasharray="0.1 13.9 0.1 27.9 0.1 8.9 0.1 99" stroke-linecap="round"/>
<rect x="12" y="78" width="44" height="24" style="fill:none;stroke:currentColor"/>
<line x1="20" y1="85" x2="50" y2="85" style="stroke:var(--muted)" stroke-width="7" stroke-dasharray="0.1 9.9" stroke-linecap="round"/>
<line x1="20" y1="95" x2="31" y2="95" style="stroke:var(--bad)" stroke-width="7" stroke-dasharray="0.1 9.9" stroke-linecap="round"/>
<line x1="58" y1="90" x2="72" y2="90" stroke="currentColor" stroke-width="1.2"/>
<path d="M72,90L67,92.5L67,87.5Z" style="fill:currentColor;stroke:currentColor"/>
<line x1="78" y1="90" x2="89" y2="90" style="stroke:var(--bad)" stroke-width="7" stroke-dasharray="0.1 9.9" stroke-linecap="round"/>
<path d="M57,118h12v12h-12Z" style="fill:var(--good);stroke:var(--good)"/>
<path d="M12,118h12v12h-12ZM27,118h12v12h-12ZM42,118h12v12h-12ZM57,118h12v12h-12Z" style="fill:none;stroke:currentColor"/>
<text x="104" y="26" font-size="13" fill="currentColor">n fixed, kitne success?</text>
<text x="312" y="26" font-size="13" style="fill:var(--mark)">→ Binomial(n, p)</text>
<text x="104" y="60" font-size="13" fill="currentColor">rate par ginti, n nahi</text>
<text x="312" y="60" font-size="13" style="fill:var(--info)">→ Poisson(λ)</text>
<text x="104" y="94" font-size="13" fill="currentColor">bina replacement, lot se</text>
<text x="312" y="94" font-size="13" style="fill:var(--bad)">→ Hypergeometric</text>
<text x="104" y="128" font-size="13" fill="currentColor">pehle success tak trials</text>
<text x="312" y="128" font-size="13" style="fill:var(--good)">→ Geometric(p)</text>
</svg>
<figcaption>Sawaal ke shabd hi model batate hain: fixed n, rate, bina replacement, ya pehle success tak.</figcaption>
</figure>

**Geometric:** pehla success trial $k$ par aaye, iske liye pehle $k-1$ fail, phir success: $P(X=k)=(1-p)^{k-1}p$, $k=1,2,\dots$ Mean $1/p$ (jaise $p=1/6$ ho to average 6 rolls me pehla six). Yahan $n$ fixed nahi — isliye binomial nahi.

Dhyan do: ek doosra convention bhi hai — $Y$ = pehle success se **pehle kitne failures**: $P(Y=k)=(1-p)^k p$, $k=0,1,2,\dots$, mean $(1-p)/p$. ($Y=X-1$.) Sawaal padh ke dekho ki "trials" gin rahe hain ya "failures"; exponential ka $\lfloor X\rfloor$ (Day 6) isi doosre convention wala geometric hai.

Example: 52 cards se 5 cards me aces ki ginti → bina replacement → hypergeometric, binomial nahi.

Dhyan do: "until first" → geometric; "without replacement" → hypergeometric; "rate per minute" → Poisson; "out of $n$ independent" → binomial.

## Solved examples

**Example 1 (MCQ, easy):** Ek website par visitors average 4 per minute, independently aate hain. $X$ = 15 minute me visitors ki ginti. Sabse sahi model?
(A) Poisson(4) (B) Poisson(60) (C) Binomial(15, 0.4) (D) Geometric(0.25)

**Soch:** Rate + interval, koi fixed $n$ nahi → Poisson. $\lambda$ = rate × interval.

**Solution:**
1. Model: Poisson.
2. $\lambda=4\times15=60$. **Answer (B).**

**Galti kahan hoti hai:** (A) — rate ko interval se scale nahi kiya. (C) — 15 minutes ko 15 "trials" maan liya; har minute me ek se zyada visitor aa sakte hain, to ye binomial nahi.

**Example 2 (NAT, easy):** $X\sim$ Binomial(6, 0.5). $P(X\ge5)$ nikalo.

**Soch:** "At least 5" = $X=5$ ya $6$; yahan seedha jodna complement se aasaan hai.

**Solution:**
1. $P(X=5)=\binom65(0.5)^6=6/64$.
2. $P(X=6)=\binom66(0.5)^6=1/64$.
3. $P(X\ge5)=7/64\approx0.1094$. **Answer: ≈ 0.109.**

**Galti kahan hoti hai:** $1-P(X\le5)=1/64$ — complement 5 par rok diya, jabki 4 par rokna tha. Ya $P(X\le5)$ (ulti direction) nikaal dena.

**Example 3 (MSQ, medium):** Kaun se random variables **binomial** hain?
(A) Ek fair die 10 baar phenka; sixes ki ginti
(B) 20 items (5 defective) me se 4 bina replacement chune; defectives ki ginti
(C) Coin tab tak uchhala jab tak pehla head na aaye; tosses ki ginti
(D) 15 customers, har ek independently 0.1 chance se ad click karta hai; clicks ki ginti

**Soch:** Chaar shartein check karo: fixed $n$, independent, same $p$, count successes.

**Solution:**
1. (A): $n=10$ fixed, independent rolls, $p=1/6$ → binomial. Sahi.
2. (B): bina replacement → $p$ badalta hai → hypergeometric. Galat.
3. (C): $n$ fixed nahi, "until first" → geometric. Galat.
4. (D): $n=15$, independent, $p=0.1$ → binomial. Sahi.
**Answer: (A), (D).**

**Galti kahan hoti hai:** (B) tick karna — "4 chune, kitne defective" sunke binomial lagta hai, par without replacement me draws independent nahi.

**Example 4 (NAT, medium):** Ek machine me breakdowns Poisson process se 5 per hour hote hain. Agle 30 minute me **zyada se zyada 1** breakdown hone ki probability (4 decimal)?

**Soch:** Poisson + interval badla → $\lambda$ scale karo. "At most 1" = $X\le1$.

**Solution:**
1. $\lambda=5\times\frac{30}{60}=2.5$.
2. $P(X\le1)=e^{-2.5}(1+2.5)=3.5e^{-2.5}$.
3. $e^{-2.5}\approx0.08208$, to $P\approx0.2873$. **Answer: ≈ 0.2873.**

**Galti kahan hoti hai:** $\lambda=5$ lena (scale nahi kiya): $6e^{-5}\approx0.040$. Ya "at most" ko "at least" padh kar $1-0.2873$ likhna.

**Example 5 (MCQ, hard):** Ek fair die 10 baar phenka. Exactly 3 sixes ki probability closest to:
(A) 0.0013 (B) 0.155 (C) 1.667 (D) 0.5

**Soch:** Fixed $n=10$, independent, $p=1/6$, "exactly $k$" → binomial PMF poora.

**Solution:**
1. $\binom{10}3=120$.
2. $(1/6)^3=1/216\approx0.004630$; $(5/6)^7\approx0.27908$.
3. $P=120\times0.004630\times0.27908\approx0.155$. **Answer (B).**

**Galti kahan hoti hai:** (A) 0.0013 — $\binom{10}3$ bhool gaye (sirf ek order). (C) 1.667 — ye expected sixes $np=10/6$ hai, probability nahi (probability 1 se badi ho hi nahi sakti).

**Example 6 (NAT, hard):** 1000 transactions me se har ek independently 0.003 probability se fraud hai. Poisson approximation se, kam se kam 2 fraud hone ki probability (3 decimal)?

**Soch:** $n$ bada, $p$ chhota → Poisson($np$). "At least 2" → $1-P(X\le1)$.

**Solution:**
1. $\lambda=1000\times0.003=3$.
2. $P(X\le1)=e^{-3}(1+3)=4e^{-3}\approx4\times0.049787=0.19915$.
3. $P(X\ge2)=1-0.19915\approx0.801$. **Answer: ≈ 0.801.**
4. (Check: exact binomial $\approx0.8013$ — approximation achha hai.)

**Galti kahan hoti hai:** $1-P(X\le2)$ lena (complement 2 par roka): $1-8.5e^{-3}\approx0.577$. Ya sirf $P(X\le1)=0.199$ likh dena (direction ulti).

## Confusions clear karo

**Q:** Binomial aur Poisson me kaise farak karun?
**A:** Binomial me ek fixed $n$ hota hai (kitne trials) aur $X\le n$. Poisson me koi upper limit nahi, sirf ek rate hota hai (per hour, per page). "Out of 20" dikhe to binomial; "per minute" dikhe to Poisson.

**Q:** Binomial aur hypergeometric dono "$n$ me se kitne" hain, farak?
**A:** Replacement. With replacement / independent → $p$ constant → binomial. Bina replacement, finite lot → $p$ har draw ke baad badalta → hypergeometric.

**Q:** "At least" ke liye kab complement lun?
**A:** Jab "at least $k$" me bahut terms hon (Poisson me to infinite!). Tab $1-P(X\le k-1)$. Agar sirf 1–2 terms hon (jaise Binomial(6) me $X\ge5$), seedha jod lo.

**Q:** Poisson me mean aur variance barabar kyun?
**A:** Poisson ko Binomial($n,p$) ka limit socho, $np=\lambda$ fixed, $p\to0$. Mean $np=\lambda$, variance $np(1-p)\to\lambda$ kyunki $1-p\to1$.

**Q:** $\lambda$ me units kaise sambhalun?
**A:** Rate ko interval ki unit me badlo: 6/hour = 0.1/minute. Phir minutes se guna. Ya interval ko hours me badlo: 20 min = 1/3 hour.

**Q:** Expected value aur probability kab kaunsa?
**A:** "Expected / average number" → mean ($np$ ya $\lambda$), koi bhi number ho sakta hai. "Probability that …" → PMF, answer hamesha 0 aur 1 ke beech.

**Q:** Geometric aur binomial me farak?
**A:** Binomial: trials fixed, successes random. Geometric: successes fixed (pehla ek), trials random.

## Khud try karo

**1.** $X\sim$ Binomial(8, 0.25). Mean aur variance?

<details><summary>Answer dekho</summary>

Mean $=np=8\times0.25=2$. Variance $=npq=8\times0.25\times0.75=1.5$.

</details>

**2.** $X\sim$ Binomial(4, 0.3). $P(X\ge1)$?

<details><summary>Answer dekho</summary>

Complement: $P(X=0)=0.7^4=0.2401$. $P(X\ge1)=1-0.2401=0.7599$.

</details>

**3.** Ek document me typos 2 per page (Poisson). 3-page section me ek bhi typo na hone ki probability?

<details><summary>Answer dekho</summary>

$\lambda=2\times3=6$. $P(X=0)=e^{-6}\approx0.00248$.

</details>

**4.** Har attempt me success ka chance 0.2 hai (independent). Pehla success exactly 3rd attempt par aane ki probability? Average kitne attempts lagenge?

<details><summary>Answer dekho</summary>

Geometric: $P(X=3)=(0.8)^2(0.2)=0.64\times0.2=0.128$.
Mean $=1/p=1/0.2=5$ attempts.

</details>

**5.** Do independent sources: A se messages Poisson 1 per hour, B se Poisson 2 per hour. Ek ghante me kul exactly 2 messages aane ki probability?

<details><summary>Answer dekho</summary>

Kul $\sim$ Poisson($1+2=3$). $P(X=2)=e^{-3}\cdot\frac{3^2}{2!}=4.5e^{-3}\approx0.224$.

</details>

## Ek page me

- Bernoulli($p$): mean $p$, variance $p(1-p)$.
- Binomial($n,p$): fixed $n$, independent, same $p$; $P(X=k)=\binom nk p^kq^{n-k}$.
- Binomial mean $np$, variance $npq$; "expected number" = $np$.
- Poisson($\lambda$): $e^{-\lambda}\lambda^k/k!$; mean = variance = $\lambda$.
- $\lambda$ = rate × interval (units same karo).
- $P(0)=e^{-\lambda}$, $P(X\le1)=e^{-\lambda}(1+\lambda)$.
- Large $n$, small $p$: Binomial ≈ Poisson($np$).
- Independent Poissons: rates jodo.
- Pehle shabdon ko symbols me likho; $P(X\ge k)=1-P(X\le k-1)$.
- "Fewer than $k$" = $X\le k-1$; "more than $k$" = $X\ge k+1$.
- Model: fixed $n$ → binomial; rate → Poisson; no replacement → hypergeometric; until first → geometric (mean $1/p$).
- $\binom nk$ aur $k!$ kabhi mat bhoolo.

Revision ke liye **Short note** tab dekho.
