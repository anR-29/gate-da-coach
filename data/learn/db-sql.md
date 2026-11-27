# SQL: joins, subqueries, grouping and NULL

> **Time:** ~40 min · **Pehle aana chahiye:** tables, keys (Day 36) aur relational algebra ke σ, π, join (Day 37) · **Day:** 38

## Ye topic kyun?

SQL wo language hai jisse asli databases se data nikaala jaata hai. GATE DA me SQL ke sawal almost hamesha ek hi pattern ke hote hain: chhoti tables di hoti hain aur poocha jaata hai "ye query kitni rows / kya value return karegi?" (NAT ya MCQ, 1–2 marks). Trick hamesha chhoti cheezon me hoti hai: NULL, LEFT JOIN ki WHERE condition, `NOT IN`, `ALL/ANY`, aur `COUNT(*)` vs `COUNT(col)`. Is lesson ke baad tum har query ko row-by-row "haath se chala" paoge.

## Picture se samjho

SQL query likhi upar se neeche jaati hai (`SELECT … FROM … WHERE …`), lekin database use ek **alag order** me chalata hai. Ye order samajh liya to aadhe sawal apne aap solve ho jaate hain.

<figure class="fig">
<svg viewBox="0 0 640 140" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<defs><marker id="sqla" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<rect x="12" y="30" width="76" height="40" rx="6" fill="none" style="stroke:var(--info)"/>
<text x="50" y="55" text-anchor="middle">FROM</text>
<rect x="102" y="30" width="76" height="40" rx="6" fill="none" style="stroke:var(--info)"/>
<text x="140" y="55" text-anchor="middle">WHERE</text>
<rect x="192" y="30" width="76" height="40" rx="6" fill="none" style="stroke:var(--mark)"/>
<text x="230" y="55" text-anchor="middle">GROUP BY</text>
<rect x="282" y="30" width="76" height="40" rx="6" fill="none" style="stroke:var(--mark)"/>
<text x="320" y="55" text-anchor="middle">HAVING</text>
<rect x="372" y="30" width="76" height="40" rx="6" fill="none" style="stroke:var(--good)"/>
<text x="410" y="55" text-anchor="middle">SELECT</text>
<rect x="462" y="30" width="76" height="40" rx="6" fill="none" style="stroke:var(--good)"/>
<text x="500" y="55" text-anchor="middle">DISTINCT</text>
<rect x="552" y="30" width="76" height="40" rx="6" fill="none" style="stroke:var(--good)"/>
<text x="590" y="55" text-anchor="middle">ORDER BY</text>
<line x1="88" y1="50" x2="100" y2="50" stroke="currentColor" marker-end="url(#sqla)"/>
<line x1="178" y1="50" x2="190" y2="50" stroke="currentColor" marker-end="url(#sqla)"/>
<line x1="268" y1="50" x2="280" y2="50" stroke="currentColor" marker-end="url(#sqla)"/>
<line x1="358" y1="50" x2="370" y2="50" stroke="currentColor" marker-end="url(#sqla)"/>
<line x1="448" y1="50" x2="460" y2="50" stroke="currentColor" marker-end="url(#sqla)"/>
<line x1="538" y1="50" x2="550" y2="50" stroke="currentColor" marker-end="url(#sqla)"/>
<text x="50" y="95" text-anchor="middle" font-size="11">tables + join</text>
<text x="140" y="95" text-anchor="middle" font-size="11">rows filter</text>
<text x="230" y="95" text-anchor="middle" font-size="11">groups banao</text>
<text x="320" y="95" text-anchor="middle" font-size="11">groups filter</text>
<text x="410" y="95" text-anchor="middle" font-size="11">columns nikalo</text>
<text x="500" y="95" text-anchor="middle" font-size="11">duplicates hatao</text>
<text x="590" y="95" text-anchor="middle" font-size="11">sort</text>
<text x="320" y="125" text-anchor="middle" style="fill:var(--muted)">WHERE ek-ek row dekhta hai; HAVING poore group ko</text>
</svg>
<figcaption>SQL ka logical execution order. WHERE groups banne se pehle chalta hai, isliye WHERE me SUM/COUNT nahi likh sakte; wo HAVING me jaata hai.</figcaption>
</figure>

Dhyan do: WHERE ke baad jo rows bachi, sirf unhi ke groups bante hain. Agar WHERE ne kisi group ki saari rows hata di, to wo group result me aayega hi nahi.

Doosri picture: **NULL** ka matlab "value pata nahi". Agar salary pata nahi, to "salary > 55?" ka jawab na haan hai na naa — **UNKNOWN** hai. SQL isliye teen values wali logic use karta hai: TRUE, FALSE, UNKNOWN.

<figure class="fig">
<svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" font-size="15" fill="currentColor">
<rect x="60" y="40" width="176" height="176" fill="none" stroke="currentColor"/>
<line x1="104" y1="40" x2="104" y2="216" stroke="currentColor"/>
<line x1="148" y1="40" x2="148" y2="216" stroke="currentColor"/>
<line x1="192" y1="40" x2="192" y2="216" stroke="currentColor"/>
<line x1="60" y1="84" x2="236" y2="84" stroke="currentColor"/>
<line x1="60" y1="128" x2="236" y2="128" stroke="currentColor"/>
<line x1="60" y1="172" x2="236" y2="172" stroke="currentColor"/>
<text x="82" y="67" text-anchor="middle" font-size="12" font-weight="bold">AND</text>
<text x="126" y="67" text-anchor="middle">T</text><text x="170" y="67" text-anchor="middle">U</text><text x="214" y="67" text-anchor="middle">F</text>
<text x="82" y="111" text-anchor="middle">T</text><text x="82" y="155" text-anchor="middle">U</text><text x="82" y="199" text-anchor="middle">F</text>
<text x="126" y="111" text-anchor="middle" style="fill:var(--good)">T</text><text x="170" y="111" text-anchor="middle" style="fill:var(--muted)">U</text><text x="214" y="111" text-anchor="middle" style="fill:var(--bad)">F</text>
<text x="126" y="155" text-anchor="middle" style="fill:var(--muted)">U</text><text x="170" y="155" text-anchor="middle" style="fill:var(--muted)">U</text><text x="214" y="155" text-anchor="middle" style="fill:var(--bad)">F</text>
<text x="126" y="199" text-anchor="middle" style="fill:var(--bad)">F</text><text x="170" y="199" text-anchor="middle" style="fill:var(--bad)">F</text><text x="214" y="199" text-anchor="middle" style="fill:var(--bad)">F</text>
<rect x="360" y="40" width="176" height="176" fill="none" stroke="currentColor"/>
<line x1="404" y1="40" x2="404" y2="216" stroke="currentColor"/>
<line x1="448" y1="40" x2="448" y2="216" stroke="currentColor"/>
<line x1="492" y1="40" x2="492" y2="216" stroke="currentColor"/>
<line x1="360" y1="84" x2="536" y2="84" stroke="currentColor"/>
<line x1="360" y1="128" x2="536" y2="128" stroke="currentColor"/>
<line x1="360" y1="172" x2="536" y2="172" stroke="currentColor"/>
<text x="382" y="67" text-anchor="middle" font-size="12" font-weight="bold">OR</text>
<text x="426" y="67" text-anchor="middle">T</text><text x="470" y="67" text-anchor="middle">U</text><text x="514" y="67" text-anchor="middle">F</text>
<text x="382" y="111" text-anchor="middle">T</text><text x="382" y="155" text-anchor="middle">U</text><text x="382" y="199" text-anchor="middle">F</text>
<text x="426" y="111" text-anchor="middle" style="fill:var(--good)">T</text><text x="470" y="111" text-anchor="middle" style="fill:var(--good)">T</text><text x="514" y="111" text-anchor="middle" style="fill:var(--good)">T</text>
<text x="426" y="155" text-anchor="middle" style="fill:var(--good)">T</text><text x="470" y="155" text-anchor="middle" style="fill:var(--muted)">U</text><text x="514" y="155" text-anchor="middle" style="fill:var(--muted)">U</text>
<text x="426" y="199" text-anchor="middle" style="fill:var(--good)">T</text><text x="470" y="199" text-anchor="middle" style="fill:var(--muted)">U</text><text x="514" y="199" text-anchor="middle" style="fill:var(--bad)">F</text>
<text x="300" y="234" text-anchor="middle" font-size="13" style="fill:var(--muted)">NOT U = U.  WHERE/HAVING sirf T wali rows rakhte hain.</text>
</svg>
<figcaption>Three-valued logic. AND me F jeet-ta hai, OR me T jeet-ta hai; baaki jagah U ho to result U.</figcaption>
</figure>

