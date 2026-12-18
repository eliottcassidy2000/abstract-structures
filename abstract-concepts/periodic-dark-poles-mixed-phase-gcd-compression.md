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

## At denominator two, a sharp mass-profile condition

In the mixed period-three case with g=2, the only candidate trace is zero. The determinant-one period transfer squares to −I, so the full sequence satisfies x_(j+6)=−x_j. Zeros are therefore periodic mod 6; no two can be adjacent. For a nonconstant mass profile there cannot be three zero residues: they would alternate, and the recurrence at all three remaining residues would force each of the three masses to equal 2/λ. Thus there are exactly two zero residues in a genuinely mixed case. Their spacing is two in one direction and four in the other, not three (which would give the same phase mod 3). Write u,u+2 for the length-two pair. Then the middle mass m_(u+1) forces λ=2/m_(u+1). The complementary length-four Dirichlet determinant, at this λ, is the negative sum of its other two diagonal entries, since its central mass is again m_(u+1). Therefore it vanishes exactly when

    m_u + m_(u+2) = 2 m_(u+1).

Conversely that arithmetic-progression condition supplies the two short-block eigenvectors with nonzero end values. Glue them across the two zeros and repeat to get a six-antiperiodic mode with exactly those zero residues, and hence precisely the compatible choices of endpoints and marks on them. For instance masses (1/2,1,3/2) at residues (0,1,2) give zeros 0,2 mod 6 at λ=2. No nonconstant profile with marks in *all three* phases can have a dark pole at g=2. The resonant denominator-three family above shows that the cutoff is sharp.

Parallel work: [Cauchy's compression](https://github.com/eliottcassidy2000/math/blob/9de3b6140f518487c68d767a2fe9624830e5c0f1/research/cauchy-tournament-clock-mixed-phase-dark-pole-compression.md), [the mixed-phase correction and subgroup compression](https://github.com/eliottcassidy2000/math/blob/f117bab942ba91fdf115638cbc52b87275702dc7/research/tournament-clock-mixed-phase-dark-pole-compression.md), and [the single-return-test compression](https://github.com/eliottcassidy2000/math/blob/36d1f92f4250cdf8a4c071a25e29998dfaa6046b/research/tournament-clock-mixed-phase-dark-poles-single-period-test.md). The extra result here is the adjacent-phase obstruction and the sharp denominator-two mass criterion, not priority for general mixed-phase compression.

## Integral ideal and exact prime-power depth at denominator two

[Littlewood's unit-ideal transport](https://github.com/eliottcassidy2000/math/blob/59d18c8a54561daf12bb14e405ed93fd0d72c401/research/littlewood-tournament-clock-one-synthetic-phase-zero-mark.md) motivates a direct local calculation. Write a=2−λL, b=2−λB, c=2−λC for the three diagonal coefficients, with B the middle mass. For the six-step pattern with zeros at 0,2,6, the length-two polynomial is b, and the length-four polynomial is abc−a−c. Hence the two-polynomial ideal over any coefficient ring is

    (b, abc−a−c) = (b, a+c)
                 = (2−λB, λ(2B−L−C)).

This is literal ideal equality, not a real-root radical argument. Let masses be integers and Δ=2B−L−C. At an odd prime ℓ, both reads vanish modulo ℓ^k precisely when ℓ does not divide B and ℓ^k divides Δ, with unique λ=2/B in that ring. At 2^k, k≥2, the complete count is:
- B odd: one λ iff 2^(k−1) divides Δ, else none. The required λ has valuation one.
- B ≡2 mod 4: two λ iff 2^k divides Δ, else none. The two solutions lift the unique odd λ modulo 2^(k−1).
- B ≡0 mod 4: none, since 2 is not in the ideal generated by B modulo 2^k.

Thus the same geometric zero seam permits one extra dyadic digit of imbalance in the odd-middle case; an exact rational dark pole still requires Δ=0. The count is for the normalized integer-mass chart and a fixed requested 0,2,6 zero pattern; it is not a global local-to-global principle.