# Gilbreath frontier: the exact signed cost of a reflection

The [nonreflecting upper-edge calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/a121aa8612fb71afe19bb41a284c81ceaf2421b3/abstract-concepts/gilbreath-gap-hole-slack-maximal-append.md) extends to every append by keeping the locations and sizes of the actual reflections. This is a deterministic integer identity, not a sign-independence model.

Use old half-gap drivers a_0,...,a_(L-1), old slacks s_i=1+sum_(j>i)a_j-a_i, and append half-gap x. Set b_0=x, b_(i+1)=|b_i-a_i|, r_i=max(a_i-b_i,0), and c=b_L. The new leading apex is |2c-1| if the old one was 1. With new slack s'_i=1+sum_(j>i)b_j-b_i, the exact criterion for the new edge to remain hole-free is nonnegativity of
```
s'_L = 1-c,
s'_i = sum_(k>=i) s_k + (c-1)(L-i-1)
       + 2 r_i - 2 sum_(j>=i+2) (j-i-1) r_j,     0<=i<L.
```
Here the old-index sums stop at L-1. Indeed b_(i+1)=b_i-a_i+2r_i, so b_i=c+sum_(j>=i)(a_j-2r_j). The upper-edge algebra applies to the signed coefficients a_j-2r_j (the proof there uses only sums of a list). Equivalently, the change in each old coefficient under replacement a_j -> a_j-2r_j is -2(j-i-1)r_j. This also proves the formula directly by counting occurrences.

Thus a reflection credits its own slack, has no effect at the previous row, and debits every earlier row with a weight increasing linearly in separation, *at fixed final c*. A tight row with c=1 and no local reflection requires that its entire suffix slack covers twice the first moment of the delayed reflections. For c=0, also pay the staircase L-i-1. The identity distinguishes real cancellation from the bound obtained by counting the number of reflection sites.

**Genuine equality.** Starting at 2, the consecutive-prime step 23 -> 29 has a=(2,1,0,0,0,0,1), x=3 and b=(3,1,0,0,0,0,0,1). Its only reflection has height 1 at j=6. At i=0, c=1 makes the staircase contribution zero. The old suffix slack 10 is spent exactly by the debit 2*(6-1)=10, leaving zero headroom. This does not create a hole.

**Finite replay.** For all consecutive steps from 3 through the primes below 10,000, 752,151 nonterminal slack coordinates agree with the formula. In that finite range none of the coordinates with local reflection would become negative by deleting only its local positive term with all other terms fixed. That deletion is a test of the accounting, not a realizable prime perturbation. To replay, start a=[] and q=3 and for each next prime form b and r by their recurrences. Sweep the old indices right-to-left keeping suffix sums of a, b, s, r and j*r. Compare the formula with 1+sum_(j>i)b_j-b_i and then use b as the next driver list.

Three independent archive cues:
- [Runner-clock obligation hypergraphs](https://github.com/eliottcassidy2000/math/blob/70e7729f4082c794a282d2169e4a73c8bcee1c48/07-reflections/lrc-obligation-hypergraph-private-pivots-s574.md): keep each slack coordinate as a separate obligation, because covering the total does not certify a locally tight row.
- [Weighted tournament contact kernel](https://github.com/eliottcassidy2000/math/blob/c9e0641e7c1574df6478f1ecc77873206c5615b5/01-canon/theorems/THM-4465-weighted-tournament-shear-production-and-contact-kernel.md): replacing a signed boundary kernel with its scalar mass loses sign; here positions at lag 0, 1 and 2 already have weights of three different types.
- [The Chan–Pak two-port continuation cutoff](https://github.com/eliottcassidy2000/math/blob/77569f0fdf73cd67537af8c812c72d020e300949/05-knowledge/results/chanpak_square25_dilation_20261123/TWO-PORT-RIGIDITY.md): the exact c=0,1 grammar is a valid continuation test, but the rank order of admissible prime gaps is separate from what happens inside the grammar.

The missing step is bounding these *actual* delayed reflections at the prime-2 frontier, or proving the next actual gap avoids any resulting holes. No resolution of Gilbreath or of a Rule 30 prize question is claimed.
