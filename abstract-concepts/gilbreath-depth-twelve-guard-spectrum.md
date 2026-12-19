# The guard-prime spectrum of the 74 isolated-ten depth-12 cones

A word of 13 half-gaps in 1..5, with at most one 5, has marked prime offsets A (zero and twice each partial sum). The fold is the iterated adjacent absolute difference. A prime guard on A chooses a residue for the start modulo each small prime, killing no marked offset but forcing each unmarked slot composite for sufficiently large starts. Parity handles odd offsets. Define the guard cap as the *least possible largest* guard prime, not the minimum modulus product.

There are 74 nonbinary words admissible at every prime. Their exact guard caps are:

| cap | words |
|---:|---:|
| 13 | 6 |
| 17 | 28 |
| 19 | 24 |
| 23 | 16 |

The first six each have exactly one full phase through 13, and all six primes (including parity) are indispensable at that cap. Below, private slots are offsets killed only by the corresponding prime in order 2,3,5,7,11,13.

| word | start mod 30030 | private slots |
|---|---:|---|
| 3133212343215 | 6023 | 3, 10, 2, 18, 38, 48 |
| 3132123432153 | 8843 | 3, 4, 2, 26, 56, 36 |
| 1234321534321 | 8861 | 3, 10, 14, 8, 38, 18 |
| 1234351234321 | 21101 | 3, 10, 14, 18, 8, 50 |
| 3512343212313 | 21121 | 1, 2, 24, 12, 10, 30 |
| 5123432123313 | 23941 | 1, 2, 4, 48, 28, 18 |

All six have apex 2. The four apex-3 words (2343212343215, 2123432343215 and their reversals) all have minimal cap 19. Thus the two heights have different available guard budgets. This does not imply a cap-19 minimum product. Every guarded progression leaves an admissible tuple of fourteen marked linear forms: at guard primes none of the forms vanish, and at p>=17 a tuple of fourteen forms cannot hit every residue. Dickson would realize every guarded word infinitely often. No such depth-12 consecutive-prime word has been verified. This is compatible with the independent [finite depth-12 exclusion through 10^11](https://github.com/eliottcassidy2000/math/blob/6b49a2fc519e4a547fa190fe14a1aa98a8e662c7/research/gilbreath-isolated-gap-ten-exact-depth-twelve-through-100-billion.md). A separate replay using CRT through 19, cutting by endpoint, tested 114,147,970 word/start pairs above 19; 164 survived divisibility through 2999. Nine have all marks prime by trial division, all start at 41 or below, and all nine skip prime interlopers. A divisibility hit was not counted when a mark equalled the trial prime.

## Reproduction

Enumerate all eligible half-gap words in lexicographic order, retaining only those with at least one nonbinary child after length 5 (two binary children cannot yield a nonbinary apex). Discard a word if any set of translated marks covers all residues for p=2,3,5,7; at length 13 also check 11,13. A higher prime exceeds the number of marks. This yields 74 words, 70 with apex 2 and four with apex 3. For each word, form the bit mask I of even unmarked offsets between 0 and max A. For each odd p<=23 and residue r with every (r+a) nonzero modulo p on A, form the mask B(p,r) of offsets i in I for which (r+i) is zero. For successive caps 3,5,7,11,13,17,19,23, exhaust one residue per prime; accept iff OR of the chosen masks equals I. During recursion one can prune when OR with all masks on the remaining primes still misses a slot. Including every prime does not overstate the least cap: a legal choice at any unused prime exists by admissibility and does not destroy coverage. Reflection is n -> -n-max A and pairs the six cheap phases. The cap census separates congruence obstruction from the independent arithmetic requirement that marks actually be prime.

## Archive cross-checks

- [Simplicial up-Laplacian](https://github.com/eliottcassidy2000/math/blob/10f29679ee35fc4ec08435c5fc5c0b4593a359ba/01-canon/theorems/THM-224-simplicial-up-laplacian.md): edge incidence is independent of the orientation signs needed for the matrix. In the present census the Boolean cover forgets how many primes hit a slot; the private-slot witnesses restore the named information required for indispensability.
- [Half-angle and constant-term alias](https://github.com/eliottcassidy2000/math/blob/1836736177d365bb221f8309fc1bb6166ab744e7/01-canon/theorems/THM-2142-the-half-angle-bridge-ab-monoid-is-the-ctu-cyclotomic-skeleton.md): a finite root-of-unity average can retain nonzero charges. Likewise retaining all marked residues is not a certificate that skipped offsets were killed. The separate complement mask prevents this precise false inference.
- [Tree-moment integral and finite certificates](https://github.com/eliottcassidy2000/math/blob/4e2c50562e26faa2a32bf124d48a53fae8e16178/05-knowledge/results/session31_mirror_mrb_20261022/tree-moments/TREE_MOMENT_BRIDGE.md): distinguishes the true moment measure from its finite certificates. Here the reduced certificate is a single CRT phase, not a probability model for the primality of its marked tuple.