Dhyan do: U ko "shayad" samjho. "F AND shayad" = pakka F. "T OR shayad" = pakka T. "T AND shayad" = shayad. Aur WHERE "shayad" wali rows ko **phenk** deta hai.

## Concept step-by-step

Poore lesson me ye do tables use karenge (SQLite 3.53 me sab queries chala ke check ki gayi hain):

**Emp**

| eid | name | did | salary | bonus |
|---|---|---|---|---|
| 1 | Asha | 10 | 60 | 5 |
| 2 | Ravi | 20 | 45 | NULL |
| 3 | Meena | 10 | 80 | 10 |
| 4 | Kabir | NULL | 50 | 0 |
| 5 | Nisha | 40 | NULL | 8 |
| 6 | Arjun | 20 | 70 | NULL |

**Dept**

| did | dname |
|---|---|
| 10 | CS |
| 20 | EE |
| 30 | ME |

### 1. SQL tables bags hain

Algebra me relation set hota hai; SQL me **bag (multiset)** — duplicate rows reh sakti hain. `SELECT did FROM Emp` 6 rows deta hai (20 do baar, 10 do baar). Duplicates hatane ke liye `SELECT DISTINCT did FROM Emp` → 10, 20, NULL, 40 = **4** rows.

<figure class="fig">
<svg viewBox="0 0 500 104" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="10" y="26">SELECT did</text>
<rect x="172" y="10" width="264" height="22" fill="none" stroke="currentColor"/>
<path d="M216,10 V32 M260,10 V32 M304,10 V32 M348,10 V32 M392,10 V32" fill="none" stroke="currentColor"/>
<text x="194" y="26" text-anchor="middle">10</text><text x="238" y="26" text-anchor="middle">20</text><text x="282" y="26" text-anchor="middle" style="fill:var(--muted)">10</text><text x="326" y="26" text-anchor="middle">NULL</text><text x="370" y="26" text-anchor="middle">40</text><text x="414" y="26" text-anchor="middle" style="fill:var(--muted)">20</text>
<text x="444" y="26" font-weight="bold">6 rows</text>
<text x="10" y="58">DISTINCT did</text>
<rect x="260" y="42" width="44" height="22" style="fill:var(--mark);fill-opacity:0.2;stroke:none"/>
<rect x="172" y="42" width="176" height="22" fill="none" stroke="currentColor"/>
<path d="M216,42 V64 M260,42 V64 M304,42 V64" fill="none" stroke="currentColor"/>
<text x="194" y="58" text-anchor="middle">10</text><text x="238" y="58" text-anchor="middle">20</text><text x="282" y="58" text-anchor="middle">NULL</text><text x="326" y="58" text-anchor="middle">40</text>
<text x="356" y="58" font-weight="bold">4 rows</text>
<text x="10" y="90">COUNT(DISTINCT did)</text>
<rect x="172" y="74" width="132" height="22" fill="none" stroke="currentColor"/>
<path d="M216,74 V96 M260,74 V96" fill="none" stroke="currentColor"/>
<text x="194" y="90" text-anchor="middle">10</text><text x="238" y="90" text-anchor="middle">20</text><text x="282" y="90" text-anchor="middle">40</text>
<rect x="304" y="74" width="44" height="22" fill="none" style="stroke:var(--muted)" stroke-dasharray="4 3"/><text x="326" y="90" text-anchor="middle" style="fill:var(--muted)">NULL</text><line x1="308" y1="85" x2="344" y2="85" style="stroke:var(--bad)" stroke-width="2"/>
<text x="356" y="90" font-weight="bold">= 3, NULL bahar</text>
</svg>
<figcaption>SELECT did duplicates rakhta hai (6 rows). DISTINCT unhe hatata hai par ek NULL row rakhta hai (4); COUNT(DISTINCT did) NULL ko ginta hi nahi (3).</figcaption>
</figure>

Dhyan do: `DISTINCT` saare NULLs ko ek maan kar ek NULL row rakhta hai. Lekin `COUNT(DISTINCT did)` NULL ko ginta hi nahi → **3**.

### 2. INNER, LEFT, FULL join

`JOIN … ON cond` (inner) = sirf wo jode jinke liye `cond` **TRUE** hai. Count = har common value ke liye (left me count) × (right me count).

**Example:** did 10: Emp me 2, Dept me 1 → 2. did 20: 2 × 1 → 2. Inner = **4**.

`LEFT JOIN` = inner + left ki har unmatched row, right ke columns NULL ke saath.

```sql
SELECT e.name, e.did, d.dname
FROM Emp e LEFT JOIN Dept d ON e.did = d.did;
```

| name | e.did | dname |
|---|---|---|
| Asha | 10 | CS |
| Ravi | 20 | EE |
| Meena | 10 | CS |
| Kabir | NULL | NULL |
| Nisha | 40 | NULL |
| Arjun | 20 | EE |

6 rows = 4 matches + 2 unmatched (Kabir, Nisha). `FULL OUTER JOIN` me ME (30) bhi aata hai: **7**.

