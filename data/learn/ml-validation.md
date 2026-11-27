# Cross-validation and data leakage

> **Time:** ~30 min · **Pehle aana chahiye:** training error vs test error ka basic idea, k-NN classifier kaise predict karta hai, mean aur MSE · **Day:** 48, 49

## Ye topic kyun?

Model banana aasaan hai; asli sawaal ye hai ki naye, kabhi na dekhe data par wo kitna accha chalega. Cross-validation (CV) is sawaal ka imaandaar jawab nikalne ka tarika hai, aur data leakage wo galti hai jo is jawab ko jhootha (bahut zyada optimistic) bana deti hai. GATE DA me yahan se mostly 1–2 mark ke sawaal aate hain: NAT me "kitni baar model train hua" ya "LOOCV error rate kitna hai", aur MCQ/MSQ me "kaunsa procedure leak karta hai" ya "LOOCV vs k-fold me kya sahi hai".

## Picture se samjho

Socho tumhare paas 100 students ke purane papers hain aur tum ek "marks predictor" bana rahe ho. Agar tum predictor ko unhi 100 papers par check karo jin par usne seekha, to wo ratta maar ke 100% dikha dega. Imaandaar check ke liye kuch papers chhupa ke rakhne padte hain. Problem: chhupaoge to seekhne ke liye data kam ho jaata hai. k-fold CV iska jugaad hai — data ko $k$ hisson (folds) me baanto, aur baari-baari har hissa ek baar "chhupa hua exam" bane.

<figure class="fig">
<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg">
<text x="10" y="39" style="fill:currentColor" font-size="13">Fit 1</text>
<rect x="70" y="20" width="72" height="28" style="fill:var(--mark)"/><rect x="150" y="20" width="72" height="28" fill="none" stroke="currentColor"/><rect x="230" y="20" width="72" height="28" fill="none" stroke="currentColor"/><rect x="310" y="20" width="72" height="28" fill="none" stroke="currentColor"/><rect x="390" y="20" width="72" height="28" fill="none" stroke="currentColor"/>
<text x="472" y="39" style="fill:currentColor" font-size="13">e1</text>
<text x="10" y="77" style="fill:currentColor" font-size="13">Fit 2</text>
<rect x="70" y="58" width="72" height="28" fill="none" stroke="currentColor"/><rect x="150" y="58" width="72" height="28" style="fill:var(--mark)"/><rect x="230" y="58" width="72" height="28" fill="none" stroke="currentColor"/><rect x="310" y="58" width="72" height="28" fill="none" stroke="currentColor"/><rect x="390" y="58" width="72" height="28" fill="none" stroke="currentColor"/>
<text x="472" y="77" style="fill:currentColor" font-size="13">e2</text>
<text x="10" y="115" style="fill:currentColor" font-size="13">Fit 3</text>
<rect x="70" y="96" width="72" height="28" fill="none" stroke="currentColor"/><rect x="150" y="96" width="72" height="28" fill="none" stroke="currentColor"/><rect x="230" y="96" width="72" height="28" style="fill:var(--mark)"/><rect x="310" y="96" width="72" height="28" fill="none" stroke="currentColor"/><rect x="390" y="96" width="72" height="28" fill="none" stroke="currentColor"/>
<text x="472" y="115" style="fill:currentColor" font-size="13">e3</text>
<text x="10" y="153" style="fill:currentColor" font-size="13">Fit 4</text>
<rect x="70" y="134" width="72" height="28" fill="none" stroke="currentColor"/><rect x="150" y="134" width="72" height="28" fill="none" stroke="currentColor"/><rect x="230" y="134" width="72" height="28" fill="none" stroke="currentColor"/><rect x="310" y="134" width="72" height="28" style="fill:var(--mark)"/><rect x="390" y="134" width="72" height="28" fill="none" stroke="currentColor"/>
<text x="472" y="153" style="fill:currentColor" font-size="13">e4</text>
<text x="10" y="191" style="fill:currentColor" font-size="13">Fit 5</text>
<rect x="70" y="172" width="72" height="28" fill="none" stroke="currentColor"/><rect x="150" y="172" width="72" height="28" fill="none" stroke="currentColor"/><rect x="230" y="172" width="72" height="28" fill="none" stroke="currentColor"/><rect x="310" y="172" width="72" height="28" fill="none" stroke="currentColor"/><rect x="390" y="172" width="72" height="28" style="fill:var(--mark)"/>
<text x="472" y="191" style="fill:currentColor" font-size="13">e5</text>
<rect x="70" y="214" width="16" height="14" style="fill:var(--mark)"/><text x="92" y="226" style="fill:currentColor" font-size="12">held-out (test) fold</text>
<rect x="250" y="214" width="16" height="14" fill="none" stroke="currentColor"/><text x="272" y="226" style="fill:currentColor" font-size="12">training folds → CV error = (e1+…+e5)/5</text>
</svg>
<figcaption>5-fold CV: har row ek alag fit hai. Har point exactly ek baar test me aata hai.</figcaption>
</figure>

Dhyan do: 5 rows = 5 alag model training (fits). Har fit me 4 folds par train, 1 par test. Har point kabhi na kabhi test hota hai, aur kabhi apne hi test me training ka hissa nahi hota. Aakhir me 5 errors ka average hi "CV error" hai.

Ab doosri picture: time series (jaise roz ki sales). Yahan future se seekh kar past predict karna cheating hai, kyunki deployment me future kabhi available nahi hota.

<figure class="fig">
<svg viewBox="0 0 540 210" xmlns="http://www.w3.org/2000/svg">
<text x="60" y="16" style="fill:currentColor" font-size="12">din (time) →</text>
<text x="4" y="45" style="fill:currentColor" font-size="12">t = 5</text>
<rect x="60" y="28" width="216" height="26" style="fill:var(--good)" opacity="0.5"/><rect x="280" y="28" width="40" height="26" style="fill:var(--mark)"/>
<text x="130" y="46" style="fill:currentColor" font-size="12">train: din 1–5</text><text x="284" y="46" style="fill:currentColor" font-size="11">din 6</text>
<text x="4" y="85" style="fill:currentColor" font-size="12">t = 6</text>
<rect x="60" y="68" width="260" height="26" style="fill:var(--good)" opacity="0.5"/><rect x="324" y="68" width="40" height="26" style="fill:var(--mark)"/>
<text x="150" y="86" style="fill:currentColor" font-size="12">train: din 1–6</text><text x="328" y="86" style="fill:currentColor" font-size="11">din 7</text>
<text x="4" y="125" style="fill:currentColor" font-size="12">t = 7</text>
<rect x="60" y="108" width="304" height="26" style="fill:var(--good)" opacity="0.5"/><rect x="368" y="108" width="40" height="26" style="fill:var(--mark)"/>
<text x="170" y="126" style="fill:currentColor" font-size="12">train: din 1–7</text><text x="372" y="126" style="fill:currentColor" font-size="11">din 8</text>
<text x="4" y="175" style="fill:currentColor" font-size="12">random</text>
<rect x="60" y="158" width="172" height="26" style="fill:var(--good)" opacity="0.5"/><rect x="236" y="158" width="40" height="26" style="fill:var(--bad)"/><rect x="280" y="158" width="216" height="26" style="fill:var(--good)" opacity="0.5"/>
<text x="240" y="176" style="fill:currentColor" font-size="11">test</text><text x="300" y="176" style="fill:currentColor" font-size="12">future se train = leak ✗</text>
<text x="60" y="204" style="fill:currentColor" font-size="12">Forward chaining: hamesha past par train, uske baad wale din par test.</text>
</svg>
<figcaption>Upar ki teen rows forward chaining hain (sahi). Neeche random fold: test din ke baad ka data training me chala gaya.</figcaption>
</figure>

