# Mixed-phase marks have an exact phase-by-phase gcd compression

Start from the [same-phase compression](https://github.com/eliottcassidy2000/math/blob/2fb32313a55172711f79cfb27471059284d7291c/research/tournament-clock-periodic-dark-poles-repeated-off-grid-phase.md) and its [common block spectrum criterion](https://github.com/eliottcassidy2000/math/blob/8eb8de9606eb33e3172320234d6baddcfa6c717c/research/tournament-clock-universal-dark-poles-common-block-spectrum.md). For a positive p-periodic mass profile, arbitrary mixed-phase free marks can be compressed to at most 2p+1 Dirichlet-polynomial tests, independent of the count of free marks.

Choose the earliest free mark j_a at each occupied phase a, and let j_* be the first free mark overall, j_last the last. Use the following interval tests in their actual phase:
1. The two exterior intervals [0,j_*] and [j_last,N].
2. For every other occupied phase, the interval [j_*,j_a].
3. For any phase a with at least two free marks, one virtual interval of length p h_a from j_a, where h_a is the gcd of (j−j_a)/p over its later marks.

The gcd of these characteristic polynomials has exactly the dark poles as roots. A length-one interval has polynomial 1. For an interval spanning intervening free marks in rule 2, fill them with their nominal periodic masses in the calculation. This does not change a full solution already zero there. Conversely start from x_0=0, x_1≠0 and evolve with the nominal masses. Test 1 on the left enforces x_(j_*)=0, and tests 2 enforce x_(j_a)=0. A nonzero second-order solution cannot have adjacent zeros. If M_a denotes an all-period return on the line representing a zero at the named phase, the set of integers h for which M_a^h preserves the zero line is a subgroup of Z. Thus test 3 is equivalent to preserving the zero at every later mark of phase a, by Bézout, even when h_a is not an actual spacing. Now the right exterior test imposes x_N=0. Nominal replacement of all free masses can finally be undone because the mode vanishes there. Necessity follows by reading the same zero solution on these intervals.

## A new obstruction specific to mixing phases

Suppose a phase a occurs twice and another marked phase is a±1 mod p. If M_a already preserved the zero line after one period, the mode would have a zero at *all* sites of phase a (extend the periodic recurrence both ways). Then a mark in the neighboring phase would force adjacent zeros. This excludes the single-period Dirichlet factor B_a at every repeated phase with a neighboring marked phase. Hence, at a hidden energy λ, the surviving condition at such phases is

    U_(h_a−1)(tr(M(λ))/2)=0.

The period matrices at different phases are conjugate. For p=3 and at least two occupied phases, every repeated phase has a neighbor, so the exact candidate trace values, before the other interval tests, lie in {2cos(πl/g): 1≤l<g}, where g is the gcd of all h_a for repeated phases. In particular g=1 excludes *all* dark poles, not just the usual positional-gcd explanation. If no phase repeats, only tests 1 and 2 are needed. The trace cutoff is necessary, not sufficient by itself for a dark pole.

## A genuine resonant mixed-phase family

Index masses by residues 0,1,2 and take (1/2,1,1), with diagonal 2 and unit off-diagonal magnitude. At λ=2, x_0=0,x_1=1 generate the repeating nine-site mode

    0,1,0,−1,−1,1,1,0,−1.

Its zero phases mod 9 are 0,2,7. Set N=9q for q≥1 and mark every interior zero from those classes. They include at least two phases mod 3, and for q≥2 include all three. The ordinary gcd of the marks and N is one. The left block has length two and only pole 2, so exactly one dark pole occurs. The period trace is −1, giving order three on the zero line; for q≥2 or wherever a phase repeats, the normalized within-phase spacings have gcd three. In particular this is not the one-period fixed-phase factor in the same-phase example.

This concerns the finite spectral reduction, not an equivalence with arithmetic descent or absolute shtukas. A structural link to the atlas's [Sylow seam](https://github.com/eliottcassidy2000/abstract-structures/blob/b48d7ae368c8df301b59c6f7933c8126b5ee9a74/abstract-concepts/project-zeros-seam-sylow-splitting-and-binary-character.md) is the need to retain actual stabilizers of the marked linear data, not just an unmarked orbit length. Here the stabilizer is a subgroup of Z acting on a projective line.