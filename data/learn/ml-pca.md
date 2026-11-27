# PCA and dimensionality reduction

> **Time:** ~30 min · **Pehle aana chahiye:** mean aur variance, covariance ka idea, 2×2 matrix ke eigenvalues/eigenvectors, unit vector · **Day:** 54

## Ye topic kyun?

Data me bahut saare features hon (jaise 100 columns), to unme se kai ek-doosre ki copy jaise hote hain. PCA (Principal Component Analysis) kuch naye "directions" dhoondhta hai jin par data sabse zyada phaila hua hai, taaki kam dimensions me zyada information rakh sakein. GATE DA me ye aksar NAT ke roop me aata hai: covariance matrix se PC1 ki variance (= sabse bada eigenvalue), kisi direction me variance, explained variance ratio, reconstruction error, SVD se variance; aur MCQ/MSQ me centering, scaling aur PCA vs LDA.

## Picture se samjho

Socho ek lambi patli machhli jaisi points ki cloud hai, jo tirchhi (diagonal) padi hai. Agar tumhe har point ko sirf **ek number** se describe karna ho, to sabse samajhdaar tarika hai: cloud ki lambai wali direction par ek ruler rakho aur har point ka us ruler par "shadow" (projection) le lo. Shadows sabse zyada phaile hue honge — information sabse kam khoyegi. Wahi direction PC1 hai.

<figure class="fig">
<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg">
<line x1="70" y1="215" x2="330" y2="65" style="stroke:var(--muted)" stroke-dasharray="5 4"/>
<circle cx="110" cy="204" r="4" style="fill:var(--info)"/><circle cx="123" cy="167" r="4" style="fill:var(--info)"/><circle cx="154" cy="180" r="4" style="fill:var(--info)"/><circle cx="170" cy="148" r="4" style="fill:var(--info)"/>
<circle cx="200" cy="161" r="4" style="fill:var(--info)"/><circle cx="207" cy="122" r="4" style="fill:var(--info)"/><circle cx="247" cy="92" r="4" style="fill:var(--info)"/><circle cx="282" cy="102" r="4" style="fill:var(--info)"/>
<circle cx="297" cy="77" r="4" style="fill:var(--info)"/><circle cx="115" cy="183" r="4" style="fill:var(--info)"/><circle cx="229" cy="140" r="4" style="fill:var(--info)"/>
<circle cx="240" cy="129" r="5" style="fill:var(--bad)"/>
<line x1="240" y1="129" x2="234.6" y2="120" style="stroke:var(--bad)" stroke-dasharray="3 2"/>
<circle cx="234.6" cy="120" r="3" style="fill:var(--bad)"/>
<line x1="200" y1="140" x2="305" y2="79.5" style="stroke:var(--mark)" stroke-width="3"/>
<polygon points="313,75 305.6,86.2 299.6,75.8" style="fill:var(--mark)"/>
<line x1="200" y1="140" x2="222" y2="178" style="stroke:var(--good)" stroke-width="3"/>
<polygon points="227.5,187.6 226.7,174.2 216.3,180.2" style="fill:var(--good)"/>
<circle cx="200" cy="140" r="4" style="fill:currentColor"/>
<text x="168" y="134" style="fill:currentColor" font-size="11">mean</text>
<text x="318" y="72" style="fill:currentColor" font-size="12">PC1 (bada λ)</text>
<text x="234" y="204" style="fill:currentColor" font-size="12">PC2 (chhota λ)</text>
<text x="250" y="140" style="fill:currentColor" font-size="11">point → PC1 par shadow</text>
<text x="20" y="24" style="fill:currentColor" font-size="12">PC1 ⟂ PC2; dono mean se nikalte hain</text>
</svg>
<figcaption>Tirchhi cloud: PC1 lambai ki direction (sabse zyada variance), PC2 uske perpendicular (bachi hui chhoti variance).</figcaption>
</figure>

Dhyan do: (1) arrows **mean** se nikalte hain — isliye pehle data center karna padta hai. (2) PC1 aur PC2 perpendicular hain. (3) Red point ko PC1 par project karne se jo chhota dashed tukda chhoot gaya, wahi "reconstruction error" hai; wo PC2 direction me hai. Jitni chhoti PC2 variance, utna kam error.

Ab ek important warning picture: PCA labels nahi dekhta.

<figure class="fig">
<svg viewBox="0 0 440 220" xmlns="http://www.w3.org/2000/svg">
<ellipse cx="210" cy="80" rx="170" ry="18" style="fill:var(--info)" opacity="0.35"/>
<ellipse cx="210" cy="140" rx="170" ry="18" style="fill:var(--good)" opacity="0.35"/>
<text x="20" y="84" style="fill:currentColor" font-size="12">A</text>
<text x="20" y="144" style="fill:currentColor" font-size="12">B</text>
<line x1="60" y1="190" x2="350" y2="190" style="stroke:var(--mark)" stroke-width="3"/>
<polygon points="362,190 350,184 350,196" style="fill:var(--mark)"/>
<text x="120" y="210" style="fill:currentColor" font-size="12">PCA direction: x₁ (sabse zyada variance)</text>
<line x1="400" y1="160" x2="400" y2="70" style="stroke:var(--bad)" stroke-width="3"/>
<polygon points="400,58 394,70 406,70" style="fill:var(--bad)"/>
<text x="330" y="40" style="fill:currentColor" font-size="12">LDA direction: x₂</text>
</svg>
<figcaption>Do classes x₁ me lambi phaili hain, par sirf x₂ me alag hain. PCA x₁ chunega (classes mix), LDA x₂ chunega (classes alag).</figcaption>
</figure>

Dhyan do: "sabse zyada variance" aur "classes ko best alag karna" do alag cheezein hain. PCA unsupervised hai, to wo class information ka khayal nahi rakhta.

## Concept step-by-step

### 1. Centering aur covariance matrix

$n$ points $x_1, \dots, x_n \in \mathbb{R}^d$. Pehle mean $\bar x$ ghatao: $\tilde x_i = x_i - \bar x$ (centering). Phir covariance matrix:
$$C = \frac{1}{n}\sum_{i} \tilde x_i \tilde x_i^\top \quad (\text{ya } \tfrac{1}{n-1}; \text{ jo question bole})$$
$C$ ka $(j, j)$ entry feature $j$ ki variance, $(j, k)$ entry features $j, k$ ki covariance. $C$ symmetric hai.

