# A tetrahedral discounted boundary for three sampled Gilbreath tests

[Stride-three conservation](https://github.com/eliottcassidy2000/abstract-structures/blob/0df843a1bd320bda957980ad9a5a5ce300aa9122/abstract-concepts/gilbreath-rank-stride-cross-slice-conservation.md) leaves three joint signed tests at five reads, even though neither apex slice has a conservation law by itself. [Weighted prime boundary signs](https://github.com/eliottcassidy2000/math/blob/c743e29161b7e7007d383f72a2cd8d26d477fb6b/research/littlewood-gilbreath-prime-weighted-boundary-sign.md) give a two-level comparison; [the flow polytope](https://github.com/eliottcassidy2000/abstract-structures/blob/d8e9d85039c1a6f4354bc2a7727f0fab03dd82e0/abstract-concepts/gilbreath-terminal-bank-flow-polytope.md) describes unweighted asymptotic frequencies. Here the full discounted boundary set can be described exactly.

## The three potentials are one four-state register

Fix any dyadic gap count n divisible by eight. At each start i divisible by three, let A_i be the product of residue signs at i,i+4,…,i+n−4, and B_i the product at i+1,i+5,…,i+n−3. The three surviving potentials are A, B and AB: write the eight lanes in reverse residue order. The ideal (1+x)^4 couples lanes opposite each other, and the two missing phases forbid lanes 1 and 2. The two eligible opposite pairs give A and B. In direct residue order define C_j as the product over positions congruent to i+j modulo four in the n-sign window. Three steps update
```
(C_0,C_1,C_2,C_3) ↦ (C_3, e_0 C_0, e_1 C_1, e_2 C_2).
```
Here e_d is the apex sign at start i+d; each e_d can be chosen freely on arbitrary tapes by choosing the entering sign. A=C_0, B=C_1 in direct residue order. Thus A′=C_3 is forced if the full lane state has already been fixed, whereas B′ is free. Each skipped e_2 can independently set the *next* C_3 in advance, and every marked e_0 fixes the desired B′. When only A,B at the cutoff are specified, the initial C_3 is free and every future word in the four vertices is realizable. This reconciles [Neményi's visible initial condition](https://github.com/eliottcassidy2000/math/blob/c940dea90a1d865f17b8b82907c47cf2f8a87dba/research/nemenyi-gilbreath-stride-three-weighted-potential-sharp.md) with [Cauchy's full-state condition](https://github.com/eliottcassidy2000/math/blob/03a9c944b4fdc978edae182ab177d0b0dc8c6179/research/cauchy-gilbreath-stride-three-weighted-tails.md). The finite graph also gives all 16,384 length-seven visible words.

## Discounted range: the true sharp one-coordinate and joint thresholds

Let V_t=(A,B,AB) at the t-th sampled start after the cutoff. For weight r^t, 0<r<1,
```
Σ_(t≥0) r^t (V_t−V_(t+1)) = V_0 − (1−r) Σ_(t≥1) r^(t−1) V_t .
```
Each coordinate has the sign of its initial bit or is zero when that coordinate never flips. Its magnitude is twice the geometric mass of future opposite bits. Conditional on just the visible initial pair, the discounted average ranges over the attractor of the four maps y↦(1−r)v+r y, one for each tetrahedral vertex v. Conditional on the full initial state, the first digit A₁ is forced; use only the two vertices with the prescribed A₁ in the first step, then use the same unrestricted attractor. This can force a sharp first-drop term without deciding the rest of the weighted sum.

The exact threshold for the full visible-initial joint attractor to be the whole tetrahedron is r≥3/4. Indeed a point in the tetrahedron lies in one of its first-level images iff at least one barycentric coordinate is at least 1−r. Since the maximum coordinate is always at least 1/4, the images cover exactly for r≥3/4. In the covering case, repeatedly selecting a containing image produces a valid address; otherwise the barycenter is already excluded at level one. Each scalar coordinate, however, fills its entire signed interval for r≥1/2 by the same two-map argument. Thus from 1/2 to 3/4 every scalar range fills, yet a central joint region is impossible. This is an exact quantitative distinction from judging the coordinates separately.

On actual consecutive primes all these identities apply. On all odd primes below 30 million, with n=8 and rank zero residue, the four vertex counts in order (++,+−,−+,−−) are 154037, 152490, 152780, 159977. Their longest completed constant runs are 8, 9, 9, 10 sampled starts. These finite counts do not prove recurrence or the integer prime-2 wall. At n=8, arbitrarily long constant sign stretches of both signs alone cannot prove strict nonzero margin: impose s_j=s_(j+4) for j≡0,1 mod 3. The constraint chains have at most three vertices and bounded diameter; assigning whole chains to alternating long intervals gives both kinds of arbitrarily long stretch while leaving A=B=+ on the sampled ranks. An additional prime adjacency input is needed.

## Historical controls

- [Tournament path-complex proof attempt](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md): compare a pairwise admissibility check with actual boundary closure; the source's β₁–β₃ claim is not used.
- [Exact mixed-sign entry scanner](https://github.com/eliottcassidy2000/math/blob/c14e392e8f64d80243c34354680f818fd4769503/05-knowledge/results/amm12592-entry-proof-boxeph.md): preserve the feed phase in a reduced replay; identical aggregate counts need not leave the same successor.
- [Two-sign Collatz edge coloring](https://github.com/eliottcassidy2000/math/blob/34d645581ec75f28372f0843f9e1a7da36292a19/05-knowledge/results/six_tutte_collatz_20261116/UNION.md): retain the matching when passing to the degree-two complement; the overlay alone does not specify legal continuation.