<figure class="fig">
<svg viewBox="0 0 500 156" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="10" y="16" font-weight="bold">Emp</text><text x="230" y="34" font-weight="bold">Dept</text>
<rect x="10" y="94" width="104" height="36" style="fill:var(--mark);fill-opacity:0.2;stroke:none"/>
<rect x="10" y="22" width="104" height="126" fill="none" stroke="currentColor"/>
<path d="M10,40 H114 M10,58 H114 M10,76 H114 M10,94 H114 M10,112 H114 M10,130 H114 M66,22 V148" fill="none" stroke="currentColor"/>
<text x="38" y="36" text-anchor="middle" font-weight="bold">name</text><text x="90" y="36" text-anchor="middle" font-weight="bold">did</text>
<text x="38" y="54" text-anchor="middle">Asha</text><text x="90" y="54" text-anchor="middle">10</text>
<text x="38" y="72" text-anchor="middle">Ravi</text><text x="90" y="72" text-anchor="middle">20</text>
<text x="38" y="90" text-anchor="middle">Meena</text><text x="90" y="90" text-anchor="middle">10</text>
<text x="38" y="108" text-anchor="middle">Kabir</text><text x="90" y="108" text-anchor="middle">NULL</text>
<text x="38" y="126" text-anchor="middle">Nisha</text><text x="90" y="126" text-anchor="middle">40</text>
<text x="38" y="144" text-anchor="middle">Arjun</text><text x="90" y="144" text-anchor="middle">20</text>
<rect x="230" y="94" width="96" height="18" style="fill:var(--info);fill-opacity:0.2;stroke:none"/>
<rect x="230" y="40" width="96" height="72" fill="none" stroke="currentColor"/>
<path d="M230,58 H326 M230,76 H326 M230,94 H326 M270,40 V112" fill="none" stroke="currentColor"/>
<text x="250" y="54" text-anchor="middle" font-weight="bold">did</text><text x="298" y="54" text-anchor="middle" font-weight="bold">dname</text>
<text x="250" y="72" text-anchor="middle">10</text><text x="298" y="72" text-anchor="middle">CS</text>
<text x="250" y="90" text-anchor="middle">20</text><text x="298" y="90" text-anchor="middle">EE</text>
<text x="250" y="108" text-anchor="middle">30</text><text x="298" y="108" text-anchor="middle">ME</text>
<line x1="114" y1="49" x2="230" y2="67" style="stroke:var(--good)"/><line x1="114" y1="85" x2="230" y2="67" style="stroke:var(--good)"/><line x1="114" y1="67" x2="230" y2="85" style="stroke:var(--good)"/><line x1="114" y1="139" x2="230" y2="85" style="stroke:var(--good)"/>
<text x="338" y="40" font-weight="bold" style="fill:var(--good)">INNER = 4</text><text x="338" y="62" font-weight="bold" style="fill:var(--mark)">LEFT = 4 + 2 = 6</text><text x="338" y="84" font-weight="bold" style="fill:var(--info)">FULL = 6 + 1 = 7</text>
<text x="338" y="118">Kabir: NULL = 10</text><text x="338" y="136">→ UNKNOWN, no match</text>
</svg>
<figcaption>Lines = matches (INNER, 4). LEFT JOIN Kabir aur Nisha ko bhi NULL ke saath rakhta hai (6); FULL JOIN me bina employee wala ME bhi aata hai (7).</figcaption>
</figure>

**Kabir match kyun nahi hua?** `NULL = 10` UNKNOWN hai, aur `NULL = NULL` bhi UNKNOWN. Join sirf TRUE pe judta hai. Isliye do NULL values kabhi join nahi hoti.

Dhyan do: LEFT join ke rows = matches + unmatched left rows. Left ki koi row kabhi gayab nahi hoti (jab tak WHERE na hataye).

### 3. ON vs WHERE in an outer join

Outer join me `ON` decide karta hai **kaun match hai**; unmatched left rows phir bhi aati hain. `WHERE` join ke **baad** chalta hai aur rows phenk sakta hai.

```sql
-- P
SELECT COUNT(*) FROM Emp e LEFT JOIN Dept d
  ON e.did = d.did AND d.dname = 'EE';
-- Q
SELECT COUNT(*) FROM Emp e LEFT JOIN Dept d
  ON e.did = d.did
WHERE d.dname = 'EE';
```

P = **6** (sirf Ravi, Arjun ko partner mila; baaki 4 NULL padding ke saath reh gaye). Q = **2** (join ke 6 rows me se sirf dname = 'EE' wali; NULL-padded rows ka `NULL = 'EE'` UNKNOWN → phenk di).

<figure class="fig">
<svg viewBox="0 0 500 158" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="10" y="16" font-weight="bold">P: filter ON me</text><text x="260" y="16" font-weight="bold">Q: filter WHERE me</text>
<rect x="10" y="60" width="112" height="18" style="fill:var(--good);fill-opacity:0.2;stroke:none"/>
<rect x="10" y="132" width="112" height="18" style="fill:var(--good);fill-opacity:0.2;stroke:none"/>
<rect x="10" y="24" width="112" height="126" fill="none" stroke="currentColor"/>
<path d="M10,42 H122 M10,60 H122 M10,78 H122 M10,96 H122 M10,114 H122 M10,132 H122 M66,24 V150" fill="none" stroke="currentColor"/>
<text x="38" y="38" text-anchor="middle" font-weight="bold">name</text><text x="94" y="38" text-anchor="middle" font-weight="bold">dname</text>
<text x="38" y="56" text-anchor="middle">Asha</text><text x="94" y="56" text-anchor="middle" style="fill:var(--mark)">NULL</text>
<text x="38" y="74" text-anchor="middle">Ravi</text><text x="94" y="74" text-anchor="middle">EE</text>
<text x="38" y="92" text-anchor="middle">Meena</text><text x="94" y="92" text-anchor="middle" style="fill:var(--mark)">NULL</text>
<text x="38" y="110" text-anchor="middle">Kabir</text><text x="94" y="110" text-anchor="middle" style="fill:var(--mark)">NULL</text>
<text x="38" y="128" text-anchor="middle">Nisha</text><text x="94" y="128" text-anchor="middle" style="fill:var(--mark)">NULL</text>
<text x="38" y="146" text-anchor="middle">Arjun</text><text x="94" y="146" text-anchor="middle">EE</text>
<text x="130" y="78">left ki har</text><text x="130" y="96">row bachi</text><text x="130" y="122" font-weight="bold">P = 6</text>
<rect x="260" y="60" width="112" height="18" style="fill:var(--good);fill-opacity:0.2;stroke:none"/>
<rect x="260" y="132" width="112" height="18" style="fill:var(--good);fill-opacity:0.2;stroke:none"/>
<rect x="260" y="24" width="112" height="126" fill="none" stroke="currentColor"/>
<path d="M260,42 H372 M260,60 H372 M260,78 H372 M260,96 H372 M260,114 H372 M260,132 H372 M316,24 V150" fill="none" stroke="currentColor"/>
<text x="288" y="38" text-anchor="middle" font-weight="bold">name</text><text x="344" y="38" text-anchor="middle" font-weight="bold">dname</text>
<text x="288" y="56" text-anchor="middle" style="fill:var(--muted)">Asha</text><text x="344" y="56" text-anchor="middle" style="fill:var(--muted)">CS</text>
<text x="288" y="74" text-anchor="middle">Ravi</text><text x="344" y="74" text-anchor="middle">EE</text>
<text x="288" y="92" text-anchor="middle" style="fill:var(--muted)">Meena</text><text x="344" y="92" text-anchor="middle" style="fill:var(--muted)">CS</text>
<text x="288" y="110" text-anchor="middle" style="fill:var(--muted)">Kabir</text><text x="344" y="110" text-anchor="middle" style="fill:var(--muted)">NULL</text>
<text x="288" y="128" text-anchor="middle" style="fill:var(--muted)">Nisha</text><text x="344" y="128" text-anchor="middle" style="fill:var(--muted)">NULL</text>
<text x="288" y="146" text-anchor="middle">Arjun</text><text x="344" y="146" text-anchor="middle">EE</text>
<line x1="264" y1="51" x2="368" y2="51" style="stroke:var(--bad)" stroke-width="2"/><line x1="264" y1="87" x2="368" y2="87" style="stroke:var(--bad)" stroke-width="2"/><line x1="264" y1="105" x2="368" y2="105" style="stroke:var(--bad)" stroke-width="2"/><line x1="264" y1="123" x2="368" y2="123" style="stroke:var(--bad)" stroke-width="2"/>
<text x="384" y="78">WHERE ne 4</text><text x="384" y="96">rows phenki</text><text x="384" y="122" font-weight="bold">Q = 2</text>
</svg>
<figcaption>ON me filter: jinhe partner nahi mila wo NULL ke saath bachi rehti hain (6). WHERE me filter: join ke baad CS aur NULL wali rows kat jaati hain (2).</figcaption>
</figure>

