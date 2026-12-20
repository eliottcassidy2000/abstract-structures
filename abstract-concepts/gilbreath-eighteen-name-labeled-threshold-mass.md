# Labeled mass of the eighteen-name two-read threshold

Fix the root label. Combining [the 18-name equality classification](https://github.com/eliottcassidy2000/math/blob/4addd4754b8e240406d224f7794c79609c0d473b/research/euler-gilbreath-two-name-eighteen-equality-shapes.md) and [the labeled counting convention](https://github.com/eliottcassidy2000/math/blob/93c372a265f2174469756e6a1bd703314f466ebd/research/hadamard-gilbreath-optimal-two-name-panels-labeled-count.md), put p*=8−sqrt(62). The exact numbers of labeled optimal unread graphs are:

| Sector | One root child | Two root children | Total |
|---|---:|---:|---:|
| p<p* | 122,522,400 | 0 | 122,522,400 |
| p=p* | 122,522,400 | 65,708,763,120 | 65,831,285,520 |
| p>p* | 0 | 60,526,065,600 | 60,526,065,600 |

Thus, conditional on a uniform labeled choice at the threshold, the only shape which wins below has probability 122522400/65831285520 (about 0.186%). The set which stops winning just above has probability 5305219920/65831285520 (about 8.06%), despite accounting for seven of the twenty unlabeled shapes.

Proof. The unique one-child type has eight leaves under that child and two interchangeable triangle partners with three leaves each, so its label count is 17!/[2·8!·(3!)²]. For the two-child shapes let a≤b in {0,1,2} be the two nonroot triangle leaf counts, L=13−a−b, and fix the larger root star with j leaves. For each j from ceil(L/2) through 8 at equality or 7 above it, sum

    17! / (a! b! j! (L−j)! · 2^[a=b] · 2^[2j=L]).

The two factors of two reflect independent choices of swapping equal triangle branches or equal root stars. Summing by decoration (00,01,02,11,12,22) yields respectively
(85765680,1298737440,4263779520,4263779520,24553488960,31243212000) at the tie and
(49008960,931170240,3528645120,3528645120,22348085760,30140510400) above.
These counted objects are synthetic observation panels, not actual prime-gap blocks.

Archive parallels:
* [Unique-cycle chord necklaces](https://github.com/eliottcassidy2000/math/blob/109d8615a4791e8c6d23baf650754de7f11e7e57/05-knowledge/results/session103_words_necklaces_20261029/necklaces/FAITHFUL_CHORD_NECKLACES.md): the intrinsic unique cycle fixes the coordinate frame, but its stabilizer still needs to be counted; here the triangle and the root are intrinsic and only the two sets of branch swaps remain.
* [Even-resonance Bessel residuals](https://github.com/eliottcassidy2000/math/blob/7974529664b0c3b6d081ecf5b11a33a2b29dd55c/01-canon/theorems/THM-3140-even-resonance-bessel-residual-newton-exclusion.md): a shared coarse threshold need not mean a shared mechanism below it. At the panel threshold the root bridge agrees, yet the labeled masses of the one-child and two-child branches differ by orders of magnitude.
* [Cyclotomic dimension of the fourteen-fold star](https://github.com/eliottcassidy2000/math/blob/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4/05-knowledge/hypotheses/HYP-3772-crystallographic-dimension-hierarchy-triple-six-lrc14.md): identify the full action before halving paired representatives. Here the two independent swap symmetries lead to divisors one, two, or four, not a universal half.