Tiny example: points $(1,1), (3,1), (3,5), (5,5)$. Mean $= (3, 3)$. Centered: $(-2,-2), (0,-2), (0,2), (2,2)$.
- $\sum \tilde x_1^2 = 4 + 0 + 0 + 4 = 8$, $\sum \tilde x_1\tilde x_2 = 4 + 0 + 0 + 4 = 8$, $\sum \tilde x_2^2 = 4 + 4 + 4 + 4 = 16$.
- Divisor $n = 4$: $C = \begin{pmatrix} 2 & 2 \\ 2 & 4 \end{pmatrix}$.

<figure class="fig">
<svg viewBox="0 0 460 150" xmlns="http://www.w3.org/2000/svg">
<line x1="40" y1="130" x2="150" y2="130" stroke="currentColor"/><line x1="40" y1="130" x2="40" y2="22" stroke="currentColor"/>
<text x="140" y="144" style="fill:currentColor" font-size="11">x₁</text><text x="22" y="30" style="fill:currentColor" font-size="11">x₂</text><text x="40" y="14" style="fill:currentColor" font-size="12">pehle</text>
<circle cx="57" cy="113" r="5" style="fill:var(--info)"/><circle cx="91" cy="113" r="5" style="fill:var(--info)"/><circle cx="91" cy="45" r="5" style="fill:var(--info)"/><circle cx="125" cy="45" r="5" style="fill:var(--info)"/><path d="M86 74 L96 84 M96 74 L86 84" style="fill:none;stroke:var(--mark)" stroke-width="2.5"/>
<text x="101" y="83" style="fill:var(--mark)" font-size="12">mean (3, 3)</text><text x="134" y="49" style="fill:currentColor" font-size="11">(5,5)</text>
<line x1="206" y1="76" x2="253" y2="76" style="stroke:var(--mark)" stroke-width="2"/><path d="M262 76 L253 80 L253 72 Z" style="fill:var(--mark)"/><text x="234" y="66" text-anchor="middle" style="fill:var(--mark)" font-size="12">mean ghatao</text>
<line x1="298" y1="76" x2="422" y2="76" stroke="currentColor"/><line x1="360" y1="132" x2="360" y2="20" stroke="currentColor"/>
<circle cx="326" cy="110" r="5" style="fill:var(--info)"/><circle cx="360" cy="110" r="5" style="fill:var(--info)"/><circle cx="360" cy="42" r="5" style="fill:var(--info)"/><circle cx="394" cy="42" r="5" style="fill:var(--info)"/><path d="M355 71 L365 81 M365 71 L355 81" style="fill:none;stroke:var(--mark)" stroke-width="2.5"/>
<text x="368" y="94" style="fill:var(--mark)" font-size="12">mean (0, 0)</text><text x="403" y="46" style="fill:currentColor" font-size="11">(2,2)</text><text x="317" y="114" text-anchor="end" style="fill:currentColor" font-size="11">(−2,−2)</text><text x="300" y="14" style="fill:currentColor" font-size="12">centering ke baad</text>
</svg>
<figcaption>Har point se mean (3, 3) ghatao: cloud ka beech origin par aa jaata hai, shape wahi rehti hai. Isi centred data se covariance banta hai: x₁ ki variance 2, x₂ ki 4, covariance 2.</figcaption>
</figure>

Dhyan do: divisor $n$ ho ya $n-1$, eigenvectors same rehte hain, par eigenvalues ka scale badalta hai — NAT me jo divisor diya ho wahi lo.

### 2. Variance kisi bhi direction me: $u^\top C u$

Unit vector $u$ ($\lVert u\rVert = 1$) par har point ka projection (shadow) $u^\top \tilde x_i$ hai. Unki variance:
$$\frac1n\sum_i (u^\top \tilde x_i)^2 = \frac1n\sum_i u^\top \tilde x_i \tilde x_i^\top u = u^\top C u$$

Tiny example: $C = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$.
- $u = (1, 0)$: $u^\top C u = 3$ (bas pehla diagonal entry).
- $u = (1,1)/\sqrt2$: $\frac12(3 + 1 + 1 + 3) = 4$.

<figure class="fig">
<svg viewBox="0 0 480 146" xmlns="http://www.w3.org/2000/svg">
<circle cx="60.7" cy="106.3" r="3.5" style="fill:var(--muted)"/><circle cx="110.4" cy="118.1" r="3.5" style="fill:var(--muted)"/><circle cx="88.5" cy="124.1" r="3.5" style="fill:var(--muted)"/><circle cx="122" cy="54.2" r="3.5" style="fill:var(--muted)"/><circle cx="128.8" cy="69.1" r="3.5" style="fill:var(--muted)"/><circle cx="103.1" cy="72" r="3.5" style="fill:var(--muted)"/><circle cx="72.5" cy="71.3" r="3.5" style="fill:var(--muted)"/><circle cx="58.6" cy="87.8" r="3.5" style="fill:var(--muted)"/><circle cx="111.1" cy="61.2" r="3.5" style="fill:var(--muted)"/><circle cx="81.3" cy="19.3" r="3.5" style="fill:var(--muted)"/><circle cx="93.9" cy="82.2" r="3.5" style="fill:var(--muted)"/><circle cx="96.7" cy="79.8" r="3.5" style="fill:var(--muted)"/><circle cx="82" cy="80.3" r="3.5" style="fill:var(--muted)"/><circle cx="146.8" cy="50.7" r="3.5" style="fill:var(--muted)"/><circle cx="97.1" cy="50.8" r="3.5" style="fill:var(--muted)"/><circle cx="146.6" cy="56.7" r="3.5" style="fill:var(--muted)"/>
<line x1="30" y1="74" x2="169" y2="74" style="stroke:var(--info)" stroke-width="2"/><path d="M178 74 L169 78 L169 70 Z" style="fill:var(--info)"/><line x1="48" y1="126" x2="151.6" y2="22.4" style="stroke:var(--mark)" stroke-width="2"/><path d="M158 16 L154.5 25.2 L148.8 19.5 Z" style="fill:var(--mark)"/>
<text x="184" y="78" style="fill:var(--info)" font-size="11">(1, 0)</text><text x="162" y="16" style="fill:var(--mark)" font-size="11">(1, 1)/√2</text>
<text x="248" y="26" style="fill:var(--info)" font-size="12">u = (1, 0): variance 3</text><line x1="248" y1="44" x2="452" y2="44" style="stroke:var(--info)"/><circle cx="292.3" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="365.2" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="333.1" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="382.2" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="392.3" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="354.5" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="309.7" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="289.2" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="366.3" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="322.6" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="341.1" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="345.1" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="323.6" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="418.7" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="345.7" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><circle cx="418.3" cy="44" r="3.5" style="fill:var(--info);fill-opacity:0.6"/><line x1="311.9" y1="56" x2="388.1" y2="56" style="stroke:var(--info)" stroke-width="3"/>
<text x="248" y="86" style="fill:var(--mark)" font-size="12">u = (1, 1)/√2: variance 4</text><line x1="248" y1="104" x2="452" y2="104" style="stroke:var(--mark)"/><circle cx="275.7" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="315" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="286.1" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="393.3" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="385" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="355.2" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="324.2" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="292.7" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="374.8" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="387.4" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="335.2" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="340.5" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="324.8" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="422.7" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="371.1" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><circle cx="416.3" cy="104" r="3.5" style="fill:var(--mark);fill-opacity:0.6"/><line x1="306" y1="116" x2="394" y2="116" style="stroke:var(--mark)" stroke-width="3"/>
<text x="350" y="138" text-anchor="middle" style="fill:currentColor" font-size="11">moti line = phailaav (±1 SD)</text>
</svg>
<figcaption>Right me har ruler par points ke shadows hain: (1, 0) par kam phaile (variance 3), (1, 1)/√2 par zyada (variance 4). Kisi bhi unit direction u me shadows ki variance = uᵀCu.</figcaption>
</figure>

