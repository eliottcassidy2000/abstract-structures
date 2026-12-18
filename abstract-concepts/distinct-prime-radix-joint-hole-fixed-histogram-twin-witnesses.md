# A joint histogram hole on distinct prime radices, with twin-prime marginal witnesses

This sharpens the [complementary-wheel example](https://github.com/eliottcassidy2000/math/blob/3c94513d9eaa16e9d11f2dece9e363b073adfe55/research/hardy-littlewood-antiperiodic-carry-free-exact-zero-residue.md): replace the composite modulus 35 by the prime 7, and change the target on that side. The condition that forbids gluing is a parity of the two folded column counts. No estimate on the full prime pool follows.

## Exact example in base 6

Let U range over eight base-6 digits using four zeros and four ones (leading zeros allowed). Set n=46656 U+12875. This fixes all six suffix digits, gives n≡5 mod 6, and allows n+2 without any carry into U. Mark A if 37 | n+1 and B if 7 | n+3. The suffix was chosen so these marks are respectively U≡0 mod 37 and U≡2 mod 7.

Group the eight positions by their phase j modulo 4. In each group let a_j be the number of ones, an integer from 0 to 2. Set c0=a0+a2 and c1=a1+a3, with c0+c1=4. Mod 37 the weights are (1,6,−1,−6). If the corresponding signed sum vanishes, each signed difference vanishes: writing d0=a0−a2, d1=a1−a3, the congruence d0+6d1=0 gives 37 | d0²+d1², and the latter is at most 8. Thus A forces both c0,c1 even. Mod 7 the weights alternate (1,−1,1,−1), and B forces c0−c1=2 because the difference is between −4 and 4. Thus B forces (c0,c1)=(3,1). These are incompatible.

The full exact count on the 70 words is:
- A only: 18 (sum of the squared binomial weights of the matching opposite column counts: 1+16+1).
- B only: 16 (choose three of four even positions and one of four odd positions).
- Both: 0; neither: 36.

There are genuine twin-prime witnesses on **both** marginal sides with the **same** fixed histogram and suffix. With U=00111100 in base 6, n=435033419 and n+2 are prime and A holds, but B does not. With U=01011001 in base 6, n=2247385739 and n+2 are prime and B holds, but A does not. In each case the marked prime divisor occurs to the first power. Trial division through the square roots verifies all four primality statements. The formulas exclude a joint hit even without the prime indicators.

## Unbounded prime radices in one fixed base, with sparse named positions

For each sufficiently large odd prime L choose p≠37 dividing 6^(2L)+1 and q≠7 dividing 6^L+1. The excluded small primes have valuation exactly 1 for L≠37,7: expand (−1+37)^L+1 or (−1+7)^L+1 modulo the corresponding square. Thus each new divisor exists. Its multiplicative order is exactly 4L for p and 2L for q (orders 4 and 2 respectively would force the excluded prime; the odd power is −1). Hence p,q are distinct, grow at least linearly with L, and 6^L is a square root of −1 mod p and equals −1 mod q.

Repeat the eight-position construction at exponents 0,L,…,7L, fixing every intervening position to zero, and use a carry-confined suffix by CRT to realize the same targets 0 and 2. The norm bound is still 8, and q>6 makes the second test the same exact count. Therefore the 18/16/0 pattern persists on unbounded pairs of **prime** radices. This extension uses a sparse named-position fiber. It is not a power-range counterexample on unrestricted typical histograms in base 6, and no twin realization is claimed for the infinite family.

## Three independent archive parallels

- [March Zeckendorf independence polynomial](https://github.com/eliottcassidy2000/math/blob/5466c209e2ae298bd31deab02b4abd5325ca26dc/05-knowledge/results/zeckendorf_tournament.out): constraints on which positions coexist can change counts before any weights are read. Here the two marks constrain parity of the same folded blocks, not merely their total; the polynomial comparison is to retain each unit position before specializing the four-ones coefficient.
- [June Dedekind reciprocity for a lonely-runner construction](https://github.com/eliottcassidy2000/math/blob/dba7414451e33fb77a9aa922bd63b4148b547964/07-reflections/the-LRC-margin-is-a-finite-reciprocity-computation-O-log-Dedekind-descent-at-infeasible-large-lcm-bases-opus-20260630.md): the exact reduction applies on one special congruence chart only. The comparison is to ask whether the folded parity proof survives other targets; it does not follow just from the order of the modulus.
- [November Catalan rank comparison](https://github.com/eliottcassidy2000/math/blob/c48b6d59e191f5738d745af3539575cadf030854/05-knowledge/results/catalan_torus_knot_fixed_field_20261129/RANK-AND-PLANE-KNOTS.md): equal finite readouts leave arithmetic rank undetermined. Here positive marginal counts likewise fail to determine the joint readout even after imposing primality in a checked finite example; this is not a deduction about the curves.

Next proof question: can such reinforced joint holes survive on positive-area radix sectors or on typical unrestricted histograms? The current [no-curve-mass upper bound](https://github.com/eliottcassidy2000/math/blob/e891419b6d9e40b94059adb513ef1565d14fd6b5/research/hardy-littlewood-folded-radix-rectangle-and-no-curve-mass.md) and the ability to delete sparse resonances argue against extrapolating these examples to a main-term obstruction.
