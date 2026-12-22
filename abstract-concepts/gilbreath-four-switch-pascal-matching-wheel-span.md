# Four adjacent switches: Pascal matching before wheel admissibility

# Four independent Gilbreath swaps first fit at depth ten, span 342

**Scope.** Four disjoint swaps of adjacent gaps from a common two-valued positive even palette. Their four bits must all change the apex, and all sixteen words must pass the ordinary prime-wheel admissibility test (not assumed prime). Extends the [actual three-pair bank](https://github.com/eliottcassidy2000/math/blob/2bd7c7f8d343a2f1d6addd5a1e388104e60bc966/research/cauchy-gilbreath-actual-prime-three-pair-marginal-bank.md) and [seven-pair wheel bound](https://github.com/eliottcassidy2000/math/blob/ae611ec8cabd3b4cb504d83174c8e4f00fe2e143/research/hadamard-gilbreath-undilated-switch-bank-dickson.md).

Let A<B. After the first fold every cell lies in {0,B-A}; thus the apex is (B-A) times the parity of the B-sites among the nonzero Pascal row positions. A swap changes that parity exactly when it crosses a 0/1 boundary in the Lucas row. Four independent switches require a matching of size four in the path of those boundaries. For depths 0 through 9 the matching sizes are 0,0,1,0,2,2,3,0,2,2. At depth 10 the support is {0,2,8,10}, the matching is unique with left endpoints {0,2,7,9}, and the three fixed positions are 4,5,6. Depth 11 has only two boundary edges. At depth 12 the support is {0,4,8,12}; the four possible matchings have left endpoints (0,3 or 4,7 or 8,11). This gives the smallest depth, not a statement about nonadjacent exchanges or larger palettes.

## Exact arithmetic results

For depth 10 the minimum possible span is 342, with both individual phases and one common wheel phase. The only minimizers have A=18, B=42 and fixed triples (42,42,18), (42,18,42), (18,42,42). The least possible larger gap is likewise 42, attained only by these three charts. At depth 12 the analogous minimum span is 750, uniquely (30,90), left endpoints (0,3,8,11), fixed word (90,30,30,30,90). Both minima are in ordinary gap units, not half-gap units.

For the first depth-ten chart, the union of all sixteen prime-site offset sets is

    0,18,42,60,78,102,120,162,204,222,240,264,282,300,324,342.

Allowed common starting residues modulo 2,3,5,7,11,13 are respectively {1},{1,2},{4},{4},{7},{3,6,11}. Exactly six residues modulo 30030 survive: 7949,12569,17189,17959,22579,27199. For the other two fixed triples replace the mod-11 choice by 5 or 3. Every larger prime has more residues than the sixteen union sites. The 16 masks split into two eight-window banks; every three-coordinate marginal agrees and the integer apices differ by 24. The pair boundaries and three fixed cells are preserved.


[Proof and exact billion-prime census](https://github.com/eliottcassidy2000/math/blob/9e1dc6b13fe967b453c8de531b4c45e6bdf47dbb/research/fermat-gilbreath-four-switch-minimum-depth-and-span.md). No two-valued window beginning in distinct gap values appeared at either depth 10 or 12 below one billion; this is not a global exclusion. Distinguish conditional wheel legality from actual consecutive prime realization.