Dhyan do: $u$ ko pehle normalise karo. $(1,1)$ seedha daaloge to $8$ aayega — double.

### 3. Principal components = eigenvectors of $C$

PC1 wo unit $u$ hai jo $u^\top C u$ ko maximise kare. Lagrange (constraint $u^\top u = 1$) lagao: $\nabla(u^\top C u - \lambda(u^\top u - 1)) = 2Cu - 2\lambda u = 0 \Rightarrow Cu = \lambda u$. Matlab optimum ek eigenvector hai, aur wahan $u^\top C u = \lambda u^\top u = \lambda$. Sabse bada chahiye, to:

- PC1 = $\lambda_{\max}$ ka eigenvector, aur **PC1 par variance $= \lambda_1 = \lambda_{\max}$**.
- PC2 = agla eigenvector (PC1 ke perpendicular), variance $\lambda_2$; aur aage.
- $C$ symmetric hai, to eigenvectors orthonormal chune ja sakte hain; eigenvalues $\ge 0$.
- Last PC = minimum variance direction.

**2×2 shortcut:** $T = $ trace, $D = $ det:
$$\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}$$
(ye characteristic equation $\lambda^2 - T\lambda + D = 0$ ka solution hai.)

Tiny example: $C = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$: $T = 6$, $D = 8$, $\lambda = 3 \pm 1 = 4, 2$. PC1 $= (1,1)/\sqrt2$ (check: $Cu = (4,4)/\sqrt2 = 4u$ ✓). Upar step 2 me $(1,1)/\sqrt2$ par variance 4 aayi thi — wahi $\lambda_{\max}$.

<figure class="fig">
<svg viewBox="0 0 480 150" xmlns="http://www.w3.org/2000/svg">
<circle cx="60.7" cy="110.3" r="3.5" style="fill:var(--muted)"/><circle cx="110.4" cy="122.1" r="3.5" style="fill:var(--muted)"/><circle cx="88.5" cy="128.1" r="3.5" style="fill:var(--muted)"/><circle cx="122" cy="58.2" r="3.5" style="fill:var(--muted)"/><circle cx="128.8" cy="73.1" r="3.5" style="fill:var(--muted)"/><circle cx="103.1" cy="76" r="3.5" style="fill:var(--muted)"/><circle cx="72.5" cy="75.3" r="3.5" style="fill:var(--muted)"/><circle cx="58.6" cy="91.8" r="3.5" style="fill:var(--muted)"/><circle cx="111.1" cy="65.2" r="3.5" style="fill:var(--muted)"/><circle cx="81.3" cy="23.3" r="3.5" style="fill:var(--muted)"/><circle cx="93.9" cy="86.2" r="3.5" style="fill:var(--muted)"/><circle cx="96.7" cy="83.8" r="3.5" style="fill:var(--muted)"/><circle cx="82" cy="84.3" r="3.5" style="fill:var(--muted)"/><circle cx="146.8" cy="54.7" r="3.5" style="fill:var(--muted)"/><circle cx="97.1" cy="54.8" r="3.5" style="fill:var(--muted)"/><circle cx="146.6" cy="60.7" r="3.5" style="fill:var(--muted)"/>
<line x1="100" y1="78" x2="133.2" y2="44.8" style="stroke:var(--mark)" stroke-width="3"/><path d="M140.3 37.7 L136.4 47.9 L130.1 41.6 Z" style="fill:var(--mark)"/><line x1="100" y1="78" x2="121.4" y2="99.4" style="stroke:var(--good)" stroke-width="3"/><path d="M128.5 106.5 L118.2 102.6 L124.6 96.2 Z" style="fill:var(--good)"/><circle cx="100" cy="78" r="3.5" style="fill:currentColor"/>
<text x="146.3" y="39.7" style="fill:var(--mark)" font-size="12">PC1, λ₁ = 4</text><text x="134.5" y="116.5" style="fill:var(--good)" font-size="12">PC2, λ₂ = 2</text>
<line x1="262" y1="124" x2="458" y2="124" stroke="currentColor"/><line x1="262" y1="124" x2="262" y2="26" stroke="currentColor"/>
<polyline points="262,72 267.3,67.5 272.6,63.1 277.8,59 283.1,55.3 288.4,52.1 293.7,49.5 298.9,47.6 304.2,46.4 309.5,46 314.8,46.4 320.1,47.6 325.3,49.5 330.6,52.1 335.9,55.3 341.2,59 346.4,63.1 351.7,67.5 357,72 362.3,76.5 367.6,80.9 372.8,85 378.1,88.7 383.4,91.9 388.7,94.5 393.9,96.4 399.2,97.6 404.5,98 409.8,97.6 415.1,96.4 420.3,94.5 425.6,91.9 430.9,88.7 436.2,85 441.4,80.9 446.7,76.5 452,72" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="309.5" cy="46" r="5" style="fill:var(--mark)"/><circle cx="404.5" cy="98" r="5" style="fill:var(--good)"/><circle cx="262" cy="72" r="3.5" style="fill:var(--info)"/>
<text x="309.5" y="36" text-anchor="middle" style="fill:var(--mark)" font-size="12">max 4 = λ₁</text><text x="404.5" y="118" text-anchor="middle" style="fill:var(--good)" font-size="12">min 2 = λ₂</text>
<text x="270" y="88" style="fill:var(--info)" font-size="11">3</text><line x1="262" y1="124" x2="262" y2="128" stroke="currentColor"/><text x="262" y="141" text-anchor="middle" style="fill:currentColor" font-size="11">0°</text><line x1="309.5" y1="124" x2="309.5" y2="128" stroke="currentColor"/><text x="309.5" y="141" text-anchor="middle" style="fill:currentColor" font-size="11">45°</text><line x1="357" y1="124" x2="357" y2="128" stroke="currentColor"/><text x="357" y="141" text-anchor="middle" style="fill:currentColor" font-size="11">90°</text><line x1="404.5" y1="124" x2="404.5" y2="128" stroke="currentColor"/><text x="404.5" y="141" text-anchor="middle" style="fill:currentColor" font-size="11">135°</text><line x1="452" y1="124" x2="452" y2="128" stroke="currentColor"/><text x="452" y="141" text-anchor="middle" style="fill:currentColor" font-size="11">180°</text>
<text x="268" y="20" style="fill:currentColor" font-size="11">uᵀCu, jab u ghoomta hai</text>
</svg>
<figcaption>Right: direction u ko 0° se 180° ghumao to uᵀCu 45° par sabse bada (4) aur 135° par sabse chhota (2) hota hai. Left: wahi do directions PC1 = (1, 1)/√2 aur PC2 hain; un par variance = eigenvalues 4 aur 2.</figcaption>
</figure>