Dhyan do: right table pe WHERE filter LEFT JOIN ko practically inner join bana deta hai.

### 4. NATURAL JOIN

`NATURAL JOIN` **har** same-naam column pe equality lagata hai. Agar Emp(eid, name, did, …) aur kisi table D2(did, name) dono me `name` ho (ek me person ka naam, doosre me dept ka), to condition banegi `did = did AND name = name` → koi row match nahi → **0**.

<figure class="fig">
<svg viewBox="0 0 420 118" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="10" y="16" font-weight="bold">Emp</text><text x="230" y="16" font-weight="bold">D2</text>
<rect x="50" y="22" width="56" height="44" style="fill:var(--bad);fill-opacity:0.2;stroke:none"/>
<rect x="106" y="22" width="40" height="44" style="fill:var(--good);fill-opacity:0.2;stroke:none"/>
<rect x="10" y="22" width="160" height="44" fill="none" stroke="currentColor"/>
<path d="M10,44 H170 M50,22 V66 M106,22 V66 M146,22 V66" fill="none" stroke="currentColor"/>
<text x="30" y="38" text-anchor="middle" font-weight="bold">eid</text><text x="78" y="38" text-anchor="middle" font-weight="bold">name</text><text x="126" y="38" text-anchor="middle" font-weight="bold">did</text><text x="158" y="38" text-anchor="middle" font-weight="bold">…</text>
<text x="30" y="60" text-anchor="middle">1</text><text x="78" y="60" text-anchor="middle">Asha</text><text x="126" y="60" text-anchor="middle">10</text><text x="158" y="60" text-anchor="middle">…</text>
<text x="200" y="51" text-anchor="middle" font-size="20">⋈</text>
<rect x="230" y="22" width="40" height="44" style="fill:var(--good);fill-opacity:0.2;stroke:none"/>
<rect x="270" y="22" width="56" height="44" style="fill:var(--bad);fill-opacity:0.2;stroke:none"/>
<rect x="230" y="22" width="96" height="44" fill="none" stroke="currentColor"/>
<path d="M230,44 H326 M270,22 V66" fill="none" stroke="currentColor"/>
<text x="250" y="38" text-anchor="middle" font-weight="bold">did</text><text x="298" y="38" text-anchor="middle" font-weight="bold">name</text>
<text x="250" y="60" text-anchor="middle">10</text><text x="298" y="60" text-anchor="middle">CS</text>
<text x="340" y="50" font-weight="bold">= 0 rows</text>
<text x="10" y="90" style="fill:var(--good)">did: 10 = 10 ✓</text><text x="170" y="90" style="fill:var(--bad)">name: Asha = CS ✗</text>
<text x="10" y="110">har same-naam column match hona chahiye</text>
</svg>
<figcaption>NATURAL JOIN did aur name dono pe match maangta hai. did mil gaya, par Asha aur CS kabhi barabar nahi, isliye 0 rows.</figcaption>
</figure>

Dhyan do: natural join se pehle dono tables ke saare column names compare karo.

### 5. Subqueries: IN, EXISTS, scalar

- `x IN (subquery)`: x list me hai? Ye **membership test** hai, duplicate list values se kuch nahi badalta.
- `EXISTS (subquery)`: subquery ne kam se kam ek row di? TRUE/FALSE (kabhi UNKNOWN nahi).
- **Scalar subquery**: ek hi value lautata hai, jaise `(SELECT MAX(salary) …)`.
- **Correlated subquery**: andar ki query bahar ki row ko use karti hai (`WHERE did = e.did`), to har bahari row ke liye dobara chalti hai.

**IN vs JOIN:** `SELECT COUNT(*) FROM Dept WHERE did IN (SELECT did FROM Emp)` → CS, EE → **2**. Lekin `SELECT COUNT(*) FROM Dept d JOIN Emp e ON e.did = d.did` → **4**, kyunki har dept apne har employee ke saath ek baar aata hai.

<figure class="fig">
<svg viewBox="0 0 440 138" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="10" y="16" font-weight="bold">IN: Dept row ek hi baar</text><text x="240" y="16" font-weight="bold">JOIN: har jode ki row</text>
<rect x="10" y="44" width="96" height="44" style="fill:var(--good);fill-opacity:0.2;stroke:none"/>
<rect x="10" y="22" width="96" height="88" fill="none" stroke="currentColor"/>
<path d="M10,44 H106 M10,66 H106 M10,88 H106 M50,22 V110" fill="none" stroke="currentColor"/>
<text x="30" y="38" text-anchor="middle" font-weight="bold">did</text><text x="78" y="38" text-anchor="middle" font-weight="bold">dname</text>
<text x="30" y="60" text-anchor="middle">10</text><text x="78" y="60" text-anchor="middle">CS</text>
<text x="30" y="82" text-anchor="middle">20</text><text x="78" y="82" text-anchor="middle">EE</text>
<text x="30" y="104" text-anchor="middle" style="fill:var(--muted)">30</text><text x="78" y="104" text-anchor="middle" style="fill:var(--muted)">ME</text>
<text x="114" y="59" style="fill:var(--good)">✓</text><text x="114" y="81" style="fill:var(--good)">✓</text><text x="114" y="103" style="fill:var(--bad)">✗</text><text x="140" y="70" font-weight="bold">= 2 rows</text>
<rect x="240" y="44" width="112" height="88" style="fill:var(--good);fill-opacity:0.2;stroke:none"/>
<rect x="240" y="22" width="112" height="110" fill="none" stroke="currentColor"/>
<path d="M240,44 H352 M240,66 H352 M240,88 H352 M240,110 H352 M296,22 V132" fill="none" stroke="currentColor"/>
<text x="268" y="38" text-anchor="middle" font-weight="bold">dname</text><text x="324" y="38" text-anchor="middle" font-weight="bold">name</text>
<text x="268" y="60" text-anchor="middle">CS</text><text x="324" y="60" text-anchor="middle">Asha</text>
<text x="268" y="82" text-anchor="middle">CS</text><text x="324" y="82" text-anchor="middle">Meena</text>
<text x="268" y="104" text-anchor="middle">EE</text><text x="324" y="104" text-anchor="middle">Ravi</text>
<text x="268" y="126" text-anchor="middle">EE</text><text x="324" y="126" text-anchor="middle">Arjun</text>
<text x="362" y="81" font-weight="bold">= 4 rows</text>
</svg>
<figcaption>IN sirf poochta hai list me hai ya nahi: har dept zyada se zyada ek baar (2). JOIN har employee ke liye dept ko dobara likhta hai (4).</figcaption>
</figure>

Dhyan do: IN outer rows ko duplicate nahi karta; join karta hai.

### 6. ALL aur ANY

- `x > ALL (S)`: x, S ki **har** value se bada → $x > \max(S)$.
- `x > ANY (S)` (ya `SOME`): x kam se kam ek value se bada → $x > \min(S)$.

**Example:** EE salaries S = {45, 70}.
- `salary > ALL (S)` ⇔ salary > 70 → sirf Meena (80) → **1**.
- `salary > ANY (S)` ⇔ salary > 45 → Asha 60, Meena 80, Kabir 50, Arjun 70 → **4**. Ravi (45) barabar hai, bada nahi. Nisha NULL → UNKNOWN.

