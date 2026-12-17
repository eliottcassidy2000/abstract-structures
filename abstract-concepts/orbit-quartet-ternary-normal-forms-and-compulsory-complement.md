# Quartet repair: the two mod-three defects and price of a compulsory complement

Continue the [four-direction binary-code repair](https://github.com/eliottcassidy2000/abstract-structures/blob/16d2114acb40f2772f01bc8fa117ee6e7eb414e4/abstract-concepts/orbit-selective-complement-four-prime-rank-binary-code.md). Orbit-selective reads are binary rows; any four relevant orbit columns must have full rank at each possible prime. This does not address physical realization by runner masks.

## All ternary defects of a binary-independent quartet

Up to a column permutation, a quartet independent mod 2 fails mod 3 iff its nonzero row types are *exactly* one of these two families (repeated rows allowed):
1. The four rows of J_4−I_4.
2. The rows 1001,0101,0011,1110.

In fact a dependence at 3 has full support: a mod-2 independent set of at most three columns already has an odd minor of magnitude at most two, hence a unit. The four coefficients can be chosen ±1. With four equal signs, allowed nonzero rows have weight 3. With three equal signs, allowed rows either mark one positive together with the negative, or all three positives alone. With two of each sign every allowed row has even weight, contradicting binary rank four. In each permitted family there are just four nonzero types, and independence requires all four. Their determinants are ±3. No prime ≥5 can fail: a nonzero odd 4-minor has magnitude at most 3, by bordering a binary order-four matrix to a sign matrix of order five and using Hadamard's determinant bound. So these are the only cross-characteristic defects once binary independence is known. The mandatory all-ones row rules out both families.

## Exact cost with the global complement mandated

For n=4 through 12 named orbits the sharp row budgets with one compulsory all-ones row are

    n   4 5 6 7 8 9 10 11 12
    k   4 5 5 6 7 7  8  8  8

Proof: in this model every nonzero binary kernel word has even weight at least six. For a dimension-j kernel subspace, each active coordinate contributes exactly 2^(j−1) to the total weight of its nonzero words. Thus n active coordinates cannot support j free binary dimensions when 6(2^j−1)>n 2^(j−1). This gives the listed lower bounds: at n=5,7,8,9,10,11,12 use respectively j=1,2,2,3,3,4,5 to exclude one fewer row (at n=4,6 use four independent columns and j=2 respectively).

Constructions are most simply specified by their binary kernels:
* n=4: trivial kernel, take any basis of its orthogonal space containing the all-ones vector.
* n=5 and 6: use the trivial kernel for five, and the length-six repetition kernel for six.
* n=7: extend the length-six repetition generator by one zero.
* n=8 and 9: take two length-nine generators with weight-six supports {1,2,3,4,5,6} and {1,2,3,7,8,9}; append no other generators. Their XOR has weight six; at n=8 delete a coordinate by shortening the nine-word code at that coordinate (keep zero there, then delete), which lowers the kernel dimension from two to one.
* n=10,11,12: at length 12 take the four-dimensional row space of a 4×12 matrix consisting of all nonzero columns of F2^4 except the three nonzero points in one two-dimensional subspace. Each nonzero functional had weight eight on all 15 nonzero points and has weight zero or two on the excluded line. The shortened code therefore has even weights six or eight. For length 11 and 10 shorten at one or two coordinates; this gives parity checks of rank at most eight and preserves even distance six.

In every case the orthogonal space contains the all-ones word and can take it as a basis row. The cited unit-minor lemma then promotes each binary quartet certificate to every prime. At n=8,10,11 the compulsory read costs one extra row compared with the unrestricted banks already constructed. It also costs one at n=5. The palette statement is universal over future prime assignments with at most four active orbits per prime; rows can be picked in advance.