Dhyan do: off-diagonal non-zero ho to diagonal entries eigenvalues **nahi** hain. $\lambda_{\max}$ hamesha largest diagonal entry se $\ge$ hota hai.

### 4. Special shapes of $C$

- **Diagonal $C$:** PCs = coordinate axes, eigenvalues = diagonal entries.
- **Block-diagonal $C$:** har block ke eigenvalues alag nikaalo. Example: $C = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 5 & 2 \\ 0 & 2 & 2 \end{pmatrix}$: block $(3)$ → 3; block $\begin{pmatrix} 5 & 2 \\ 2 & 2\end{pmatrix}$: $T = 7$, $D = 6$, $\lambda = 3.5 \pm 2.5 = 6, 1$. Sab: $6, 3, 1$.

<figure class="fig">
<svg viewBox="0 0 460 132" xmlns="http://www.w3.org/2000/svg">
<rect x="28" y="22" width="36" height="30" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)" stroke-width="2"/><rect x="64" y="52" width="72" height="60" style="fill:var(--mark);fill-opacity:0.2;stroke:var(--mark)" stroke-width="2"/>
<text x="46" y="42" text-anchor="middle" style="fill:currentColor" font-size="13">3</text><text x="82" y="42" text-anchor="middle" style="fill:var(--muted)" font-size="13">0</text><text x="118" y="42" text-anchor="middle" style="fill:var(--muted)" font-size="13">0</text><text x="46" y="72" text-anchor="middle" style="fill:var(--muted)" font-size="13">0</text><text x="82" y="72" text-anchor="middle" style="fill:currentColor" font-size="13">5</text><text x="118" y="72" text-anchor="middle" style="fill:currentColor" font-size="13">2</text><text x="46" y="102" text-anchor="middle" style="fill:var(--muted)" font-size="13">0</text><text x="82" y="102" text-anchor="middle" style="fill:currentColor" font-size="13">2</text><text x="118" y="102" text-anchor="middle" style="fill:currentColor" font-size="13">2</text>
<line x1="142" y1="37" x2="178" y2="37" style="stroke:var(--info)" stroke-width="1.5"/><path d="M186 37 L178 40.6 L178 33.4 Z" style="fill:var(--info)"/><line x1="142" y1="82" x2="178" y2="82" style="stroke:var(--mark)" stroke-width="1.5"/><path d="M186 82 L178 85.6 L178 78.4 Z" style="fill:var(--mark)"/>
<text x="194" y="41" style="fill:var(--info)" font-size="12">block (3) → λ = 3</text><text x="194" y="76" style="fill:var(--mark)" font-size="12">block [5 2; 2 2]: T = 7, D = 6</text><text x="194" y="94" style="fill:var(--mark)" font-size="12">λ = 3.5 ± 2.5 = 6, 1</text>
<text x="194" y="124" style="fill:currentColor" font-size="12" font-weight="bold">sab eigenvalues: 6, 3, 1</text>
</svg>
<figcaption>Zero wale rows/columns matrix ko do blocks me tod dete hain; har block ke eigenvalues alag nikaalo, phir sab ko milao. Poora matrix diagonal ho to diagonal entries hi eigenvalues hain.</figcaption>
</figure>

Dhyan do: block nikaalte waqt galat rows/columns mat milao — zero wale rows/columns se block pehchaano.

### 5. Total variance, explained ratio, reconstruction error

- **Total variance** $= \sum_j \text{Var}(\text{feature } j) = \operatorname{trace}(C) = \sum_k \lambda_k$ (trace = eigenvalues ka sum, rotation se total phailaav nahi badalta).
- **Explained variance ratio** (top $k$ PCs): $\dfrac{\lambda_1 + \dots + \lambda_k}{\lambda_1 + \dots + \lambda_d}$.
- **Reconstruction:** har point ko top $k$ PCs par project karke wapas lao: $\hat x_i = \bar x + \sum_{j \le k} (u_j^\top \tilde x_i)\,u_j$. Error sirf chhode hue directions me bachta hai, to
$$\frac1n\sum_i \lVert x_i - \hat x_i\rVert^2 = \sum_{j > k}\lambda_j$$

Tiny example: eigenvalues $5, 3, 1, 1$ (total 10). Top 2: ratio $= 8/10 = 0.8$, reconstruction MSE $= 1 + 1 = 2$. Lost fraction $= 0.2$.