Dhyan do: forward chaining me har row ek alag model hai, to models ki ginti = kitne $t$ values hain. Random fold wali row me test din ke "baad" ke din training me hain — model ko future pata hai, isliye score fake-high aata hai.

## Concept step-by-step

### 1. Train, validation, test — teen alag kaam

Data ke teen role hote hain:
- **Training set:** model ke parameters (jaise weights) yahin se seekhe jaate hain.
- **Validation set:** hyperparameters choose karne ke liye (jaise k-NN ka $k$, regularisation strength $\lambda$). Hyperparameter matlab wo setting jo training khud nahi seekhti, hum bahar se chunte hain.
- **Test set:** bilkul alag rakha hua; sirf ek baar, aakhir me, final number report karne ke liye.

<figure class="fig">
<svg viewBox="0 0 480 114" xmlns="http://www.w3.org/2000/svg">
<text x="414" y="18" text-anchor="middle" style="fill:var(--bad)" font-size="12">chhupa ke rakho</text>
<rect x="20" y="26" width="240" height="30" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><rect x="264" y="26" width="100" height="30" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><rect x="368" y="26" width="92" height="30" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--bad)" stroke-width="1.5" stroke-dasharray="5 3"/>
<text x="140" y="46" text-anchor="middle" style="fill:currentColor" font-size="13">Training</text><text x="314" y="46" text-anchor="middle" style="fill:currentColor" font-size="13">Validation</text><text x="414" y="46" text-anchor="middle" style="fill:currentColor" font-size="13">Test</text>
<text x="140" y="74" text-anchor="middle" style="fill:var(--good)" font-size="12">weights seekho</text><text x="314" y="74" text-anchor="middle" style="fill:var(--info)" font-size="12">k, λ chuno</text><text x="414" y="74" text-anchor="middle" style="fill:var(--mark)" font-size="12">final report</text>
<polyline points="20,82 20,88 364,88 364,82" fill="none" style="stroke:var(--muted)"/><polyline points="368,82 368,88 460,88 460,82" fill="none" style="stroke:var(--bad)"/>
<text x="192" y="106" text-anchor="middle" style="fill:var(--muted)" font-size="12">baar-baar use karo, model sudhaaro</text><text x="414" y="106" text-anchor="middle" style="fill:var(--bad)" font-size="12">sirf 1 baar</text>
</svg>
<figcaption>Ek hi data ke teen hisse, teen kaam. Training aur validation baar-baar use hote hain; test set aakhir tak band rehta hai aur sirf ek baar khulta hai.</figcaption>
</figure>

Agar test set ko baar-baar dekh kar model badloge, to wo bhi dheere-dheere "validation" ban jaata hai aur reported number optimistic ho jaata hai.

Dhyan do: test set "untouched until the single final report" — ye rule GATE me option ke roop me aata hai aur ye **sahi** procedure hai, leak nahi.

### 2. k-fold cross-validation

Ek hi validation split lucky ya unlucky ho sakta hai. Isliye: data ko $k$ barabar folds me baanto. Fold $i$ ke liye: baaki $k-1$ folds par train karo, fold $i$ par error $e_i$ nikaalo.

$$\text{CV error} = \frac{1}{k}\sum_{i=1}^{k} e_i$$

Har fit ka training size $= \frac{k-1}{k}\,n$.

Tiny example: $n = 100$, $k = 5$. Har fit 80 points par train, 20 par test. Agar fold errors $0.10, 0.12, 0.08, 0.10, 0.10$ hain to CV error $= 0.50/5 = 0.10$.

<figure class="fig">
<svg viewBox="0 0 460 184" xmlns="http://www.w3.org/2000/svg">
<text x="56" y="14" style="fill:currentColor" font-size="12">n = 100, k = 5: har fold me 20 points</text>
<text x="8" y="36" style="fill:currentColor" font-size="12">Fit 1</text><rect x="56" y="22" width="60" height="18" stroke="currentColor" style="fill:var(--mark)"/><rect x="120" y="22" width="60" height="18" fill="none" stroke="currentColor"/><rect x="184" y="22" width="60" height="18" fill="none" stroke="currentColor"/><rect x="248" y="22" width="60" height="18" fill="none" stroke="currentColor"/><rect x="312" y="22" width="60" height="18" fill="none" stroke="currentColor"/><text x="384" y="36" style="fill:currentColor" font-size="12">e = 0.10</text>
<text x="8" y="60" style="fill:currentColor" font-size="12">Fit 2</text><rect x="56" y="46" width="60" height="18" fill="none" stroke="currentColor"/><rect x="120" y="46" width="60" height="18" stroke="currentColor" style="fill:var(--mark)"/><rect x="184" y="46" width="60" height="18" fill="none" stroke="currentColor"/><rect x="248" y="46" width="60" height="18" fill="none" stroke="currentColor"/><rect x="312" y="46" width="60" height="18" fill="none" stroke="currentColor"/><text x="384" y="60" style="fill:currentColor" font-size="12">e = 0.12</text>
<text x="8" y="84" style="fill:currentColor" font-size="12">Fit 3</text><rect x="56" y="70" width="60" height="18" fill="none" stroke="currentColor"/><rect x="120" y="70" width="60" height="18" fill="none" stroke="currentColor"/><rect x="184" y="70" width="60" height="18" stroke="currentColor" style="fill:var(--mark)"/><rect x="248" y="70" width="60" height="18" fill="none" stroke="currentColor"/><rect x="312" y="70" width="60" height="18" fill="none" stroke="currentColor"/><text x="384" y="84" style="fill:currentColor" font-size="12">e = 0.08</text>
<text x="8" y="108" style="fill:currentColor" font-size="12">Fit 4</text><rect x="56" y="94" width="60" height="18" fill="none" stroke="currentColor"/><rect x="120" y="94" width="60" height="18" fill="none" stroke="currentColor"/><rect x="184" y="94" width="60" height="18" fill="none" stroke="currentColor"/><rect x="248" y="94" width="60" height="18" stroke="currentColor" style="fill:var(--mark)"/><rect x="312" y="94" width="60" height="18" fill="none" stroke="currentColor"/><text x="384" y="108" style="fill:currentColor" font-size="12">e = 0.10</text>
<text x="8" y="132" style="fill:currentColor" font-size="12">Fit 5</text><rect x="56" y="118" width="60" height="18" fill="none" stroke="currentColor"/><rect x="120" y="118" width="60" height="18" fill="none" stroke="currentColor"/><rect x="184" y="118" width="60" height="18" fill="none" stroke="currentColor"/><rect x="248" y="118" width="60" height="18" fill="none" stroke="currentColor"/><rect x="312" y="118" width="60" height="18" stroke="currentColor" style="fill:var(--mark)"/><text x="384" y="132" style="fill:currentColor" font-size="12">e = 0.10</text>
<rect x="56" y="144" width="14" height="12" stroke="currentColor" style="fill:var(--mark)"/><text x="76" y="155" style="fill:currentColor" font-size="12">test: 20 points</text><rect x="216" y="144" width="14" height="12" fill="none" stroke="currentColor"/><text x="236" y="155" style="fill:currentColor" font-size="12">train: 80 points</text>
<text x="56" y="176" style="fill:var(--mark)" font-size="13">CV error = 0.50 / 5 = 0.10 (fits = 5)</text>
</svg>
<figcaption>Har row ek fit: 80 points par train, rangeen fold (20 points) par test. 5 fits ke errors ka average = CV error 0.10.</figcaption>
</figure>