<figure class="fig">
<svg viewBox="0 0 500 122" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="476" y="14" text-anchor="end" font-weight="bold" style="fill:var(--mark)">ALL: 70 (max) se bada → 1 row</text>
<line x1="329" y1="22" x2="480" y2="22" style="stroke:var(--mark)" stroke-width="3"/><circle cx="325" cy="22" r="4" fill="none" style="stroke:var(--mark)"/>
<text x="62" y="38" font-weight="bold" style="fill:var(--good)">ANY: 45 (min) se bada → 4 rows</text>
<line x1="54" y1="46" x2="480" y2="46" style="stroke:var(--good)" stroke-width="3"/><circle cx="50" cy="46" r="4" fill="none" style="stroke:var(--good)"/>
<line x1="30" y1="62" x2="480" y2="62" stroke="currentColor"/>
<circle cx="50" cy="62" r="5" style="fill:var(--info);stroke:var(--info)"/><text x="50" y="82" text-anchor="middle" font-weight="bold" style="fill:var(--info)">45</text><text x="50" y="98" text-anchor="middle" style="fill:var(--muted)">Ravi</text>
<circle cx="105" cy="62" r="5" fill="currentColor" stroke="currentColor"/><text x="105" y="82" text-anchor="middle" font-weight="bold">50</text><text x="105" y="98" text-anchor="middle" style="fill:var(--muted)">Kabir</text>
<circle cx="215" cy="62" r="5" fill="currentColor" stroke="currentColor"/><text x="215" y="82" text-anchor="middle" font-weight="bold">60</text><text x="215" y="98" text-anchor="middle" style="fill:var(--muted)">Asha</text>
<circle cx="325" cy="62" r="5" style="fill:var(--info);stroke:var(--info)"/><text x="325" y="82" text-anchor="middle" font-weight="bold" style="fill:var(--info)">70</text><text x="325" y="98" text-anchor="middle" style="fill:var(--muted)">Arjun</text>
<circle cx="435" cy="62" r="5" fill="currentColor" stroke="currentColor"/><text x="435" y="82" text-anchor="middle" font-weight="bold">80</text><text x="435" y="98" text-anchor="middle" style="fill:var(--muted)">Meena</text>
<text x="10" y="116" style="fill:var(--info)">S = {45, 70} (EE)</text><text x="476" y="116" text-anchor="end" style="fill:var(--muted)">Nisha NULL → UNKNOWN, bahar</text>
</svg>
<figcaption>ANY ke liye sabse chhoti value (45) paar karna kaafi hai; ALL ke liye sabse badi (70). Khaali gola = barabar wala included nahi.</figcaption>
</figure>

**Kyun?** Sabse bade se bada ho to sab se bada hai; sabse chhote se bada ho to kam se kam ek se bada hai.

Dhyan do: `<` vs `≤` boundary (45 > 45 false). Aur `ALL` ko max, `ANY` ko min se jodo — ulta nahi.

### 7. NOT IN aur NULL — sabse bada trap

`x NOT IN (a, b, NULL)` ka matlab hai `x <> a AND x <> b AND x <> NULL`. Aakhri part hamesha UNKNOWN hai, to poora AND kabhi TRUE nahi ho sakta (best case UNKNOWN).

```sql
SELECT dname FROM Dept WHERE did NOT IN (SELECT did FROM Emp);
```

Emp.did me NULL (Kabir) hai → result **khaali** (0 rows), jabki ME ka koi employee nahi!

```sql
SELECT dname FROM Dept d
WHERE NOT EXISTS (SELECT * FROM Emp e WHERE e.did = d.did);
```

Ye **ME** deta hai. NOT EXISTS sirf poochta hai "koi matching row hai?"; NULL wali rows bas match nahi hoti, poori query kharab nahi karti. Isliye NOT EXISTS **NULL-safe** hai.

<figure class="fig">
<svg viewBox="0 0 500 104" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="10" y="16" font-weight="bold">ME (did 30): 30 NOT IN (10, 20, NULL, 40) ?</text>
<rect x="10" y="24" width="90" height="24" rx="5" fill="none" style="stroke:var(--good)"/><text x="55" y="41" text-anchor="middle">30 ≠ 10</text><text x="55" y="64" text-anchor="middle" style="fill:var(--good)">TRUE</text>
<rect x="108" y="24" width="90" height="24" rx="5" fill="none" style="stroke:var(--good)"/><text x="153" y="41" text-anchor="middle">30 ≠ 20</text><text x="153" y="64" text-anchor="middle" style="fill:var(--good)">TRUE</text>
<rect x="206" y="24" width="90" height="24" rx="5" style="fill:var(--bad);fill-opacity:0.15;stroke:var(--bad)"/><text x="251" y="41" text-anchor="middle">30 ≠ NULL</text><text x="251" y="64" text-anchor="middle" style="fill:var(--bad)">UNKNOWN</text>
<rect x="304" y="24" width="90" height="24" rx="5" fill="none" style="stroke:var(--good)"/><text x="349" y="41" text-anchor="middle">30 ≠ 40</text><text x="349" y="64" text-anchor="middle" style="fill:var(--good)">TRUE</text>
<text x="404" y="41" font-weight="bold">AND = U</text><text x="404" y="64" font-weight="bold" style="fill:var(--bad)">→ 0 rows</text>
<text x="10" y="92" style="fill:var(--good)">NOT EXISTS: did = 30 wali Emp row nahi → TRUE → ME ✓</text>
</svg>
<figcaption>NOT IN me ek NULL se poora AND UNKNOWN ban jaata hai, isliye ME bhi nahi aata. NOT EXISTS sirf matching row dhoondhta hai, isliye ME deta hai.</figcaption>
</figure>

Dhyan do: NOT IN ki list me ek bhi NULL → result empty. (Fix: subquery me `WHERE did IS NOT NULL`.)

### 8. Aggregates aur NULL

| Function | Kya ginta hai |
|---|---|
| `COUNT(*)` | saari rows (NULL ho ya na ho) |
| `COUNT(col)` | sirf non-NULL values |
| `COUNT(DISTINCT col)` | alag non-NULL values |
| `SUM`, `AVG`, `MAX`, `MIN` | NULL ko ignore karke |

$$\text{AVG(col)} = \frac{\text{SUM(col)}}{\text{COUNT(col)}} \quad (\text{COUNT(*) nahi})$$

**Example:** `COUNT(*)` = 6, `COUNT(salary)` = 5, `COUNT(bonus)` = 4. `AVG(salary)` = (60 + 45 + 80 + 50 + 70)/5 = 305/5 = **61**. `AVG(bonus)` = (5 + 10 + 0 + 8)/4 = 23/4 = **5.75** (6 se divide karte to 3.83, galat).