<figure class="fig">
<svg viewBox="0 0 460 132" xmlns="http://www.w3.org/2000/svg">
<line x1="30" y1="104" x2="236" y2="104" stroke="currentColor"/>
<rect x="44" y="24" width="34" height="80" style="fill:var(--good);fill-opacity:0.3;stroke:var(--good)"/><text x="61" y="18" text-anchor="middle" style="fill:var(--good)" font-size="12" font-weight="bold">5</text><text x="61" y="122" text-anchor="middle" style="fill:currentColor" font-size="12">λ₁</text><rect x="92" y="56" width="34" height="48" style="fill:var(--good);fill-opacity:0.3;stroke:var(--good)"/><text x="109" y="50" text-anchor="middle" style="fill:var(--good)" font-size="12" font-weight="bold">3</text><text x="109" y="122" text-anchor="middle" style="fill:currentColor" font-size="12">λ₂</text><rect x="140" y="88" width="34" height="16" style="fill:var(--bad);fill-opacity:0.3;stroke:var(--bad)"/><text x="157" y="82" text-anchor="middle" style="fill:var(--bad)" font-size="12" font-weight="bold">1</text><text x="157" y="122" text-anchor="middle" style="fill:currentColor" font-size="12">λ₃</text><rect x="188" y="88" width="34" height="16" style="fill:var(--bad);fill-opacity:0.3;stroke:var(--bad)"/><text x="205" y="82" text-anchor="middle" style="fill:var(--bad)" font-size="12" font-weight="bold">1</text><text x="205" y="122" text-anchor="middle" style="fill:currentColor" font-size="12">λ₄</text>
<text x="256" y="34" style="fill:var(--good)" font-size="12">rakhe (top 2): 5 + 3 = 8</text><text x="256" y="52" style="fill:var(--good)" font-size="12" font-weight="bold">explained = 8/10 = 0.8</text>
<text x="256" y="84" style="fill:var(--bad)" font-size="12">chhode: 1 + 1 = 2</text><text x="256" y="102" style="fill:var(--bad)" font-size="12" font-weight="bold">= reconstruction MSE</text>
<text x="256" y="124" style="fill:currentColor" font-size="11">total = trace = 10</text>
</svg>
<figcaption>Hare bars (rakhe hue PCs) ka hissa = explained ratio 8/10 = 0.8. Laal bars (chhode hue) ka sum = reconstruction error 2, yaani lost fraction 0.2.</figcaption>
</figure>

Dhyan do: "retained" aur "lost" ko mix mat karo; question ke shabd dhyan se padho.

### 6. SVD route

Centered data matrix $X$ ($n \times d$, har row ek point). SVD: $X = U\Sigma V^\top$. Tab
$$C = \frac1n X^\top X = V\,\frac{\Sigma^2}{n}\,V^\top$$
To PCs = $V$ ke columns, aur $\lambda_k = \sigma_k^2 / n$.

Tiny example: $n = 4$, singular values $6, 2$ → $\lambda = 36/4, 4/4 = 9, 1$. Explained by PC1 $= 0.9$.

<figure class="fig">
<svg viewBox="0 0 520 70" xmlns="http://www.w3.org/2000/svg">
<rect x="8" y="30" width="84" height="30" rx="6" style="fill:none;stroke:currentColor"/><text x="50" y="50" text-anchor="middle" style="fill:currentColor" font-size="13">σ = 6, 2</text><rect x="146" y="30" width="96" height="30" rx="6" style="fill:none;stroke:currentColor"/><text x="194" y="50" text-anchor="middle" style="fill:currentColor" font-size="13">σ² = 36, 4</text><rect x="300" y="30" width="84" height="30" rx="6" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)"/><text x="342" y="50" text-anchor="middle" style="fill:currentColor" font-size="13">λ = 9, 1</text><rect x="398" y="30" width="116" height="30" rx="6" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><text x="456" y="50" text-anchor="middle" style="fill:currentColor" font-size="13">PC1: 9/10 = 0.9</text>
<line x1="94" y1="45" x2="136" y2="45" stroke="currentColor" stroke-width="1.5"/><path d="M144 45 L136 48.6 L136 41.4 Z" style="fill:currentColor"/><line x1="244" y1="45" x2="290" y2="45" stroke="currentColor" stroke-width="1.5"/><path d="M298 45 L290 48.6 L290 41.4 Z" style="fill:currentColor"/><line x1="386" y1="45" x2="389" y2="45" stroke="currentColor" stroke-width="1.5"/><path d="M396 45 L389 48.1 L389 41.9 Z" style="fill:currentColor"/>
<text x="119" y="22" text-anchor="middle" style="fill:var(--mark)" font-size="12">square</text><text x="271" y="22" text-anchor="middle" style="fill:var(--mark)" font-size="12">÷ n = 4</text>
<text x="342" y="22" text-anchor="middle" style="fill:currentColor" font-size="11">variance</text><text x="456" y="22" text-anchor="middle" style="fill:currentColor" font-size="11">explained</text>
</svg>
<figcaption>Singular value seedha variance nahi hai: pehle square karo, phir n se divide karo, tab eigenvalue (variance) milta hai.</figcaption>
</figure>

Dhyan do: singular value khud variance nahi hai; square karo aur $n$ (ya diya hua divisor) se divide karo.

### 7. Centering bhoole to kya?

Bina centering ke matrix $\frac1n\sum x_i x_i^\top = C + \bar x\bar x^\top$ banta hai. Agar mean bada hai (jaise sab points $(100, 100)$ ke paas), to $\bar x\bar x^\top$ term haavi ho jaata hai aur top direction lagbhag **mean ki direction** ($\bar x/\lVert\bar x\rVert$) ban jaati hai — asli spread wali nahi.

Tiny example: upar wale 4 points (mean $(3,3)$) ka uncentered matrix $\begin{pmatrix} 11 & 11 \\ 11 & 13\end{pmatrix}$ hai; iska top eigenvalue $\approx 23.05$, jabki sahi $\lambda_{\max} \approx 5.24$.

<figure class="fig">
<svg viewBox="0 0 480 156" xmlns="http://www.w3.org/2000/svg">
<line x1="36" y1="138" x2="170" y2="138" stroke="currentColor"/><line x1="36" y1="138" x2="36" y2="20" stroke="currentColor"/>
<line x1="36" y1="138" x2="71.1" y2="99.6" style="stroke:var(--bad)" stroke-width="3"/><path d="M77.8 92.2 L74.4 102.6 L67.7 96.6 Z" style="fill:var(--bad)"/><line x1="96" y1="78" x2="118.1" y2="42.3" style="stroke:var(--good)" stroke-width="3"/><path d="M123.3 33.8 L121.9 44.6 L114.3 39.9 Z" style="fill:var(--good)"/>
<circle cx="56" cy="118" r="5" style="fill:var(--info)"/><circle cx="96" cy="118" r="5" style="fill:var(--info)"/><circle cx="96" cy="38" r="5" style="fill:var(--info)"/><circle cx="136" cy="38" r="5" style="fill:var(--info)"/><path d="M91 73 L101 83 M101 73 L91 83" style="fill:none;stroke:currentColor" stroke-width="2"/>
<text x="32" y="151" text-anchor="end" style="fill:currentColor" font-size="11">0</text><text x="105" y="92" style="fill:currentColor" font-size="11">mean</text>
<text x="196" y="40" style="fill:var(--bad)" font-size="12">bina centering: arrow origin se</text><text x="196" y="58" style="fill:var(--bad)" font-size="12">mean ki taraf, λ ≈ 23.05 (galat)</text>
<text x="196" y="96" style="fill:var(--good)" font-size="12">centering ke baad: PC1 mean se,</text><text x="196" y="114" style="fill:var(--good)" font-size="12">spread ki direction, λ ≈ 5.24</text>
</svg>
<figcaption>Centering bhoolo to top direction origin se mean ki taraf point karti hai (laal) aur eigenvalue phool kar 23.05 ho jaata hai. Sahi PC1 (hara) mean se nikal kar cloud ke phailaav ke saath jaata hai, λ ≈ 5.24.</figcaption>
</figure>