Dhyan do: 5-fold me fits 5 hain, $n/5$ nahi. $n/5 = 20$ to ek fold ka size hai.

### 3. Fits ginna (GATE ka favourite NAT)

Agar $m$ candidate settings compare kar rahe ho (jaise $\lambda$ ki 4 values), to har candidate ke liye poora $k$-fold chalega:

$$\text{fits} = k \times m \;(+1 \text{ agar best setting ko poore data par dobara train karna gina jaaye})$$

Kyun? Har candidate ka apna CV error chahiye, aur ek CV error ke liye $k$ fits lagte hain. Aakhir me jeetne wali setting ko poore training data par ek baar refit karte hain — wo extra 1 hai.

Tiny example: 4 candidates, 5-fold, phir refit: $5 \times 4 + 1 = 21$.

<figure class="fig">
<svg viewBox="0 0 440 150" xmlns="http://www.w3.org/2000/svg">
<text x="50" y="14" style="fill:currentColor" font-size="12">har candidate ka poora 5-fold</text>
<text x="14" y="36" style="fill:currentColor" font-size="13">λ₁</text><rect x="50" y="22" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="70" y="36" text-anchor="middle" style="fill:currentColor" font-size="12">1</text><rect x="94" y="22" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="114" y="36" text-anchor="middle" style="fill:currentColor" font-size="12">2</text><rect x="138" y="22" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="158" y="36" text-anchor="middle" style="fill:currentColor" font-size="12">3</text><rect x="182" y="22" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="202" y="36" text-anchor="middle" style="fill:currentColor" font-size="12">4</text><rect x="226" y="22" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="246" y="36" text-anchor="middle" style="fill:currentColor" font-size="12">5</text><text x="280" y="36" style="fill:var(--info)" font-size="12">5 fits</text>
<text x="14" y="60" style="fill:currentColor" font-size="13">λ₂</text><rect x="50" y="46" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="70" y="60" text-anchor="middle" style="fill:currentColor" font-size="12">6</text><rect x="94" y="46" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="114" y="60" text-anchor="middle" style="fill:currentColor" font-size="12">7</text><rect x="138" y="46" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="158" y="60" text-anchor="middle" style="fill:currentColor" font-size="12">8</text><rect x="182" y="46" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="202" y="60" text-anchor="middle" style="fill:currentColor" font-size="12">9</text><rect x="226" y="46" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="246" y="60" text-anchor="middle" style="fill:currentColor" font-size="12">10</text><text x="280" y="60" style="fill:var(--info)" font-size="12">5 fits</text>
<text x="14" y="84" style="fill:currentColor" font-size="13">λ₃</text><rect x="50" y="70" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="70" y="84" text-anchor="middle" style="fill:currentColor" font-size="12">11</text><rect x="94" y="70" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="114" y="84" text-anchor="middle" style="fill:currentColor" font-size="12">12</text><rect x="138" y="70" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="158" y="84" text-anchor="middle" style="fill:currentColor" font-size="12">13</text><rect x="182" y="70" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="202" y="84" text-anchor="middle" style="fill:currentColor" font-size="12">14</text><rect x="226" y="70" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="246" y="84" text-anchor="middle" style="fill:currentColor" font-size="12">15</text><text x="280" y="84" style="fill:var(--info)" font-size="12">5 fits</text>
<text x="14" y="108" style="fill:currentColor" font-size="13">λ₄</text><rect x="50" y="94" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="70" y="108" text-anchor="middle" style="fill:currentColor" font-size="12">16</text><rect x="94" y="94" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="114" y="108" text-anchor="middle" style="fill:currentColor" font-size="12">17</text><rect x="138" y="94" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="158" y="108" text-anchor="middle" style="fill:currentColor" font-size="12">18</text><rect x="182" y="94" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="202" y="108" text-anchor="middle" style="fill:currentColor" font-size="12">19</text><rect x="226" y="94" width="40" height="18" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><text x="246" y="108" text-anchor="middle" style="fill:currentColor" font-size="12">20</text><text x="280" y="108" style="fill:var(--info)" font-size="12">5 fits</text>
<rect x="50" y="124" width="40" height="18" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)"/><text x="70" y="138" text-anchor="middle" style="fill:currentColor" font-size="12">21</text><text x="100" y="138" style="fill:var(--mark)" font-size="12">refit: best λ, poora data</text>
<polyline points="334,24 340,24 340,110 334,110" fill="none" style="stroke:var(--info)"/><text x="350" y="72" style="fill:var(--info)" font-size="12">4 × 5 = 20</text>
<text x="318" y="138" style="fill:var(--mark)" font-size="13">20 + 1 = 21</text>
</svg>
<figcaption>Har dabba ek model training hai. 4 candidates × 5 folds = 20 fits; jeetne wali setting ka refit ek aur, total 21.</figcaption>
</figure>

Grid search me candidates = grid ke combinations. $C \in \{3 \text{ values}\}$ aur $\gamma \in \{4 \text{ values}\}$ ho to $m = 3 \times 4 = 12$.

Dhyan do: question padho — "not counting the final refit" likha ho to +1 mat karo; "then refits once" likha ho to zaroor karo.

### 4. LOOCV (leave-one-out)

LOOCV matlab $k = n$: har fold me sirf ek point. To $n$ fits, har fit $n-1$ points par.

