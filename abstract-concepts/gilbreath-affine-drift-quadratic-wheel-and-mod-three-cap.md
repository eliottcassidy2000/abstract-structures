# Affine drift in a Gilbreath phase gives a quadratic prime wheel

In the [local-overlap model](https://github.com/eliottcassidy2000/abstract-structures/blob/de96a0764c19374f1cff452c270c0d64cb9e1691/abstract-concepts/gilbreath-overlap-interior-pascal-relay-threshold.md), symbolic colors need not be constant gap sizes. The first tractable nonconstant case has full gaps
    g_(jT+r) = b_r + aj,   0≤r<T,
with named phase r and common drift a. Let S_r=Σ_(s<r)b_s and B=S_T, and write x for the first proposed prime. The proposed prime at phase r of block j is
    x + S_r + (B+ra)j + Ta binom(j,2).
In particular one arithmetic progression per phase (which suffices in the constant-height model) becomes one quadratic per phase.

At odd p, if Ta is nonzero, put A=Ta/2, L_r=B+ra−A and D_r=S_r−L_r²/(4A), in F_p. Over a full p blocks the exact forbidden initial residues are
    union over r of [−D_r−A·{u²:u∈F_p}].
If Ta=0 mod p, any nonzero B+ra forbids every start; otherwise just forbid the distinct −S_r. For smaller prefixes evaluate the displayed quadratic on the actually present j, not a complete quadratic image. These are exact counts of starts locally avoiding p, not prime counts. At p=2 evaluating four block indices suffices for a complete period. Compare [constant saturation and its wheel](https://github.com/eliottcassidy2000/math/blob/42e8c6f1597a2528898eb792d2fdfddb0704e773/research/littlewood-gilbreath-depth-six-wheel-profile-below-210.md) and [zero-drift pulse transitions](https://github.com/eliottcassidy2000/abstract-structures/blob/c389e17ae6d61e2abe2e84ad27a902371f569a9b/abstract-concepts/gilbreath-full-range-pulse-residue-cayley-graph.md).

## A shorter exact obstruction at p=3

Assume a is nonzero mod 3 and the template b has at most two values modulo 3. Then a proposed run starting above 3 has at most **T+3 gaps**, without requiring enough blocks for a complete quadratic wheel. Normalize a=1 by rescaling all residues. A path avoiding zero on F_3 has nonzero steps alternating between 1 and 2; zero steps do nothing. Enlarge the base residue alphabet to a two-element set if needed.

- For base {1,2}, the first block must alternate to survive. The next block alternates 2 and 0; no length-four prefix can survive since it contains two 2 steps without an intervening 1.
- For base {0,1}, the first block contains at most one 1. The second block belongs to {1,2} and contains at most one 2, so the longest surviving prefix is three.
- For base {0,2}, the first block contains at most one 2. The second block contains at most one 0, and at most one 1 may occur in any surviving prefix, so its length is at most two.

For T≥4 this rules out the first prefix of length T+4 within the first two blocks. It is sharp for every T≥4 at the residue level: choose b_1=1, every other phase b_r=0, and start at residue 2. After the first block the state is 1. The next three steps 1,2,1 survive and the fourth step 1 hits zero.

**Add a periodic Pascal mask.** If the binary label word of period T has d-th XOR difference identically 1, take T to be a power of two and suppose d≥2. This forces d<T since the T-th difference of a T-periodic binary word is zero. If a nonzero drift mod 3 allows a full T-gap block, then necessarily d=T−1. To see this, distinct template residues {1,2} would require an alternating binary word, whose second difference vanishes. A single residue would permit a constant block modulo 3, but in the remaining cases regard the binary labels as distinct template heights, and require the following statement only when their residues mod 3 are distinct. Then {0,1} or {0,2} forces at most one minority label. A constant binary word is impossible; with exactly one minority, the cyclic d-th difference is the cyclic support of row d of Pascal mod 2, of length at most d+1. It is all ones exactly when d=T−1 (all coefficients of that row are odd). Thus the sharp T+3 example fits the Pascal clock at d=T−1, and for other depths with distinct residues not even one complete block fits. If the two heights are congruent mod 3, the T+3 universal bound still holds, but the stronger Pascal conclusion need not. These are exclusions for prescribed affine drift, not for arbitrary near-range offsets or the leading wall.

## Three archive bridges

- [Quaternion attention](https://github.com/eliottcassidy2000/math/blob/8fa31f36a6e3778842fab92452cccb1984853835/04-computation/tournament_toolkit/tournament_toolkit/quaternion.py): the four output ports share four learned blocks, but signs and port positions are retained in the Hamilton coupling. Here the phases share a quadratic coefficient but not their linear or constant terms.
- [Cyclotomic runner witnesses](https://github.com/eliottcassidy2000/math/blob/25d85976aeb0c97c04b70ae3fadbc66585d5a1d0/01-canon/theorems/THM-439-the-witness-tower-is-the-cyclotomic-tower-depth-is-the-wall.md): for integer speeds a rational maximizing time already exists by the piecewise-linear breakpoints. What is lost by saying «roots of unity» is the denominator of the successful witness. Likewise our phase succession can hit a forbidden prime earlier than a complete p-step orbit would record.
- [Same pointed torsion, different generic fibers](https://github.com/eliottcassidy2000/math/blob/c53b407b72bcbd61c9a854fd9bf2056a3587780f/05-knowledge/results/continuing14_20260908_same_torsion_different_fibres.md): the unique high-degree moving puncture recovers its polynomial up to affine coordinate change over C(T), unlike the pointed torsion. The parallel is operational: retain the moving parameter before comparing quotients. Neither invariant implies the other.
