# A prime subsequence can program the exact anchored height-five residue signature

**Result.** Preserve any prescribed finite initial string of consecutive odd primes beginning at 3. By continuing with selected actual primes, one can realize any sufficiently late prescribed last black depth s, at any endpoint depth N with room for s+2 new gaps. At that endpoint the terminal run of first-difference heights congruent to 1 modulo 3 has **exactly** length s, including a preceding mismatch. Thus the dyadic blackout and terminal residue signature, even tested jointly with an exact finite anchor and genuine primality, do not by themselves exclude the candidate. This does not realize a height-five route, the marked birth condition, a fixed endpoint span, or a counterexample to Gilbreath. The chosen continuation is deliberately **not** consecutive.

## Construction

Let the fixed primes be p_0=3,...,p_m with m≥1. Number half-gaps g_i=(p_(i+1)−p_i)/2 for 0≤i≤N. Let the requested integers satisfy s≥m and N−s−1>m; this permits arbitrary ratios N/s and arbitrary large s. Take the actual Pascal transform of the first m half-gap parity bits. Extend its coefficients a_j by setting a_s=1 and every other new coefficient to zero, up to index N. The required full half-gap parity word is
```
b_i = Σ_(j≤i) C(i,j) a_j mod 2.
```
The transform is triangular and self-inverse over F2; it preserves the fixed prefix and makes s the exact last black depth. The least dyadic period is the smallest power of two at least s+1 by [the exact period criterion](https://github.com/eliottcassidy2000/math/blob/f9803caa0b33174758b811bdc9ae6d32e4c05428/research/gilbreath_height_five_exact_dyadic_period_and_prefix_witnesses_20261214.md). The labels p_i mod 4 are now determined recursively by p_(i+1)=p_i+2b_i mod 4.

For the second observation, set u=N−s. Prescribe g_(u−1)≡0 mod 3 and let g_u,...,g_N have residues 0,1,2,0,1,2,... . These are compatible with unit prime labels: take p_(u−1),p_u,p_(u+1) all ≡2 mod 3, then the nonzero half-gap residues 1 and 2 take successive prime labels 2→1→2. Earlier new primes can use either unit class. Select primes sequentially in their specified CRT classes mod 12, always sufficiently far to make each new half-gap strictly greater than the preceding half-gap. This is possible unconditionally by [Dirichlet's theorem](https://math.mit.edu/classes/18.785/2021fa/LectureNotes18.pdf#page=1), because every specified class is a unit. The required suffix differences are now signed *increases*, so g_(i+1)−g_i≡1 mod 3 for i=u,...,N−1, and g_u−g_(u−1)≡0. This gives exact terminal run length s. One can also prescribe arbitrary reduced classes of each newly selected prime at any fixed auxiliary moduli coprime to 12 (pairwise coprime if more than one), by the same CRT selection.

This uses the [right-edge alignment](gilbreath-first-failure-terminal-mod-three-run.md) and the [left-endpoint veto](https://github.com/eliottcassidy2000/math/blob/b8f0e94662422db52fbdcbabd6841bf31f95bb7d/research/hardy_gilbreath_height_five_white_run_endpoint_20261214.md) as a joint test, not two examples with different tapes. The strict increases can be made arbitrarily large and omit primes; the construction does not touch the density or short-interval behavior of the consecutive sequence. In particular proofs using the actual metric span, the marked birth, or quantitative regularity of adjacent primes are not contradicted.

## Replay witness

Keep the consecutive primes through 19, take N=64, s=8, and always select the least prime in the required class making the next gap strictly larger. The resulting primes, checked by trial division, are:
```
3, 5, 7, 11, 13, 17, 19, 29, 47, 71, 107, 149, 197, 251, 311, 383, 467, 557, 659, 827, 1013, 1217, 1427, 1697, 1979, 2267, 2579, 2897, 3221, 3623, 4079, 4547, 5039, 5573, 6131, 6719, 7349, 8009, 8699, 9413, 10139, 10883, 11699, 12569, 13457, 14387, 15359, 16427, 17519, 18617, 19727, 20879, 22037, 23201, 24371, 25577, 26879, 28211, 29587, 30977, 32369, 33811, 35267, 36767, 38287, 39821
```
Last black is 8; the final ten row-one heights are 48,15,22,7,1,25,7,22,10,7. Exactly the last eight are 1 mod 3.

## Three archival inputs

- [Tournament enumeration challenge](https://github.com/eliottcassidy2000/math/blob/e9190febcc1b36ac4eeb991e6f821a4f6959835c/03-artifacts/tournament-enumeration-challenge.tex): labeled data and an orbit summary are different outputs. Here a recorded list of selected prime labels forgets the condition that all intervening primes are present.
- [Half-and-plus-one affine monoid](https://github.com/eliottcassidy2000/math/blob/810ac190d192d9a73245deb4451d285e5005bee9/01-canon/theorems/THM-1885-the-half-and-plus-one-monoid-is-baumslag-solitar.md): compare the relation between translation and dyadic dilation with Pascal's `(1+S)^(2^k)=1+S^(2^k)`. These are distinct actions; each makes an exact phase observable under scale change.
- [Guarded tournament apex switch](https://github.com/eliottcassidy2000/math/blob/4f82dd7a0bb32703e96e6281a858c41639427f43/05-knowledge/results/chanpak_guarded_ternary_packing_20261123/UNIT-SWITCH.md): a switch can preserve the continuation register while changing the integer count. Our two residue controls likewise coexist without determining the missing consecutive-prime information. Neither model supplies absolute descent.