<figure class="fig">
<svg viewBox="0 0 460 126" xmlns="http://www.w3.org/2000/svg">
<text x="8" y="22" style="fill:currentColor" font-size="12">Fit 1</text><circle cx="74" cy="18" r="6.5" style="fill:var(--mark)"/><circle cx="98" cy="18" r="6.5" fill="none" stroke="currentColor"/><circle cx="122" cy="18" r="6.5" fill="none" stroke="currentColor"/><circle cx="146" cy="18" r="6.5" fill="none" stroke="currentColor"/><circle cx="170" cy="18" r="6.5" fill="none" stroke="currentColor"/><circle cx="194" cy="18" r="6.5" fill="none" stroke="currentColor"/>
<text x="8" y="41" style="fill:currentColor" font-size="12">Fit 2</text><circle cx="74" cy="37" r="6.5" fill="none" stroke="currentColor"/><circle cx="98" cy="37" r="6.5" style="fill:var(--mark)"/><circle cx="122" cy="37" r="6.5" fill="none" stroke="currentColor"/><circle cx="146" cy="37" r="6.5" fill="none" stroke="currentColor"/><circle cx="170" cy="37" r="6.5" fill="none" stroke="currentColor"/><circle cx="194" cy="37" r="6.5" fill="none" stroke="currentColor"/>
<text x="8" y="60" style="fill:currentColor" font-size="12">Fit 3</text><circle cx="74" cy="56" r="6.5" fill="none" stroke="currentColor"/><circle cx="98" cy="56" r="6.5" fill="none" stroke="currentColor"/><circle cx="122" cy="56" r="6.5" style="fill:var(--mark)"/><circle cx="146" cy="56" r="6.5" fill="none" stroke="currentColor"/><circle cx="170" cy="56" r="6.5" fill="none" stroke="currentColor"/><circle cx="194" cy="56" r="6.5" fill="none" stroke="currentColor"/>
<text x="8" y="79" style="fill:currentColor" font-size="12">Fit 4</text><circle cx="74" cy="75" r="6.5" fill="none" stroke="currentColor"/><circle cx="98" cy="75" r="6.5" fill="none" stroke="currentColor"/><circle cx="122" cy="75" r="6.5" fill="none" stroke="currentColor"/><circle cx="146" cy="75" r="6.5" style="fill:var(--mark)"/><circle cx="170" cy="75" r="6.5" fill="none" stroke="currentColor"/><circle cx="194" cy="75" r="6.5" fill="none" stroke="currentColor"/>
<text x="8" y="98" style="fill:currentColor" font-size="12">Fit 5</text><circle cx="74" cy="94" r="6.5" fill="none" stroke="currentColor"/><circle cx="98" cy="94" r="6.5" fill="none" stroke="currentColor"/><circle cx="122" cy="94" r="6.5" fill="none" stroke="currentColor"/><circle cx="146" cy="94" r="6.5" fill="none" stroke="currentColor"/><circle cx="170" cy="94" r="6.5" style="fill:var(--mark)"/><circle cx="194" cy="94" r="6.5" fill="none" stroke="currentColor"/>
<text x="8" y="117" style="fill:currentColor" font-size="12">Fit 6</text><circle cx="74" cy="113" r="6.5" fill="none" stroke="currentColor"/><circle cx="98" cy="113" r="6.5" fill="none" stroke="currentColor"/><circle cx="122" cy="113" r="6.5" fill="none" stroke="currentColor"/><circle cx="146" cy="113" r="6.5" fill="none" stroke="currentColor"/><circle cx="170" cy="113" r="6.5" fill="none" stroke="currentColor"/><circle cx="194" cy="113" r="6.5" style="fill:var(--mark)"/>
<text x="236" y="24" style="fill:var(--mark)" font-size="13">n = 6 points → 6 fits</text>
<text x="236" y="50" style="fill:currentColor" font-size="12">train size = n − 1 = 5</text>
<text x="236" y="76" style="fill:currentColor" font-size="12">test = 1 chhoda hua point</text>
<text x="236" y="102" style="fill:currentColor" font-size="12">shuffle nahi → har run same</text>
</svg>
<figcaption>LOOCV: har fit me ek hi point bahar (rangeen), baaki n − 1 par train. Fits = n (yahan 6), n − 1 nahi.</figcaption>
</figure>

- **Fits:** $n$ per candidate, to $m$ candidates ke liye $nm$. (Trap: $n-1$ fits nahi — $n-1$ training size hai.)
- **Deterministic:** ek point ko chhodne ka ek hi tarika hai, to har run me same answer. k-fold me shuffle random hota hai, LOOCV me nahi.
- **Bias kam:** har training set lagbhag poora data ($n-1$), to estimate "pessimistic" nahi hota.
- **Variance zyada ho sakta hai:** $n$ training sets lagbhag identical hain, to unke errors aapas me bahut correlated hain; average karne se variance utna kam nahi hota.
- **Mehenga:** $n$ fits.

Tiny example: $n = 50$, 3 models compare, no refit: $50 \times 3 = 150$ fits.

Dhyan do: "LOOCV randomised hai" wala option hamesha galat hai.

### 5. Bada $k$ kya karta hai?

Training size $\frac{k-1}{k}n$: $k=5 \Rightarrow 0.8n$, $k=10 \Rightarrow 0.9n$, $k=n \Rightarrow n-1$. To $k$ badhao to training sets **bade** hote hain, isliye estimate kam pessimistic (kam bias), lekin fits zyada (zyada computation).

<figure class="fig">
<svg viewBox="0 0 480 128" xmlns="http://www.w3.org/2000/svg">
<text x="64" y="14" style="fill:var(--muted)" font-size="12">poora data (n points)</text>
<text x="8" y="37" style="fill:currentColor" font-size="12">k = 5</text><rect x="64" y="22" width="224" height="20" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><rect x="288" y="22" width="56" height="20" stroke="currentColor" style="fill:var(--mark)"/><text x="176" y="37" text-anchor="middle" style="fill:currentColor" font-size="12">train 0.8n</text><text x="356" y="37" style="fill:var(--info)" font-size="12">5 fits</text>
<text x="8" y="65" style="fill:currentColor" font-size="12">k = 10</text><rect x="64" y="50" width="252" height="20" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><rect x="316" y="50" width="28" height="20" stroke="currentColor" style="fill:var(--mark)"/><text x="190" y="65" text-anchor="middle" style="fill:currentColor" font-size="12">train 0.9n</text><text x="356" y="65" style="fill:var(--info)" font-size="12">10 fits</text>
<text x="8" y="93" style="fill:currentColor" font-size="12">k = n</text><rect x="64" y="78" width="274.4" height="20" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><rect x="338.4" y="78" width="5.6" height="20" stroke="currentColor" style="fill:var(--mark)"/><text x="201.2" y="93" text-anchor="middle" style="fill:currentColor" font-size="12">train n − 1</text><text x="356" y="93" style="fill:var(--info)" font-size="12">n fits</text>
<text x="64" y="120" style="fill:var(--mark)" font-size="12">k bada → training set bada (kam bias), fits zyada</text>
</svg>
<figcaption>k badhao to hara (training) hissa poore data ke kareeb pahunchta hai — estimate kam pessimistic. Keemat: utne hi zyada fits.</figcaption>
</figure>

Kyun pessimistic? Final model poore data par train hoga; CV me model thode kam data par train hua, to thoda kharab perform karta hai. Ye gap $k$ badhne par ghatta hai.

Dhyan do: "fewer folds" se CV thoda pessimistic hota hai, wildly optimistic nahi. Wildly optimistic ka matlab leakage hai.

### 6. LOOCV ke saath k-NN

k-NN (k nearest neighbours) ek naye point ko uske sabse paas ke training points ki majority class deta hai. LOOCV me jab point $x_i$ test ho raha hai, wo training me nahi hai — to uska neighbour **khud wo nahi ho sakta**.

Isliye 1-NN ka **training error hamesha 0** hota hai (har point ka sabse paas wala point wo khud hai, distance 0), lekin LOOCV error 0 nahi hota.

Tiny example: points $x = 1(A), 2(A), 5(B)$. LOOCV: $x=1$ ka nearest (khud ko chhod ke) $2$ → A ✓. $x=2$ ka nearest $1$ → A ✓. $x=5$ ka nearest $2$ → A, par asli B ✗. Error rate $= 1/3 \approx 0.33$.