Dhyan do: uncentered PCA ke bhi eigenvectors hote hain — bas wo galat sawaal ka jawab dete hain.

### 8. Scaling aur standardisation

Feature ko $c$ se multiply karo to uski variance $c^2$ guna, aur PCs us feature ki taraf jhuk jaate hain. Example: $C = I$ (2×2) me feature 1 ko 3 se multiply → $C = \operatorname{diag}(9, 1)$ → PC1 = feature-1 axis, sirf units badalne se!

<figure class="fig">
<svg viewBox="0 0 480 122" xmlns="http://www.w3.org/2000/svg">
<circle cx="70" cy="62" r="24" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)"/><path d="M246 62 A72 24 0 1 0 390 62 A72 24 0 1 0 246 62 Z" style="fill:var(--info);fill-opacity:0.12;stroke:var(--info)"/>
<circle cx="70" cy="62" r="3" style="fill:var(--info)"/><circle cx="86.8" cy="50" r="3" style="fill:var(--info)"/><circle cx="55.6" cy="47.6" r="3" style="fill:var(--info)"/><circle cx="50.8" cy="69.2" r="3" style="fill:var(--info)"/><circle cx="82" cy="78.8" r="3" style="fill:var(--info)"/><circle cx="72.4" cy="41.6" r="3" style="fill:var(--info)"/><circle cx="65.2" cy="81.2" r="3" style="fill:var(--info)"/><circle cx="90.4" cy="64.4" r="3" style="fill:var(--info)"/><circle cx="62.8" cy="57.2" r="3" style="fill:var(--info)"/><circle cx="78.4" cy="59.6" r="3" style="fill:var(--info)"/>
<circle cx="318" cy="62" r="3" style="fill:var(--info)"/><circle cx="368.4" cy="50" r="3" style="fill:var(--info)"/><circle cx="274.8" cy="47.6" r="3" style="fill:var(--info)"/><circle cx="260.4" cy="69.2" r="3" style="fill:var(--info)"/><circle cx="354" cy="78.8" r="3" style="fill:var(--info)"/><circle cx="325.2" cy="41.6" r="3" style="fill:var(--info)"/><circle cx="303.6" cy="81.2" r="3" style="fill:var(--info)"/><circle cx="379.2" cy="64.4" r="3" style="fill:var(--info)"/><circle cx="296.4" cy="57.2" r="3" style="fill:var(--info)"/><circle cx="343.2" cy="59.6" r="3" style="fill:var(--info)"/>
<line x1="122" y1="62" x2="209" y2="62" stroke="currentColor" stroke-width="1.5"/><path d="M218 62 L209 66 L209 58 Z" style="fill:currentColor"/><text x="170" y="52" text-anchor="middle" style="fill:currentColor" font-size="12">feature 1 × 3</text>
<line x1="318" y1="62" x2="406" y2="62" style="stroke:var(--mark)" stroke-width="3"/><path d="M416 62 L406 66.5 L406 57.5 Z" style="fill:var(--mark)"/><text x="420" y="66" style="fill:var(--mark)" font-size="12" font-weight="bold">PC1</text>
<text x="70" y="20" text-anchor="middle" style="fill:currentColor" font-size="12">C = I</text><text x="318" y="20" text-anchor="middle" style="fill:currentColor" font-size="12">C = diag(9, 1)</text>
<text x="100" y="112" text-anchor="middle" style="fill:currentColor" font-size="11">koi khaas direction nahi</text><text x="328" y="112" text-anchor="middle" style="fill:var(--mark)" font-size="11">PC1 = feature-1 axis</text>
</svg>
<figcaption>Wahi points, bas feature 1 ki unit badli (× 3): variance 1 se 9 ho gayi aur PC1 us feature ki axis par chala gaya. Isliye alag units ho to pehle standardise karo.</figcaption>
</figure>

Isliye alag units (cm, rupees, years) ho to pehle **standardise** karo (mean ghatao, SD se divide). Ye correlation-matrix PCA hai. Sirf centering kaafi nahi.

Dhyan do: "PCA scale-invariant hai" galat hai.

### 9. PCA vs LDA

| | PCA | LDA |
|---|---|---|
| Labels | nahi chahiye (unsupervised) | chahiye (supervised) |
| Objective | max variance | max $\dfrac{\text{between-class scatter}}{\text{within-class scatter}}$ (Fisher) |
| Max directions | $d$ (features jitne) | $C - 1$ ($C$ = classes) |