<figure class="fig">
<svg viewBox="0 0 490 118" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="198" y="15" text-anchor="middle" font-weight="bold">COUNT(*) = 6 rows</text>
<text x="10" y="38">salary</text>
<rect x="242" y="22" width="44" height="22" style="fill:var(--muted);fill-opacity:0.2;stroke:none"/>
<rect x="66" y="22" width="264" height="22" fill="none" stroke="currentColor"/>
<path d="M110,22 V44 M154,22 V44 M198,22 V44 M242,22 V44 M286,22 V44" fill="none" stroke="currentColor"/>
<text x="88" y="38" text-anchor="middle">60</text><text x="132" y="38" text-anchor="middle">45</text><text x="176" y="38" text-anchor="middle">80</text><text x="220" y="38" text-anchor="middle">50</text><text x="264" y="38" text-anchor="middle" style="fill:var(--muted)">NULL</text><text x="308" y="38" text-anchor="middle">70</text>
<text x="338" y="33">COUNT(salary) = 5</text><text x="338" y="49" font-weight="bold">AVG = 305/5 = 61</text>
<text x="10" y="84">bonus</text>
<rect x="110" y="68" width="44" height="22" style="fill:var(--muted);fill-opacity:0.2;stroke:none"/>
<rect x="286" y="68" width="44" height="22" style="fill:var(--muted);fill-opacity:0.2;stroke:none"/>
<rect x="198" y="68" width="44" height="22" style="fill:var(--good);fill-opacity:0.2;stroke:none"/>
<rect x="66" y="68" width="264" height="22" fill="none" stroke="currentColor"/>
<path d="M110,68 V90 M154,68 V90 M198,68 V90 M242,68 V90 M286,68 V90" fill="none" stroke="currentColor"/>
<text x="88" y="84" text-anchor="middle">5</text><text x="132" y="84" text-anchor="middle" style="fill:var(--muted)">NULL</text><text x="176" y="84" text-anchor="middle">10</text><text x="220" y="84" text-anchor="middle" style="fill:var(--good)">0</text><text x="264" y="84" text-anchor="middle">8</text><text x="308" y="84" text-anchor="middle" style="fill:var(--muted)">NULL</text>
<text x="338" y="79">COUNT(bonus) = 4</text><text x="338" y="95" font-weight="bold">AVG = 23/4 = 5.75</text>
<text x="220" y="110" text-anchor="middle" style="fill:var(--good)">0 ek value hai, NULL nahi: gino</text>
</svg>
<figcaption>COUNT(*) saari 6 rows ginta hai; COUNT(col) aur AVG NULL cells chhod dete hain. Bonus ka AVG 4 se divide hota hai, 6 se nahi.</figcaption>
</figure>

Isliye hamesha: `COUNT(*) ≥ COUNT(col) ≥ COUNT(DISTINCT col)`.

**Khaali input pe:** GROUP BY ke bina aggregate query hamesha **exactly ek row** deti hai. `SELECT COUNT(*), SUM(salary), MAX(salary) FROM Emp WHERE did = 30` → (0, NULL, NULL). COUNT 0, baaki NULL.

Dhyan do: bonus = 0 (Kabir) NULL nahi hai; wo ginta bhi hai aur average me bhi aata hai.

### 9. GROUP BY aur HAVING

GROUP BY same value wali rows ka ek group banata hai; **saare NULL keys ek hi group** me jaate hain.

```sql
SELECT did, COUNT(*), SUM(salary) FROM Emp GROUP BY did;
```

| did | COUNT(*) | SUM(salary) |
|---|---|---|
| NULL | 1 | 50 |
| 10 | 2 | 140 |
| 20 | 2 | 115 |
| 40 | 1 | NULL |

4 groups. Did 40 ka SUM NULL kyunki uski ek hi salary NULL hai.

HAVING groups ko filter karta hai (WHERE ke baad):

```sql
SELECT did, SUM(salary) FROM Emp
WHERE salary >= 50
GROUP BY did
HAVING COUNT(*) >= 2;
```

1. WHERE: Asha (10, 60), Meena (10, 80), Kabir (NULL, 50), Arjun (20, 70). Ravi (45) aur Nisha (NULL) bahar.
2. Groups: 10 → 2 rows, NULL → 1, 20 → 1.
3. HAVING: sirf did 10 → result **(10, 140)**.

<figure class="fig">
<svg viewBox="0 0 510 156" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<defs><marker id="db-sql-s9-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<text x="10" y="16" font-weight="bold">1. WHERE salary ≥ 50</text><text x="190" y="16" font-weight="bold">2. GROUP BY did</text><text x="336" y="16" font-weight="bold">3. HAVING COUNT ≥ 2</text>
<rect x="10" y="24" width="144" height="126" fill="none" stroke="currentColor"/>
<path d="M10,42 H154 M10,60 H154 M10,78 H154 M10,96 H154 M10,114 H154 M10,132 H154 M66,24 V150 M114,24 V150" fill="none" stroke="currentColor"/>
<text x="38" y="38" text-anchor="middle" font-weight="bold">name</text><text x="90" y="38" text-anchor="middle" font-weight="bold">did</text><text x="134" y="38" text-anchor="middle" font-weight="bold">sal</text>
<text x="38" y="56" text-anchor="middle">Asha</text><text x="90" y="56" text-anchor="middle">10</text><text x="134" y="56" text-anchor="middle">60</text>
<text x="38" y="74" text-anchor="middle" style="fill:var(--muted)">Ravi</text><text x="90" y="74" text-anchor="middle" style="fill:var(--muted)">20</text><text x="134" y="74" text-anchor="middle" style="fill:var(--muted)">45</text>
<text x="38" y="92" text-anchor="middle">Meena</text><text x="90" y="92" text-anchor="middle">10</text><text x="134" y="92" text-anchor="middle">80</text>
<text x="38" y="110" text-anchor="middle">Kabir</text><text x="90" y="110" text-anchor="middle">NULL</text><text x="134" y="110" text-anchor="middle">50</text>
<text x="38" y="128" text-anchor="middle" style="fill:var(--muted)">Nisha</text><text x="90" y="128" text-anchor="middle" style="fill:var(--muted)">40</text><text x="134" y="128" text-anchor="middle" style="fill:var(--muted)">NULL</text>
<text x="38" y="146" text-anchor="middle">Arjun</text><text x="90" y="146" text-anchor="middle">20</text><text x="134" y="146" text-anchor="middle">70</text>
<line x1="14" y1="69" x2="150" y2="69" style="stroke:var(--bad)" stroke-width="2"/><line x1="14" y1="123" x2="150" y2="123" style="stroke:var(--bad)" stroke-width="2"/>
<line x1="158" y1="87" x2="186" y2="87" stroke="currentColor" marker-end="url(#db-sql-s9-arrow)"/>
<rect x="190" y="30" width="136" height="24" rx="5" style="fill:var(--good);fill-opacity:0.15;stroke:var(--good)"/><text x="258" y="47" text-anchor="middle">did 10: 60, 80</text><text x="336" y="47" font-weight="bold" style="fill:var(--good)">2 rows ✓ → (10, 140)</text>
<rect x="190" y="66" width="136" height="24" rx="5" fill="none" style="stroke:var(--muted)"/><text x="258" y="83" text-anchor="middle">did NULL: 50</text><text x="336" y="83" style="fill:var(--bad)">1 row ✗</text>
<rect x="190" y="102" width="136" height="24" rx="5" fill="none" style="stroke:var(--muted)"/><text x="258" y="119" text-anchor="middle">did 20: 70</text><text x="336" y="119" style="fill:var(--bad)">1 row ✗</text>
<text x="190" y="146" style="fill:var(--muted)">20 ki 2 rows thi, WHERE ke baad 1</text>
</svg>
<figcaption>Pehle WHERE rows kaat-ta hai, phir bachi rows ke groups bante hain, phir HAVING groups kaat-ta hai. Sirf did 10 ke paas 2 rows hain.</figcaption>
</figure>

Dhyan do: HAVING WHERE se pehle nahi chalta. Group 20 me originally 2 rows thi, par WHERE ke baad 1 bachi.

### 10. Three-valued logic, boundaries

- `NULL = NULL` → UNKNOWN. NULL check ke liye `IS NULL` / `IS NOT NULL` (ye two-valued: TRUE/FALSE).
- TRUE OR UNKNOWN = TRUE; FALSE AND UNKNOWN = FALSE; NOT UNKNOWN = UNKNOWN.
- `x BETWEEN a AND b` = `x >= a AND x <= b` (dono ends **inclusive**).