<figure class="fig">
<svg viewBox="0 0 460 168" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="ml-validation-s6-ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--good)"/></marker></defs><defs><marker id="ml-validation-s6-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--bad)"/></marker></defs>
<line x1="40" y1="92" x2="420" y2="92" style="stroke:var(--muted)"/>
<circle cx="80" cy="92" r="12" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/><circle cx="150" cy="92" r="12" style="fill:var(--info);fill-opacity:0.2;stroke:var(--info)"/><circle cx="360" cy="92" r="12" style="fill:var(--mark);fill-opacity:0.2;stroke:var(--mark)"/>
<text x="80" y="97" text-anchor="middle" style="fill:currentColor" font-size="13">A</text><text x="150" y="97" text-anchor="middle" style="fill:currentColor" font-size="13">A</text><text x="360" y="97" text-anchor="middle" style="fill:currentColor" font-size="13">B</text>
<text x="62" y="114" text-anchor="end" style="fill:currentColor" font-size="12">x = 1</text><text x="168" y="114" style="fill:currentColor" font-size="12">x = 2</text><text x="360" y="122" text-anchor="middle" style="fill:currentColor" font-size="12">x = 5</text>
<path d="M 84,78 Q 115,50 145,77" fill="none" style="stroke:var(--good)" stroke-width="2" marker-end="url(#ml-validation-s6-ok)"/>
<path d="M 146,106 Q 115,134 85,107" fill="none" style="stroke:var(--good)" stroke-width="2" marker-end="url(#ml-validation-s6-ok)"/>
<path d="M 356,78 Q 255,10 157,76" fill="none" style="stroke:var(--bad)" stroke-width="2" marker-end="url(#ml-validation-s6-no)"/>
<text x="115" y="54" text-anchor="middle" style="fill:var(--good)" font-size="12">A ✓</text><text x="115" y="138" text-anchor="middle" style="fill:var(--good)" font-size="12">A ✓</text>
<text x="268" y="28" text-anchor="middle" style="fill:var(--bad)" font-size="12">5 ka nearest 2 → A, asli B ✗</text>
<text x="40" y="160" style="fill:var(--mark)" font-size="13">LOOCV error = 1/3 ≈ 0.33</text><text x="250" y="160" style="fill:var(--muted)" font-size="12">1-NN training error = 0</text>
</svg>
<figcaption>Teer = khud ko chhod kar sabse paas wala point. 1 aur 2 ek doosre se sahi label paate hain; 5 ka nearest 2 hai (A), par 5 asal me B hai — 3 me se 1 galti.</figcaption>
</figure>

Dhyan do: answer "error rate" maanga ho to galat points / total do, accuracy ya count nahi.

### 7. LOOCV ke saath mean predictor (shortcut)

Mean predictor input ignore karta hai aur har point ke liye training targets ka mean bolta hai. LOOCV me $y_i$ chhodo; baaki $n-1$ ka mean:

$$\bar y_{-i} = \frac{n\bar y - y_i}{n-1}$$

Residual:

$$y_i - \bar y_{-i} = \frac{(n-1)y_i - n\bar y + y_i}{n-1} = \frac{n}{n-1}(y_i - \bar y)$$

To har residual training residual ka $\frac{n}{n-1}$ guna hai, aur square karke average:

$$\text{LOOCV MSE} = \left(\frac{n}{n-1}\right)^2 \times \text{training MSE}, \qquad \text{training MSE} = \frac{1}{n}\sum (y_i - \bar y)^2$$

Tiny example: $y = 3, 5, 10$, $\bar y = 6$. Training MSE $= (9 + 1 + 16)/3 = 26/3 \approx 8.667$. LOOCV MSE $= (3/2)^2 \times 26/3 = 19.5$.
Direct check: 3 chhodo → mean 7.5, residual $-4.5$, square 20.25. 5 chhodo → mean 6.5, residual $-1.5$, square 2.25. 10 chhodo → mean 4, residual 6, square 36. Average $= 58.5/3 = 19.5$ ✓.

<figure class="fig">
<svg viewBox="0 0 470 162" xmlns="http://www.w3.org/2000/svg">
<text x="8" y="34" style="fill:currentColor" font-size="12">training</text><line x1="120" y1="30" x2="312" y2="30" style="stroke:var(--muted)"/><circle cx="132" cy="30" r="4" fill="currentColor"/><circle cx="180" cy="30" r="4" fill="currentColor"/><circle cx="300" cy="30" r="4" fill="currentColor"/><line x1="204" y1="22" x2="204" y2="38" style="stroke:var(--info)" stroke-width="2.5"/>
<text x="132" y="18" text-anchor="middle" style="fill:currentColor" font-size="12">3</text><text x="180" y="18" text-anchor="middle" style="fill:currentColor" font-size="12">5</text><text x="300" y="18" text-anchor="middle" style="fill:currentColor" font-size="12">10</text><text x="209" y="18" style="fill:var(--info)" font-size="12">ȳ = 6</text>
<text x="322" y="34" style="fill:currentColor" font-size="12">resid: −3, −1, 4</text>
<text x="8" y="68" style="fill:currentColor" font-size="12">3 chhodo</text><line x1="120" y1="64" x2="312" y2="64" style="stroke:var(--muted)"/><line x1="132" y1="64" x2="240" y2="64" style="stroke:var(--bad)" stroke-width="3"/><circle cx="180" cy="64" r="3" style="fill:var(--muted)"/><circle cx="300" cy="64" r="3" style="fill:var(--muted)"/><circle cx="132" cy="64" r="5" style="fill:var(--mark)"/><line x1="240" y1="56" x2="240" y2="72" style="stroke:var(--info)" stroke-width="2.5"/><text x="240" y="53" text-anchor="middle" style="fill:var(--info)" font-size="11">7.5</text><text x="322" y="68" style="fill:var(--bad)" font-size="12">−4.5 = 1.5 × (−3)</text>
<text x="8" y="98" style="fill:currentColor" font-size="12">5 chhodo</text><line x1="120" y1="94" x2="312" y2="94" style="stroke:var(--muted)"/><line x1="180" y1="94" x2="216" y2="94" style="stroke:var(--bad)" stroke-width="3"/><circle cx="132" cy="94" r="3" style="fill:var(--muted)"/><circle cx="300" cy="94" r="3" style="fill:var(--muted)"/><circle cx="180" cy="94" r="5" style="fill:var(--mark)"/><line x1="216" y1="86" x2="216" y2="102" style="stroke:var(--info)" stroke-width="2.5"/><text x="216" y="83" text-anchor="middle" style="fill:var(--info)" font-size="11">6.5</text><text x="322" y="98" style="fill:var(--bad)" font-size="12">−1.5 = 1.5 × (−1)</text>
<text x="8" y="128" style="fill:currentColor" font-size="12">10 chhodo</text><line x1="120" y1="124" x2="312" y2="124" style="stroke:var(--muted)"/><line x1="300" y1="124" x2="156" y2="124" style="stroke:var(--bad)" stroke-width="3"/><circle cx="132" cy="124" r="3" style="fill:var(--muted)"/><circle cx="180" cy="124" r="3" style="fill:var(--muted)"/><circle cx="300" cy="124" r="5" style="fill:var(--mark)"/><line x1="156" y1="116" x2="156" y2="132" style="stroke:var(--info)" stroke-width="2.5"/><text x="156" y="113" text-anchor="middle" style="fill:var(--info)" font-size="11">4</text><text x="322" y="128" style="fill:var(--bad)" font-size="12">6 = 1.5 × 4</text>
<text x="120" y="154" style="fill:var(--mark)" font-size="13">LOOCV MSE = (3/2)² × 26/3 = 19.5</text>
</svg>
<figcaption>Jis point ko chhoda, baaki ka mean (neeli tick) usse aur door khisak jaata hai. Isliye har LOOCV residual (laal) training residual ka n/(n − 1) = 1.5 guna hai.</figcaption>
</figure>

Dhyan do: training MSE me divide by $n$ hai (sample variance wala $n-1$ nahi). LOOCV error hamesha training error se bada hai.

### 8. Data leakage kya hai?

**Leakage** = koi bhi information jo evaluation (validation/test) rows se, future se, ya label se training tak pahunch jaaye. Result: CV score bahut acha, deployment me dhadaam.

Teen main roop:
1. **Preprocessing leak:** scaler (mean/SD), imputer (missing value ka mean), feature selection (label se correlated features chunna), oversampling (SMOTE), hyperparameter tuning — inme se kuch bhi poore data par fit kiya, phir CV chalaya. Held-out fold ki values ne preprocessing ko influence kar diya.
2. **Target/future leak:** aisa feature jo outcome ke **baad** record hota hai (jaise "refund issued" complaint predict karne ke liye). Deployment ke time ye feature hoga hi nahi.
3. **Related rows leak:** ek patient ke 5 scans; kuch train me, kuch test me. Model patient ko "pehchaan" leta hai, bimari ko nahi.