<figure class="fig">
<svg viewBox="0 0 480 132" xmlns="http://www.w3.org/2000/svg">
<circle cx="46" cy="47" r="4" style="fill:var(--muted)"/><circle cx="68" cy="56" r="4" style="fill:var(--muted)"/><circle cx="90" cy="48" r="4" style="fill:var(--muted)"/><circle cx="112" cy="55" r="4" style="fill:var(--muted)"/><circle cx="134" cy="48" r="4" style="fill:var(--muted)"/><circle cx="156" cy="56" r="4" style="fill:var(--muted)"/><circle cx="178" cy="47" r="4" style="fill:var(--muted)"/><circle cx="46" cy="89" r="4" style="fill:var(--muted)"/><circle cx="68" cy="80" r="4" style="fill:var(--muted)"/><circle cx="90" cy="88" r="4" style="fill:var(--muted)"/><circle cx="112" cy="81" r="4" style="fill:var(--muted)"/><circle cx="134" cy="88" r="4" style="fill:var(--muted)"/><circle cx="156" cy="80" r="4" style="fill:var(--muted)"/><circle cx="178" cy="89" r="4" style="fill:var(--muted)"/>
<circle cx="274" cy="47" r="4" style="fill:var(--info)"/><circle cx="296" cy="56" r="4" style="fill:var(--info)"/><circle cx="318" cy="48" r="4" style="fill:var(--info)"/><circle cx="340" cy="55" r="4" style="fill:var(--info)"/><circle cx="362" cy="48" r="4" style="fill:var(--info)"/><circle cx="384" cy="56" r="4" style="fill:var(--info)"/><circle cx="406" cy="47" r="4" style="fill:var(--info)"/><circle cx="274" cy="89" r="4" style="fill:var(--good)"/><circle cx="296" cy="80" r="4" style="fill:var(--good)"/><circle cx="318" cy="88" r="4" style="fill:var(--good)"/><circle cx="340" cy="81" r="4" style="fill:var(--good)"/><circle cx="362" cy="88" r="4" style="fill:var(--good)"/><circle cx="384" cy="80" r="4" style="fill:var(--good)"/><circle cx="406" cy="89" r="4" style="fill:var(--good)"/>
<line x1="28" y1="68" x2="186" y2="68" style="stroke:var(--mark)" stroke-width="3"/><path d="M196 68 L186 72.5 L186 63.5 Z" style="fill:var(--mark)"/><text x="200" y="72" style="fill:var(--mark)" font-size="12" font-weight="bold">PC1</text>
<line x1="428" y1="102" x2="428" y2="40" style="stroke:var(--bad)" stroke-width="3"/><path d="M428 30 L432.5 40 L423.5 40 Z" style="fill:var(--bad)"/><text x="436" y="72" style="fill:var(--bad)" font-size="12" font-weight="bold">LDA</text>
<text x="112" y="16" text-anchor="middle" style="fill:currentColor" font-size="12">PCA: labels nahi dekhta</text><text x="340" y="16" text-anchor="middle" style="fill:currentColor" font-size="12">LDA: labels chahiye</text>
<text x="112" y="124" text-anchor="middle" style="fill:var(--mark)" font-size="11">max variance direction</text><text x="344" y="124" text-anchor="middle" style="fill:var(--bad)" font-size="11">classes alag karne wali direction</text>
<line x1="228" y1="8" x2="228" y2="126" style="stroke:var(--muted)" stroke-dasharray="3 4"/>
</svg>
<figcaption>Dono taraf wahi points: PCA ko rang (labels) nahi dikhte, to wo lambai wali direction chunta hai aur classes mix ho jaati hain. LDA labels dekh kar classes ko alag karne wali direction chunta hai; 2 classes ho to sirf 1 direction (C − 1).</figcaption>
</figure>

$C - 1$ kyun: between-class scatter $S_B = \sum_c n_c(\mu_c - \mu)(\mu_c - \mu)^\top$ me $C$ vectors $(\mu_c - \mu)$ hain, jinka weighted sum $\sum_c n_c(\mu_c - \mu) = 0$ hai. To sirf $C - 1$ independent → rank $\le C - 1$.

Tiny example: 3 classes, 10 features → LDA max 2 directions; PCA 10 tak.

Dhyan do: binary classification (2 classes) me LDA sirf 1 direction deta hai.

## Solved examples

**Example 1 (NAT, easy):** Centered 2-feature data have covariance $C = \begin{pmatrix} 6 & 2 \\ 2 & 3 \end{pmatrix}$. The variance of the data projected on the first principal component is ______.

**Soch:** "variance along PC1" = $\lambda_{\max}$; 2×2 → trace/det formula.

**Solution:**
1. $T = 9$, $D = 18 - 4 = 14$.
2. $\lambda = 4.5 \pm \sqrt{20.25 - 14} = 4.5 \pm 2.5$ → $7, 2$.
3. $\lambda_{\max} = 7$.

**Answer: 7.**

**Galti kahan hoti hai:** largest diagonal entry 6 likh dena (off-diagonal ignore kiya), ya trace 9 (total variance) likhna.

**Example 2 (MCQ, easy):** For the same $C$, the variance of projections onto the direction of $(1, 2)$ is
(A) 26 (B) 5.2 (C) 7 (D) 9

**Soch:** kisi diye hue direction me variance → $u^\top C u$ with **unit** $u$.

**Solution:**
1. $\lVert(1,2)\rVert = \sqrt5$, $u = (1, 2)/\sqrt5$.
2. $(1,2)\,C\,(1,2)^\top = 6\cdot1 + 2\cdot(2\cdot1\cdot2) + 3\cdot4 = 6 + 8 + 12 = 26$.
3. Divide by $\lVert\cdot\rVert^2 = 5$: $26/5 = 5.2$.

**Answer: (B).**

**Galti kahan hoti hai:** normalise karna bhoolna → 26 (A). (C) $\lambda_{\max}$ hai — $(1,2)$ eigenvector nahi hai, aur 5.2 < 7 jo hona hi chahiye.

**Example 3 (NAT, medium):** A centered 3-feature data set has covariance $C = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 5 & 2 \\ 0 & 2 & 2 \end{pmatrix}$ (divisor $n$). The fraction of total variance retained by the first principal component alone is ______ (one decimal).

**Soch:** block-diagonal → blocks ke eigenvalues; ratio = top / trace.

**Solution:**
1. Block $(3)$ → $\lambda = 3$.
2. Block $\begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}$: $T = 7$, $D = 10 - 4 = 6$, $\lambda = 3.5 \pm 2.5 = 6, 1$.
3. Eigenvalues: $6, 3, 1$; total $= 10$ (= trace $3 + 5 + 2$ ✓).
4. Retained by PC1 $= 6/10 = 0.6$.

**Answer: 0.6.** (Bonus: PC1 se reconstruct karne par MSE $= 3 + 1 = 4$.)

**Galti kahan hoti hai:** largest diagonal 5 ko $\lambda_1$ maan ke $5/10 = 0.5$; ya lost fraction $0.4$ likh dena.

**Example 4 (NAT, hard):** Four points in the plane: $(1,1), (3,1), (3,5), (5,5)$. Using covariance with divisor $n$, the variance of the data along the first principal component is ______ (two decimals).

**Soch:** raw points → center → $C$ → 2×2 eigen formula.

**Solution:**
1. Mean $= (12/4, 12/4) = (3, 3)$.
2. Centered: $(-2,-2), (0,-2), (0,2), (2,2)$.
3. $C_{11} = 8/4 = 2$, $C_{12} = 8/4 = 2$, $C_{22} = 16/4 = 4$. $C = \begin{pmatrix} 2 & 2 \\ 2 & 4 \end{pmatrix}$.
4. $T = 6$, $D = 8 - 4 = 4$. $\lambda = 3 \pm \sqrt{9 - 4} = 3 \pm \sqrt5$.
5. $\lambda_{\max} = 3 + 2.236 = 5.236 \approx 5.24$. (PC1 $\approx (0.53, 0.85)$.)

