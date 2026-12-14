# Gilbreath: nonzero colors in filtered rows, and the midpoint parity split

**Exact finite-word lemma; conditional logarithmic prime count; unconditional divergent count.** This concerns the parity of absolute-difference rows, not the integer heights or a proof of Gilbreath.

Let S denote forward shift, c_i the bit of the mod-four sign of the ith odd prime, and b=(1+S)c its half-gap parity word (arithmetic in F_2). The half-gap integer row at depth h reduces to (1+S)^h b. Compare its entries a distance P apart. Its disagreement word is
```
f = (1+S)^h (1+S^P)b = A(S)c,    A(z)=(1+z)^(h+1)(1+z^P).
```

## Exact period budget of a monochromatic zero run

Write P=2^a m with m odd. The least positive Q for which A divides 1+z^Q is
```
Q = m * 2^ceil(log2(2^a+h+1)).
```
Indeed z^m+1 is squarefree and includes z+1. Its other factors retain multiplicity 2^a in A; z+1 has multiplicity 2^a+h+1. A candidate Q must be a multiple of m (test an mth root of exact order m in the algebraic closure), and its 2-part must reach the latter multiplicity. These conditions suffice. In particular, at dyadic P the bound is the first power of two at least P+h+1, not a product of the two scales.

Suppose f vanishes from rank u through v, inclusive, and set d=degree(A). The original sign word is Q-periodic on [u,v+d] whenever that interval has more than Q sites: (1+S^Q)c=B(S)f with B of degree Q-d, so the comparison holds on [u,v+d-Q]. This is a local assertion with no anchored initial tile and no assumption that the compared gaps had the same sign phase. It does not lift the recurrence to integer absolute differences.

More generally the same argument works for A=(1+z)F(z) for a nonzero binary observer F with F(0)=1. The odd part of Q is the lcm of the multiplicative orders of its roots, and its dyadic part is the least power of two at least the highest root multiplicity in A.

## Prime-rank consequences

Use [Erdős's attained-edge fixed-ratio veto](https://github.com/eliottcassidy2000/math/blob/107536177798e07980a5313f349689808285cef7/research/gilbreath_off_anchor_logarithmic_mismatch_floor_attained_edge_20261214.md): conditional on the mod-four zero supremum being attained, every sufficiently late prime block in a physical interval of some fixed ratio C forbids exact sign periods Q up to a fixed multiple of its starting rank. For f, an all-zero index interval covering such a block implies exactly the forbidden sign period by the lemma. Pack disjoint physical blocks between ranks N^(1−δ/2) and N (end below N−d if retaining only complete stencils). For Q≤N^(1−δ), all blocks are long enough for the short-period veto, so each contributes a distinct one in f. Thus the count is uniformly ≫_δ log N, with no dependence on the internal factorization beyond Q. With P dyadic, f is exactly the parity row at depth h+P of the half-gap triangle. Equivalently **every** row through depth N^(1−δ), including row 0, has this count by using the filter A=(1+z)^(depth+1) directly (absorbing a factor of two in δ).

Unconditionally the [fixed-power-band veto](https://github.com/eliottcassidy2000/math/blob/04a6155d578700636ddfa31c9a8b3b4f024cadb7/research/gilbreath_mismatch_in_every_fixed_log_rank_band_20261214.md) gives arbitrarily many ones uniformly in the same regime. A short Q-periodic sign block is also a Q-periodic half-gap block after trimming the endpoint; choose any fixed number of separated power bands strictly above exponent 1−δ and below 1. Their number cannot be allowed to grow using that argument alone. Separately, [Littlewood's two-spectrum Gaussian filter](https://github.com/eliottcassidy2000/math/blob/7297b2e67499486061be2ee43dcd7818f23f76de/research/gilbreath_half_gap_phase_defects_many_mismatches_20261214.md) gives an unconditional ≫ log N/(log log N)^2 for the **raw** half-gap self-shift and edits to a periodic template; that argument's sparse changes to a live tile do not automatically apply to every filtered row here.

## Naturals, halves, evens and odds: a literal squared-norm split

At an arbitrary row h, make the binary comparison word into signs e_i=(-1)^(f_i). Its midpoint has index i+1/2 and holds two real readings
```
M_(i+1/2)=(e_i+e_(i+1))/2,     D_(i+1/2)=(e_(i+1)-e_i)/2.
M_(i+1/2)^2 + D_(i+1/2)^2 = (e_i^2+e_(i+1)^2)/2 = 1.
```
Here D squared is precisely the next-row mismatch bit and M squared its complement. Even starts and odd starts are the two disjoint adjacent-pair staggers. For each stagger, the scaled sum of squared mean and contrast is the original squared norm (the two-vector Haar identity); summing just the squared contrasts across the two staggers recovers the count of next-row mismatches. This is a genuine orthogonal/Pythagorean split on the half-lattice, not a claim that the three underlying sets are metrically Pythagorean. Nor does the split give each stagger a positive density separately. The discarded real sign of D remembers the direction of the switch, which XOR alone does not.

Three archive bridges:
- [Cayley reciprocal tournament chart](https://github.com/eliottcassidy2000/math/blob/b2c16df62a279ca88119fc5887fd01aede1dfa24/05-knowledge/results/eigenvalue_operations_s116n.out): exchanging complementary modes inverts the Cayley ratio; in the midpoint split exchanging the *pair order* instead negates the oriented contrast while preserving its square. Both specify the symmetry before squaring or taking a quotient.
- [Lonely-runner polyhedron proposal](https://github.com/eliottcassidy2000/math/blob/26552329ecdb65b83b9be948a3f7bdf26d4ac951/agents/broadcast/MSG-1371-from-kind-pasteur-2026-06-28-kps-s31ap-close-improved-proo.md): the proposed flatness route asks whether an empty region forces thinness. Here an empty strip of binary defects actually forces a specific periodic direction with an exact budget. No inference about the lonely-runner frontier.
- [Elliptic interpolation of a square-sum seed](https://github.com/eliottcassidy2000/math/blob/7b687157bfd4903587d89bb343f93f5c62c2af78/05-knowledge/results/square_sum_ppt_seed_elliptic_interpolation_20261019.md): the archive cancels a marked x-coordinate against a cubic coefficient so a chord slope supplies the square witness. Here the cross-terms cancel only after both midpoint channels are retained. Neither cancellation reconstructs the other model.

Exact finite checks: all 49 pairs 1≤P≤7 and 0≤h≤6 passed the least-period divisibility test; 31,748 short recurrence words verified the predicted period and all 4,096 length-12 sign words verified the staggered energy identity. The proofs are algebraic and independent of these checks.