**Example:** `WHERE salary > 55 OR salary <= 55` lagta hai sab rows dega, par Nisha (NULL) ke liye U OR U = U → bahar. Result **5**, 6 nahi.

**Example:** `WHERE salary BETWEEN 50 AND 70` → 60, 50, 70 → **3** (50 aur 70 dono included).

<figure class="fig">
<svg viewBox="0 0 500 88" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">
<text x="10" y="26" font-weight="bold">salary</text>
<rect x="332" y="10" width="44" height="22" style="fill:var(--muted);fill-opacity:0.2;stroke:none"/>
<rect x="156" y="10" width="264" height="22" fill="none" stroke="currentColor"/>
<path d="M200,10 V32 M244,10 V32 M288,10 V32 M332,10 V32 M376,10 V32" fill="none" stroke="currentColor"/>
<text x="178" y="26" text-anchor="middle">60</text><text x="222" y="26" text-anchor="middle">45</text><text x="266" y="26" text-anchor="middle">80</text><text x="310" y="26" text-anchor="middle">50</text><text x="354" y="26" text-anchor="middle" style="fill:var(--muted)">NULL</text><text x="398" y="26" text-anchor="middle">70</text>
<text x="10" y="54">55 se bada OR ≤ 55</text><text x="178" y="54" text-anchor="middle" font-weight="bold" style="fill:var(--good)">T</text><text x="222" y="54" text-anchor="middle" font-weight="bold" style="fill:var(--good)">T</text><text x="266" y="54" text-anchor="middle" font-weight="bold" style="fill:var(--good)">T</text><text x="310" y="54" text-anchor="middle" font-weight="bold" style="fill:var(--good)">T</text><text x="354" y="54" text-anchor="middle" font-weight="bold" style="fill:var(--mark)">U</text><text x="398" y="54" text-anchor="middle" font-weight="bold" style="fill:var(--good)">T</text><text x="428" y="54" font-weight="bold">= 5 rows</text>
<text x="10" y="76">BETWEEN 50 AND 70</text><text x="178" y="76" text-anchor="middle" font-weight="bold" style="fill:var(--good)">T</text><text x="222" y="76" text-anchor="middle" font-weight="bold" style="fill:var(--bad)">F</text><text x="266" y="76" text-anchor="middle" font-weight="bold" style="fill:var(--bad)">F</text><text x="310" y="76" text-anchor="middle" font-weight="bold" style="fill:var(--good)">T</text><text x="354" y="76" text-anchor="middle" font-weight="bold" style="fill:var(--mark)">U</text><text x="398" y="76" text-anchor="middle" font-weight="bold" style="fill:var(--good)">T</text><text x="428" y="76" font-weight="bold">= 3 rows</text>
</svg>
<figcaption>NULL wali row dono queries me U hai, isliye bahar. BETWEEN me 50 aur 70 dono included hain.</figcaption>
</figure>

Dhyan do: NOT lagane se pehle U ko F mat banao. NOT U = U, aur wo row phir bhi nahi aati.

## Solved examples

Saare examples upar wali **Emp** aur **Dept** tables pe hain.

**Example 1 (MCQ, easy):** `SELECT COUNT(*), COUNT(bonus), COUNT(DISTINCT did) FROM Emp;` kya return karega?
(A) 6, 6, 4 (B) 6, 4, 3 (C) 6, 4, 4 (D) 4, 4, 3

**Soch:** COUNT ke teen roop → NULL kahan hai dekho.

**Solution:**
1. `COUNT(*)` = 6 rows.
2. bonus: 5, NULL, 10, 0, 8, NULL → non-NULL = 4 (0 bhi ginta hai).
3. did distinct non-NULL: 10, 20, 40 → 3.
4. Answer **(B) 6, 4, 3**.

**Galti kahan hoti hai:** (C) — `COUNT(DISTINCT did)` me NULL ko bhi ek value gin liya (DISTINCT SELECT ki tarah). COUNT kabhi NULL nahi ginta.

**Example 2 (NAT, medium):**

```sql
SELECT COUNT(*)
FROM Emp e LEFT JOIN Dept d ON e.did = d.did
WHERE d.dname <> 'EE';
```

**Soch:** LEFT JOIN + right table pe WHERE filter → NULL-padded rows ka kya hoga?

**Solution:**
1. LEFT JOIN ke 6 rows (upar wali table): dname = CS, EE, CS, NULL, NULL, EE.
2. `CS <> 'EE'` TRUE (2 rows). `EE <> 'EE'` FALSE (2 rows).
3. `NULL <> 'EE'` UNKNOWN (Kabir, Nisha) → WHERE phenk deta hai.
4. Answer = **2**.

**Galti kahan hoti hai:** 4 bolna — socha ki Kabir aur Nisha "EE me nahi hain" isliye aayenge. Par unka dname NULL hai, aur NULL ki comparison UNKNOWN deti hai.

**Example 3 (MCQ, medium):**

```sql
-- P
SELECT COUNT(*) FROM Emp
WHERE salary > ALL (SELECT salary FROM Emp WHERE did = 20);
-- Q
SELECT COUNT(*) FROM Emp
WHERE salary > ANY (SELECT salary FROM Emp WHERE did = 20);
```

P aur Q kya return karenge?
(A) 1 aur 4 (B) 2 aur 5 (C) 1 aur 5 (D) 4 aur 1

**Soch:** ALL → max, ANY → min.

**Solution:**
1. did 20 ki salaries: {45, 70}. Max 70, min 45.
2. P: salary > 70 → Meena → 1.
3. Q: salary > 45 → 60, 80, 50, 70 → 4. (45 khud nahi; NULL nahi.)
4. Answer **(A)**.

**Galti kahan hoti hai:** (C) — Q me Ravi (45) ko bhi gin liya, ya Nisha ke NULL ko. Strict `>` me barabar value nahi aati. (SQLite me ALL/ANY nahi hai, isliye maine MAX/MIN wale rewrite se check kiya.)

**Example 4 (NAT, medium–hard):**

```sql
SELECT COUNT(*) FROM Emp e
WHERE e.salary = (SELECT MAX(salary) FROM Emp WHERE did = e.did);
```

**Soch:** correlated scalar subquery → har bahari row ke liye apne dept ka max.

**Solution:**
1. Asha (10): max of dept 10 = 80; 60 ≠ 80 ✗.
2. Ravi (20): max 70; ✗. Meena (10): 80 = 80 ✓. Arjun (20): 70 = 70 ✓.
3. Kabir (did NULL): subquery `WHERE did = NULL` koi row nahi deta → MAX = NULL → `50 = NULL` UNKNOWN ✗.
4. Nisha (40): dept 40 me sirf uski NULL salary → MAX NULL; aur uski salary bhi NULL → UNKNOWN ✗.
5. Answer = **2**.

**Galti kahan hoti hai:** 3 ya 4 bolna — Kabir ko "apne NULL dept ka akela banda, to max wahi" maan lena. Correlated subquery me `did = e.did` NULL ke liye kabhi TRUE nahi hota, isliye uska group bana hi nahi (GROUP BY se ulta!).

**Example 5 (MSQ, hard):** Kaun si queries exactly {ME} return karti hain?

```sql
-- Q1
SELECT dname FROM Dept WHERE did NOT IN (SELECT did FROM Emp);
-- Q2
SELECT dname FROM Dept d
WHERE NOT EXISTS (SELECT * FROM Emp e WHERE e.did = d.did);
-- Q3
SELECT dname FROM Dept
WHERE did NOT IN (SELECT did FROM Emp WHERE did IS NOT NULL);
-- Q4
SELECT d.dname FROM Dept d LEFT JOIN Emp e ON e.did = d.did
WHERE e.eid IS NULL;
```