<figure class="fig">
<svg viewBox="0 0 480 182" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="ml-validation-s8-leak" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--bad)"/></marker></defs><defs><marker id="ml-validation-s8-ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--good)"/></marker></defs>
<rect x="90" y="34" width="240" height="24" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><rect x="334" y="34" width="90" height="24" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)"/>
<text x="210" y="51" text-anchor="middle" style="fill:currentColor" font-size="12">training folds</text><text x="379" y="51" text-anchor="middle" style="fill:currentColor" font-size="12">held-out</text>
<rect x="90" y="124" width="240" height="24" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><rect x="334" y="124" width="90" height="24" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)"/>
<text x="210" y="141" text-anchor="middle" style="fill:currentColor" font-size="12">training folds</text><text x="379" y="141" text-anchor="middle" style="fill:currentColor" font-size="12">held-out</text>
<text x="8" y="51" style="fill:var(--bad)" font-size="13">Galat ✗</text><text x="8" y="141" style="fill:var(--good)" font-size="13">Sahi ✓</text>
<path d="M 379,32 Q 305,6 233,31" fill="none" style="stroke:var(--bad)" stroke-width="2" marker-end="url(#ml-validation-s8-leak)"/><text x="394" y="22" style="fill:var(--bad)" font-size="12">leak ✗</text>
<polyline points="90,62 90,68 424,68 424,62" fill="none" style="stroke:var(--bad)"/>
<text x="257" y="84" text-anchor="middle" style="fill:var(--bad)" font-size="12">scaler fit: poora data (held-out bhi)</text>
<path d="M 232,122 Q 305,106 377,121" fill="none" style="stroke:var(--good)" stroke-width="2" marker-end="url(#ml-validation-s8-ok)"/><text x="305" y="106" text-anchor="middle" style="fill:var(--good)" font-size="12">sirf apply</text>
<polyline points="90,152 90,158 330,158 330,152" fill="none" style="stroke:var(--good)"/>
<text x="210" y="174" text-anchor="middle" style="fill:var(--good)" font-size="12">scaler fit: sirf training folds</text>
</svg>
<figcaption>Leak = held-out fold ki information ulta training me pahunch gayi. Sahi tarika: jo bhi data se seekha jaaye wo sirf training folds par fit ho, held-out par sirf apply.</figcaption>
</figure>

**Fix:** har cheez jo data se seekhi jaati hai, **sirf training folds par fit** karo, aur wahi fitted transform held-out fold par **apply** karo (held-out par alag se fit mat karo). Ye sab ek pipeline ke andar, har fold me dobara.

Dhyan do: "held-out fold par alag scaler fit karo" bhi galat hai — test time par label/stats wahi use hone chahiye jo training se aaye.

### 9. Group k-fold aur forward chaining

- **Group k-fold:** related rows (same patient/user) ek hi fold me. Isse har test patient model ke liye bilkul naya hota hai — deployment jaisa.
- **Stratified k-fold:** har fold me class ratio same rakhta hai. Ye label balance ke liye hai; patient leak ko nahi rokta.
- **Forward chaining (time series):** $t = a, a+1, \dots, b$ ke liye din $1..t$ par train, din $t+1$ par test. Models $= b - a + 1$.

Tiny example: $t = 60, \dots, 99$ → $99 - 60 + 1 = 40$ models.

<figure class="fig">
<svg viewBox="0 0 470 202" xmlns="http://www.w3.org/2000/svg">
<text x="8" y="14" style="fill:currentColor" font-size="12">Group k-fold (P = patient):</text>
<rect x="8" y="22" width="40" height="22" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><rect x="50" y="22" width="40" height="22" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><rect x="92" y="22" width="40" height="22" style="fill:var(--info);fill-opacity:0.15;stroke:var(--info)"/><rect x="134" y="22" width="40" height="22" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)"/><rect x="176" y="22" width="40" height="22" style="fill:var(--mark);fill-opacity:0.15;stroke:var(--mark)"/><rect x="218" y="22" width="40" height="22" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><rect x="260" y="22" width="40" height="22" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><rect x="302" y="22" width="40" height="22" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/>
<text x="28" y="38" text-anchor="middle" style="fill:currentColor" font-size="12">P1</text><text x="70" y="38" text-anchor="middle" style="fill:currentColor" font-size="12">P1</text><text x="112" y="38" text-anchor="middle" style="fill:currentColor" font-size="12">P1</text><text x="154" y="38" text-anchor="middle" style="fill:currentColor" font-size="12">P2</text><text x="196" y="38" text-anchor="middle" style="fill:currentColor" font-size="12">P2</text><text x="238" y="38" text-anchor="middle" style="fill:currentColor" font-size="12">P3</text><text x="280" y="38" text-anchor="middle" style="fill:currentColor" font-size="12">P3</text><text x="322" y="38" text-anchor="middle" style="fill:currentColor" font-size="12">P3</text>
<polyline points="8,48 8,53 132,53 132,48" fill="none" style="stroke:var(--info)"/><polyline points="134,48 134,53 216,53 216,48" fill="none" style="stroke:var(--mark)"/><polyline points="218,48 218,53 342,53 342,48" fill="none" style="stroke:var(--good)"/>
<text x="70" y="69" text-anchor="middle" style="fill:currentColor" font-size="12">fold 1</text><text x="175" y="69" text-anchor="middle" style="fill:currentColor" font-size="12">fold 2</text><text x="280" y="69" text-anchor="middle" style="fill:currentColor" font-size="12">fold 3</text>
<text x="352" y="34" style="fill:var(--mark)" font-size="12">ek patient =</text><text x="352" y="51" style="fill:var(--mark)" font-size="12">ek hi fold</text>
<text x="8" y="98" style="fill:currentColor" font-size="12">Forward chaining:</text>
<text x="8" y="120" style="fill:currentColor" font-size="12">t = 60</text><rect x="64" y="106" width="180" height="19" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><rect x="247" y="106" width="34" height="19" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)"/><text x="154" y="120" text-anchor="middle" style="fill:currentColor" font-size="12">train: din 1–60</text><text x="264" y="120" text-anchor="middle" style="fill:currentColor" font-size="12">61</text>
<text x="8" y="144" style="fill:currentColor" font-size="12">t = 61</text><rect x="64" y="130" width="190" height="19" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><rect x="257" y="130" width="34" height="19" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)"/><text x="159" y="144" text-anchor="middle" style="fill:currentColor" font-size="12">train: din 1–61</text><text x="274" y="144" text-anchor="middle" style="fill:currentColor" font-size="12">62</text>
<text x="8" y="190" style="fill:currentColor" font-size="12">t = 99</text><rect x="64" y="176" width="300" height="19" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><rect x="367" y="176" width="34" height="19" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)"/><text x="214" y="190" text-anchor="middle" style="fill:currentColor" font-size="12">train: din 1–99</text><text x="384" y="190" text-anchor="middle" style="fill:currentColor" font-size="12">100</text>
<text x="26" y="166" text-anchor="middle" style="fill:currentColor" font-size="13">⋮</text><text x="64" y="167" style="fill:var(--mark)" font-size="13">models = 99 − 60 + 1 = 40</text>
</svg>
<figcaption>Upar: ek patient ki saari rows ek hi fold me, to test patient hamesha naya. Neeche: hamesha past par train, agle din par test; t = 60 se 99 tak har t ek model, kul 40.</figcaption>
</figure>