**Answer: 5.24.**

**Galti kahan hoti hai:** center kiye bina $\frac1n\sum x x^\top = \begin{pmatrix} 11 & 11 \\ 11 & 13\end{pmatrix}$ lena → $\approx 23.05$. Ya divisor $n - 1 = 3$ lena → $6.98$ (question ne $n$ bola hai).

**Example 5 (MSQ, medium):** Which statements are correct?
- (A) A centered data matrix with $n = 8$ rows has singular values 4 and 2; with covariance $\frac1n X^\top X$ the variance along PC1 is 2.
- (B) LDA on 20-dimensional data with 4 classes gives at most 3 discriminant directions.
- (C) PCA without centering, on data clustered near $(50, 50)$, finds the direction of largest spread.
- (D) Multiplying one feature by 10 multiplies its variance by 10.

**Soch:** SVD → $\sigma^2/n$; LDA → $C - 1$; uncentered → mean direction; scaling → $c^2$.

**Solution:**
1. (A) $\lambda_1 = 4^2/8 = 2$ → sahi.
2. (B) $4 - 1 = 3$ → sahi.
3. (C) $\bar x\bar x^\top$ haavi → direction $\approx (1,1)/\sqrt2$ (mean ki taraf), spread wali nahi → galat.
4. (D) Variance $\times 10^2 = 100$ → galat.

**Answer: (A), (B).**

**Galti kahan hoti hai:** (A) me $\sigma = 4$ ko hi variance maan lena ya $\sigma/n = 0.5$ lena. (D) me linear sochna.

## Confusions clear karo

**Q:** PC1 ki variance aur total variance me kya farak?
**A:** PC1 ki variance = $\lambda_{\max}$ (sirf ek direction ka phailaav). Total variance = trace = saare $\lambda$ ka sum (saari directions milake).

**Q:** Eigenvector ka sign ulta aa jaaye to?
**A:** $u$ aur $-u$ same line hain; variance $u^\top C u$ same. PCA me sign arbitrary hai.

**Q:** $n$ aur $n-1$ me kab kya?
**A:** $n - 1$ sample covariance (unbiased) hai, $n$ simple average. Directions same, values thodi alag. Exam jo bole wahi; kuch na bole to aksar diya hua $C$ hi use hota hai.

**Q:** Reconstruction error sum of dropped eigenvalues kyun?
**A:** PCs orthonormal hain, to har centered point $= \sum_j (u_j^\top\tilde x)u_j$. Top $k$ rakhne par bacha hua hissa $\sum_{j>k}(u_j^\top \tilde x)u_j$, uska squared length $\sum_{j>k}(u_j^\top\tilde x)^2$. Average lo → $\sum_{j>k} u_j^\top C u_j = \sum_{j>k}\lambda_j$.

**Q:** PCA ke baad naye features kaun se hain?
**A:** Har point ke scores $u_1^\top\tilde x, \dots, u_k^\top\tilde x$. Ye purane features ke linear combinations hain aur aapas me uncorrelated hain.

**Q:** Classification se pehle PCA lagana safe hai?
**A:** Aksar madad karta hai (noise kam), par guarantee nahi: agar class-separating direction ki variance chhoti ho, PCA use phenk sakta hai. Tab LDA better.

## Khud try karo

1. $C = \begin{pmatrix} 4 & 2 \\ 2 & 1 \end{pmatrix}$ (centered data). Dono eigenvalues aur PC1 ka explained ratio?

<details><summary>Answer dekho</summary>

$T = 5$, $D = 4 - 4 = 0$ → $\lambda = 5, 0$. Ratio $= 5/5 = 1$. (Data poori tarah ek line par hai — direction $(2, 1)/\sqrt5$.)

</details>

2. 4 features, eigenvalues $8, 4, 2, 2$. Top 2 PCs rakhe. Retained fraction aur per-point reconstruction MSE?

<details><summary>Answer dekho</summary>

Total 16. Retained $= 12/16 = 0.75$. MSE $= 2 + 2 = 4$.

</details>

3. $C = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$. Direction $(1, -1)$ me variance? Ye kis PC ki direction hai?

<details><summary>Answer dekho</summary>

$u = (1,-1)/\sqrt2$: $u^\top C u = \frac12(3 - 1 - 1 + 3) = 2$. Ye $\lambda_{\min} = 2$ hai, to $(1,-1)$ PC2 hai.

</details>

4. Centered $X$, $n = 10$, singular values $10, 4, 2$. Covariance $\frac1n X^\top X$ ke eigenvalues aur PC1 explained ratio?

<details><summary>Answer dekho</summary>

$\lambda = 100/10, 16/10, 4/10 = 10, 1.6, 0.4$. Total 12. Ratio $= 10/12 \approx 0.833$.

</details>

5. 5 classes, 3 features. LDA max kitni directions?

<details><summary>Answer dekho</summary>

$\min(C - 1, d) = \min(4, 3) = 3$. ($C - 1$ upper bound hai, par features se zyada directions nahi ho sakti.)

</details>

## Ek page me

- Pehle center: $\tilde x = x - \bar x$; $C = \frac1n\sum\tilde x\tilde x^\top$ (ya diya hua divisor).
- Unit $u$ par variance $= u^\top C u$ — pehle normalise.
- PCs = $C$ ke orthonormal eigenvectors, $\lambda$ descending; PC1 variance $= \lambda_{\max}$.
- 2×2: $\lambda = T/2 \pm \sqrt{T^2/4 - D}$; block-diagonal → blocks alag; diagonal → axes.
- Total variance $= \operatorname{trace}(C) = \sum\lambda$.
- Explained ratio (top $k$) $= \sum_{j\le k}\lambda_j / \sum\lambda_j$; reconstruction MSE $= \sum_{j>k}\lambda_j$.
- SVD: centered $X = U\Sigma V^\top$, PCs = columns of $V$, $\lambda = \sigma^2/n$.
- Bina centering → top direction mean ki taraf.
- Feature × $c$ → variance × $c^2$; alag units → standardise.
- PCA unsupervised (max variance, $\le d$ directions); LDA supervised (Fisher ratio, $\le C - 1$ directions).

Revision ke liye **Short note** tab dekho.