**Soch:** subquery ki list me NULL hai (Kabir) → NOT IN alarm.

**Solution:**
1. Q1: list = {10, 20, 10, NULL, 40, 20}. Kisi bhi did ke liye `did <> NULL` UNKNOWN → koi row TRUE nahi → **empty** ✗.
2. Q2: CS aur EE ke employees hain; ME ka koi nahi → {ME} ✓.
3. Q3: NULL hata diya, list = {10, 20, 40} → 30 NOT IN → {ME} ✓.
4. Q4: Dept LEFT JOIN Emp me ME ka partner nahi, to uski row me e.eid NULL → {ME} ✓.
5. Answer **Q2, Q3, Q4**.

**Galti kahan hoti hai:** Q1 tick karna — "30 list me nahi hai, to NOT IN TRUE" sochna. Ek NULL poore NOT IN ko UNKNOWN bana deta hai.

**Example 6 (NAT, hard):**

```sql
SELECT COUNT(*) FROM (
  SELECT did FROM Emp
  WHERE salary > 40
  GROUP BY did
  HAVING COUNT(bonus) >= 1
) g;
```

**Soch:** order: WHERE → GROUP BY (NULL group bhi) → HAVING with COUNT(col).

**Solution:**
1. WHERE salary > 40: Asha, Ravi, Meena, Kabir, Arjun. Nisha (salary NULL) bahar.
2. Groups aur COUNT(bonus):

| did | rows | COUNT(bonus) |
|---|---|---|
| 10 | Asha, Meena | 2 |
| 20 | Ravi, Arjun | 0 |
| NULL | Kabir | 1 |

3. HAVING ≥ 1 → did 10 aur NULL group.
4. Outer COUNT = **2**.

**Galti kahan hoti hai:** 3 bolna (COUNT(bonus) ki jagah COUNT(*) socha, to 20 bhi pass). Ya 1 bolna (NULL did ka group bhool gaye; GROUP BY NULLs ka ek group banata hai, aur Kabir ka bonus 0 non-NULL hai). Ya Nisha ko did 40 ka group de dena — WHERE pehle hi use hata chuka hai.

## Confusions clear karo

**Q:** LEFT JOIN me NULL kyun aata hai?
**A:** Left table ki jis row ka right me koi partner nahi, use rakhna hai par right ke columns ke liye koi value nahi — to SQL wahan NULL bhar deta hai.

**Q:** `WHERE col = NULL` kaam kyun nahi karta?
**A:** NULL se koi bhi comparison UNKNOWN hai, aur WHERE sirf TRUE rakhta hai. Sahi likho `WHERE col IS NULL`.

**Q:** NOT IN aur NOT EXISTS hamesha same kyun nahi?
**A:** Jab subquery me NULL ho tab NOT IN UNKNOWN deta hai (empty result), NOT EXISTS nahi. Bina NULL ke dono same answer dete hain.

**Q:** WHERE aur HAVING me farak?
**A:** WHERE har row pe, grouping se pehle; aggregate (SUM, COUNT) use nahi kar sakta. HAVING har group pe, grouping ke baad; aggregates use karta hai.

**Q:** `> ALL` empty subquery pe kya deta hai?
**A:** TRUE (har element of empty set wali condition vacuously true). `> ANY` empty pe FALSE. Aur agar ALL ki list me NULL ho to result kabhi TRUE nahi hota (FALSE ya UNKNOWN).

**Q:** DISTINCT aur GROUP BY NULL ke saath kaise behave karte hain?
**A:** Dono saare NULLs ko ek saath rakhte hain: DISTINCT ek NULL row, GROUP BY ek NULL group. Ye comparison (`=`) se alag rule hai.

**Q:** Aggregate query ne 0 rows match ki, phir bhi ek row kyun aayi?
**A:** GROUP BY ke bina poori table ek group hai, chahe khaali ho. Us group ka COUNT 0 aur SUM/AVG/MAX NULL. GROUP BY ke saath khaali input pe 0 rows aati hain.

## Khud try karo

**1.** `SELECT COUNT(*) FROM Emp WHERE NOT (salary > 55 AND bonus > 4);`

<details><summary>Answer dekho</summary>

| eid | salary > 55 | bonus > 4 | AND | NOT |
|---|---|---|---|---|
| 1 | T | T | T | F |
| 2 | F | U | F | **T** |
| 3 | T | T | T | F |
| 4 | F | F | F | **T** |
| 5 | U | T | U | U |
| 6 | T | U | U | U |

Answer **2** (eid 2, 4).

</details>

**2.** `SELECT AVG(bonus), SUM(bonus) * 1.0 / COUNT(*) FROM Emp;` dono values?

<details><summary>Answer dekho</summary>

SUM(bonus) = 23. AVG = 23/4 = **5.75**. Doosri = 23/6 ≈ **3.83**. Dono alag kyunki AVG sirf non-NULL (4) se divide karta hai.

</details>

**3.** `SELECT COUNT(*), SUM(salary) FROM Emp WHERE did = 30;`

<details><summary>Answer dekho</summary>

Koi row nahi bachti, par GROUP BY nahi hai to ek row aati hai: **(0, NULL)**.

</details>

**4.** `SELECT COUNT(*) FROM Emp WHERE salary BETWEEN 45 AND 60;`

<details><summary>Answer dekho</summary>

45 (Ravi), 60 (Asha), 50 (Kabir) → **3**. Ends inclusive; Nisha NULL bahar.

</details>

**5.** `SELECT COUNT(*) FROM Dept WHERE did IN (SELECT did FROM Emp WHERE salary >= 50);` aur same cheez JOIN se `SELECT COUNT(*) FROM Dept d JOIN Emp e ON e.did = d.did WHERE e.salary >= 50;`

<details><summary>Answer dekho</summary>

Subquery: Asha (10), Meena (10), Kabir (NULL), Arjun (20) → dids {10, NULL, 20}. IN: CS, EE → **2**. JOIN: (CS, Asha), (CS, Meena), (EE, Arjun) → **3**. Join ne CS ko do baar gina.

</details>

## Ek page me

- Order: FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY.
- SQL = bags; duplicates rehte hain jab tak DISTINCT na ho.
- Inner = Σ matches; LEFT = matches + unmatched left; FULL = + unmatched right bhi.
- NULL kabhi join me match nahi hota (NULL = NULL is UNKNOWN).
- Outer join: condition ON me → rows bachti hain; right table ki condition WHERE me → NULL rows mar jaati hain.
- NATURAL JOIN saare same-naam columns pe.
- `> ALL` = > max, `> ANY` = > min; boundary pe strict/non-strict dekho.
- `NOT IN` + list me NULL → empty. `NOT EXISTS` NULL-safe.
- IN outer rows duplicate nahi karta; JOIN karta hai.
- COUNT(*) sab rows; COUNT(col), SUM, AVG, MAX NULL skip; AVG = SUM/COUNT(col). Khaali pe: COUNT 0, baaki NULL, ek row.
- GROUP BY / DISTINCT: saare NULL ek group/ek row; COUNT(DISTINCT) NULL nahi ginta.
- 3VL: T OR U = T, F AND U = F, NOT U = U; WHERE/HAVING sirf TRUE. BETWEEN inclusive.

Revision ke liye **Short note** tab dekho.