Dhyan do: $99 - 60 = 39$ likhna classic off-by-one galti hai; dono ends count hote hain.

### 10. Symptom se diagnosis

| Symptom | Matlab |
|---|---|
| CV score bahut high, deployment me bahut low, data distribution same | leakage |
| CV me bhi low, train me bhi low | high bias (underfit) |
| Train high, CV low | overfit (high variance) |

<figure class="fig">
<svg viewBox="0 0 480 164" xmlns="http://www.w3.org/2000/svg">
<line x1="18" y1="104" x2="142" y2="104" stroke="currentColor"/><rect x="30" y="24.8" width="44" height="79.2" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)"/><text x="52" y="19.8" text-anchor="middle" style="fill:currentColor" font-size="12">99%</text><text x="52" y="119" text-anchor="middle" style="fill:var(--muted)" font-size="12">CV</text><rect x="86" y="55.2" width="44" height="48.8" style="fill:var(--bad);fill-opacity:0.3;stroke:var(--bad)"/><text x="108" y="50.2" text-anchor="middle" style="fill:currentColor" font-size="12">61%</text><text x="108" y="119" text-anchor="middle" style="fill:var(--muted)" font-size="12">deploy</text>
<text x="80" y="139" text-anchor="middle" style="fill:var(--bad)" font-size="13">leakage</text><text x="80" y="156" text-anchor="middle" style="fill:var(--muted)" font-size="12">CV ≫ deployment</text>
<line x1="178" y1="104" x2="302" y2="104" stroke="currentColor"/><rect x="190" y="70" width="44" height="34" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)"/><text x="212" y="65" text-anchor="middle" style="fill:currentColor" font-size="12">low</text><text x="212" y="119" text-anchor="middle" style="fill:var(--muted)" font-size="12">train</text><rect x="246" y="74" width="44" height="30" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)"/><text x="268" y="69" text-anchor="middle" style="fill:currentColor" font-size="12">low</text><text x="268" y="119" text-anchor="middle" style="fill:var(--muted)" font-size="12">CV</text>
<text x="240" y="139" text-anchor="middle" style="fill:currentColor" font-size="13">underfit</text><text x="240" y="156" text-anchor="middle" style="fill:var(--muted)" font-size="12">dono low</text>
<line x1="338" y1="104" x2="462" y2="104" stroke="currentColor"/><rect x="350" y="28" width="44" height="76" style="fill:var(--info);fill-opacity:0.3;stroke:var(--info)"/><text x="372" y="23" text-anchor="middle" style="fill:currentColor" font-size="12">high</text><text x="372" y="119" text-anchor="middle" style="fill:var(--muted)" font-size="12">train</text><rect x="406" y="68" width="44" height="36" style="fill:var(--mark);fill-opacity:0.3;stroke:var(--mark)"/><text x="428" y="63" text-anchor="middle" style="fill:currentColor" font-size="12">low</text><text x="428" y="119" text-anchor="middle" style="fill:var(--muted)" font-size="12">CV</text>
<text x="400" y="139" text-anchor="middle" style="fill:currentColor" font-size="13">overfit</text><text x="400" y="156" text-anchor="middle" style="fill:var(--muted)" font-size="12">train ≫ CV</text>
</svg>
<figcaption>Bars = score (ooncha = accha). CV bahut high par deployment me dhadaam = leakage. Train aur CV dono low = underfit. Train high, CV low = overfit.</figcaption>
</figure>

Dhyan do: high bias CV me bhi kharab dikhta hai, isliye "CV 99%, deployment 61%" kabhi high bias nahi hai.

## Solved examples

**Example 1 (NAT, easy):** An SVM is tuned by grid search over $C \in \{0.1, 1, 10\}$ and $\gamma \in \{0.01, 0.1, 1, 10\}$ using 5-fold cross-validation. The best pair is then refitted once on the full training set. The total number of SVM trainings is ______.

**Soch:** "kitni baar train" → fits = folds × candidates (+1 refit).

**Solution:**
1. Candidates $m = 3 \times 4 = 12$ (har $(C, \gamma)$ pair ek candidate).
2. CV fits $= 5 \times 12 = 60$.
3. Refit gina hai: $60 + 1 = 61$.

**Answer: 61.**

**Galti kahan hoti hai:** $3 + 4 = 7$ candidates lena (grid me combinations multiply hote hain) → $36$; ya refit bhool jaana → $60$.

**Example 2 (MCQ, easy):** A bank predicts whether a borrower will default within a year. Validation accuracy is 97%, but on new borrowers it is 64%. Among the features is *number_of_collection_calls*, which counts calls made by the recovery team. The most likely explanation is
- (A) The model has high bias
- (B) The feature is recorded after default happens, so it leaks the label
- (C) Too many folds were used in CV
- (D) Accuracy is always lower after deployment by about this much

**Soch:** huge CV vs deployment gap + feature jo outcome ke baad banta hai → target leakage.

**Solution:**
1. Recovery team calls tabhi karti hai jab borrower default kar chuka ho, to ye feature label ka "result" hai, cause nahi.
2. Naye borrower ke liye prediction ke waqt ye calls hui hi nahi (0), to model ka sabse strong signal gayab.
3. (A) high bias CV me bhi low accuracy dikhata. (C) folds ki ginti itna bada gap nahi banati. (D) sahi CV nearly unbiased hota hai.

**Answer: (B).**

**Galti kahan hoti hai:** "deployment me kharab = model weak = high bias" sochna. High bias me CV score bhi low hota.

**Example 3 (NAT, medium):** A 1-NN classifier with distance $|x - x'|$ is evaluated by LOOCV on

| $x$ | 2 | 3 | 6 | 8 | 9 | 13 | 14 |
|---|---|---|---|---|---|---|---|
| class | A | A | B | A | B | B | B |

The LOOCV error rate is ______ (round to two decimals).

**Soch:** LOOCV + k-NN → har point ko baaki points se classify karo, khud ko neighbour mat banao.

**Solution:**
1. $x=2$: baaki me nearest $3$ (dist 1) → A. Asli A ✓.
2. $x=3$: nearest $2$ (dist 1) → A ✓.
3. $x=6$: distances: 3→3, 8→2, 9→3. Nearest $8$ → A. Asli B ✗.
4. $x=8$: nearest $9$ (dist 1) → B. Asli A ✗.
5. $x=9$: nearest $8$ (dist 1) → A. Asli B ✗.
6. $x=13$: nearest $14$ → B ✓.
7. $x=14$: nearest $13$ → B ✓.
8. Galat = 3, total = 7. Error rate $= 3/7 \approx 0.43$.

**Answer: 0.43.**

**Galti kahan hoti hai:** point ko khud ka neighbour maan lena → har prediction sahi → 0 (ye training error hai). Ya accuracy $4/7 = 0.57$ likh dena.

**Example 4 (NAT, medium):** A model predicts every target by the mean of its training targets. Its LOOCV mean squared error on $y = 1, 3, 5, 11$ is ______ (round to two decimals).

**Soch:** mean predictor + LOOCV → shortcut $\left(\frac{n}{n-1}\right)^2 \times$ training MSE.

**Solution:**
1. $\bar y = 20/4 = 5$. Deviations: $-4, -2, 0, 6$.
2. Training MSE $= (16 + 4 + 0 + 36)/4 = 56/4 = 14$.
3. $n/(n-1) = 4/3$, square $= 16/9$.
4. LOOCV MSE $= 14 \times 16/9 = 224/9 \approx 24.89$.
5. Check: leave-out residuals $= \frac43 \times (-4, -2, 0, 6) = -5.33, -2.67, 0, 8$; squares $28.44, 7.11, 0, 64$; average $= 99.56/4 \approx 24.89$ ✓.

**Answer: 24.89.**

**Galti kahan hoti hai:** training MSE 14 hi likh dena (point ko apne hi mean me shaamil kar diya), ya sirf ek baar $\frac{n}{n-1}$ multiply karna → 18.67.

**Example 5 (MSQ, medium):** Which statements are correct?
- (A) In 10-fold CV, each model is trained on 90% of the data.
- (B) Running LOOCV twice on the same 200 points can give different error estimates.
- (C) Applying SMOTE oversampling to the whole dataset and then running 5-fold CV makes the CV score optimistic.
- (D) For daily stock data, random 10-fold CV is fine as long as $k$ is large.

**Soch:** har option ko rule se match karo: training size, determinism, preprocessing inside fold, time order.

**Solution:**
1. (A) Training size $= \frac{k-1}{k} = \frac{9}{10}$ → sahi.
2. (B) LOOCV deterministic hai → galat.
3. (C) SMOTE minority points ke synthetic copies banata hai jo dusre points ke beech interpolate hote hain; held-out fold ke "jaise" points training me aa jaate hain → leak → sahi.
4. (D) Random folds me future din training me aa jaate hain; $k$ badhane se ye theek nahi hota → galat.

**Answer: (A), (C).**

**Galti kahan hoti hai:** (D) ko sahi maanna kyunki "bada $k$ = better estimate" — par leak $k$ se independent hai.

**Example 6 (NAT, hard):** A forecaster has 150 days of data. For each $t = 120, 121, \dots, 149$ it trains on days $1, \dots, t$ and tests on day $t + 1$. At every $t$ it trains two competing models (a linear model and a tree). The total number of model trainings is ______.

**Soch:** forward chaining → models per candidate $= b - a + 1$; phir candidates se multiply.

**Solution:**
1. $t$ values: $149 - 120 + 1 = 30$.
2. Har $t$ par 2 models: $30 \times 2 = 60$.

**Answer: 60.**

**Galti kahan hoti hai:** $149 - 120 = 29$ lena (off-by-one) → 58; ya 150 days ko hi count maan lena.

## Confusions clear karo

**Q:** Fold aur fit me kya farak hai?
**A:** Fold data ka ek hissa hai ($n/k$ points). Fit ek baar model train karna hai. $k$-fold me $k$ folds aur $k$ fits (per candidate) hote hain, lekin har fit $k-1$ folds par hota hai.

**Q:** LOOCV best hai to hamesha kyun nahi use karte?
**A:** $n$ fits lagte hain (bada data = bahut mehenga), aur variance high ho sakta hai. 5 ya 10-fold practical balance hai.

**Q:** 1-NN ka training error 0 kyun, LOOCV error kyun nahi?
**A:** Training error me point khud training me hai, distance 0, to wahi apna neighbour — hamesha sahi. LOOCV me wo point hata diya jaata hai, to asli neighbour dekhna padta hai.

**Q:** Scaling to sirf mean/SD hai, isse kya leak hoga?
**A:** Held-out fold ki values mean/SD me ghus gayi, matlab training ne test ka kuch "dekh" liya. Chhota effect lagta hai, par feature selection ya oversampling me yahi effect bahut bada ho jaata hai. Rule ek hi hai: fit inside training fold.

**Q:** Stratified aur group k-fold me kab kya?
**A:** Stratified = labels ka ratio har fold me same (imbalanced classes ke liye). Group = ek group (patient/user) ki saari rows ek fold me (leak rokne ke liye). Patient wale leak ka fix group hai, stratify nahi.

**Q:** CV ke baad test set kyun chahiye?
**A:** CV ka use karke humne best setting chuni; is choice ne CV score ko thoda optimistic bana diya (best of many). Untouched test set ek baar ka imaandaar final number deta hai.

**Q:** Forward chaining me test har baar sirf ek din kyun?
**A:** Ye ek common design hai ("train on 1..t, test on t+1"). Window badi bhi ho sakti hai; ginti hamesha utni hai jitni baar training hui.

## Khud try karo

1. 4-fold CV se 5 candidate values compare ki, final refit nahi gina. Kitne fits?

<details><summary>Answer dekho</summary>

Fits $= k \times m = 4 \times 5 = 20$.

</details>

2. $n = 30$ points par LOOCV se 2 models compare kiye, phir winner ko ek baar poore data par refit kiya. Total fits?

<details><summary>Answer dekho</summary>

LOOCV: $n$ fits per model $= 30 \times 2 = 60$, plus refit $= 61$. ($29 \times 2$ galat hai — 29 training size hai.)

</details>

3. 1-NN, distance $|x - x'|$, data: $1(A), 2(B), 5(B), 6(A), 10(A), 12(A)$. Training error aur LOOCV error rate nikaalo.

<details><summary>Answer dekho</summary>

Training error = 0 (har point apna neighbour).

LOOCV:
- 1 → nearest 2 (B), asli A ✗
- 2 → nearest 1 (A), asli B ✗
- 5 → nearest 6 (A), asli B ✗
- 6 → nearest 5 (B), asli A ✗
- 10 → nearest 12 (A) ✓
- 12 → nearest 10 (A) ✓

Error rate $= 4/6 \approx 0.67$.

</details>

4. Mean predictor, $y = 2, 6, 10$. LOOCV MSE?

<details><summary>Answer dekho</summary>

$\bar y = 6$, training MSE $= (16 + 0 + 16)/3 = 32/3$. LOOCV MSE $= (3/2)^2 \times 32/3 = 24$.
Check: 2 chhodo → mean 8, residual $-6$; 6 chhodo → mean 6, residual 0; 10 chhodo → mean 4, residual 6. $(36 + 0 + 36)/3 = 24$ ✓.

</details>

5. Ek app ke 2,000 users ke 40,000 sessions hain. Random 10-fold CV me 92% accuracy aati hai, naye users par 70%. Kaunsa change best fix hai?

<details><summary>Answer dekho</summary>

Group k-fold by user: ek user ke saare sessions ek hi fold me. Random split me same user train aur test dono me tha, model user ki aadat yaad kar raha tha. Stratified ya zyada folds isse fix nahi karte.

</details>

## Ek page me

- k-fold CV: $k$ fits per candidate, har fit $\frac{k-1}{k}n$ points par; CV error = $k$ held-out errors ka average.
- Fits $= k \times m$ (+1 agar final refit gina jaaye). Grid me $m$ = combinations ka product.
- LOOCV: $k = n$, fits $= n$ per candidate (not $n-1$), deterministic, low bias, variance high ho sakta hai, mehenga.
- Bada $k$ → bade training sets → kam pessimistic, zyada fits.
- LOOCV k-NN: point khud ka neighbour nahi; 1-NN training error 0, LOOCV error nahi.
- Mean predictor: LOOCV MSE $= \left(\frac{n}{n-1}\right)^2 \times$ training MSE.
- Leakage = validation/test, future ya label ki info training me pahunchna.
- Scaler, imputer, feature selection, oversampling, tuning — sab training fold ke andar fit, held-out par sirf apply.
- Related rows → group k-fold; time series → forward chaining, models $= b - a + 1$.
- Test set sirf ek baar, aakhir me.
- CV bahut high, deployment bahut low → leakage, high bias nahi.

Revision ke liye **Short note** tab dekho.
