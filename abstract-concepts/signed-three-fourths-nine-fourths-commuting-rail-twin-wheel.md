# The 3/4 and 9/4 rails commute only after matching their marked centers

This extends the [central signed table](https://github.com/eliottcassidy2000/math/blob/460f9edf3b5f6bc28a510af68401b680c936e510/05-knowledge/results/chanpak_collatz_norm_clock_20261115/TABLES.md), the [quarter-trace 9/4 arithmetic matrix comparison](https://github.com/eliottcassidy2000/math/blob/3fe2d99b5eacf64aae9cfa7ba5832e7bdce1a3a6/05-knowledge/results/quarter_traces_matrix_tiling_transport_20261209/README.md), the [2,4,8 sandwich and live vertex 6](https://github.com/eliottcassidy2000/math/blob/3fe2d99b5eacf64aae9cfa7ba5832e7bdce1a3a6/05-knowledge/results/twin_sandwich_2468_tetrahedral_gate_20261209.md), and the [full signed-rail square sieve](https://github.com/eliottcassidy2000/math/blob/e46b9c504c0809194e13119ce4ceee0eec2267d7/research/fermat-offset-fixed-collatz-word-power-sieve.md). The 9/4 below is an exact matrix slope on a guarded signed arithmetic word, **not** a matrix multiplication complexity bound.

## Two physically different blocks, one exact center

Fix ε in {+1,−1}. Use the one-halving odd map O_ε(x)=(3x+ε)/2 and the even halving E(x)=x/2. The two blocks are

    A = O_ε ∘ O_ε : x ↦ (9x+5ε)/4,
    B = E ∘ O_(−ε) : x ↦ (3x−ε)/4.

They are legal as written whenever x=−ε+8d with positive integer d: in A the intermediate vertex is −ε+12d (odd); in B it is −2ε+12d (even). The endpoints are −ε+18d and −ε+6d, respectively. Thus the two blocks preserve the same affine center −ε and in displacement u=x+ε are exactly the scalars 9/4 and 3/4. They commute as affine maps, and they commute **on the common integer cylinder**. Using the same sign in both odd maps of B instead would center B at +ε. The two raw affine matrices would then differ under interchange by the translation 5ε/8, and their first-input parity guards would not coincide.

For the marked chart variable d, staying on x=−ε+8d at **all** boundaries of j forward blocks and k backward blocks is possible exactly when

    4^j 3^(k+a_back) divides d,

where a_back is the count of backward A blocks. Each forward block spends two binary digits and adds one or two ternary valuations. Each inverse spends one or two ternary valuations and adds two binary digits. This is a genuine bidirectional integer guard, not a claim that the ordinary unsigned Collatz trajectory can choose both signs.

The displacements 2,4,8 mark the local guard: at 2 the second odd shortcut is unavailable; at 4 the two-odd product exists but lands even, and the opposite-sign branch has more than two halvings; at 8 both blocks are legal and land odd. To continue inside the marked table at the next boundary requires more binary depth. The old sandwich's live ternary choice at 6 is different: it introduces a factor three rather than reaching the next dyadic guard. We do not identify these local marks with primality of the flanking integers.

## What a matrix endpoint forgets

At forward length l with a uses of A, the matrix endpoint on the centered displacement is multiplication by 3^(l+a)/4^l. Thus for any nonzero d satisfying the full forward guard, the binom(l,a) distinct signed histories with that count have *exactly the same* endpoint, legality cylinder for the marked chart, and odd-modulus matrix endpoint. The intermediate parity distinguishes A and B, as above. Across all prefixes of length at most L there are exactly (L+1)(L+2)/2 distinct centered state maps, not 2^(L+1)−1. Distinct l are separated by v₂ and at any fixed l the A count determines the scale.

If the full conic is read across several branches, the duplicate endpoint should likewise be counted only once. For any fixed Fermat rung F=M²+1 and fixed bank of scales s≠0, substituting an entry h=ε₀+6sd into the offset conic gives roots d=(M−ε₀±sqrt(F))/(6s). Distinct scales have disjoint root pairs over Q: equality on the same sign forces equal scales, while crossing signs would require the ratio (M−ε₀+sqrt(F))/(M−ε₀−sqrt(F)) to be rational. It is not, since M−ε₀≠0 and F is not a square. Thus the **distinct** tests are independent squareclasses outside the finitely many bad primes of this fixed bank and rung. This does not provide a rung-uniform estimate for the new branching bank.

## A sharp little twin-sandwich wheel: both 5 and 7 are forced

At each retained boundary d_t, ask that neither flank 6d_t±1 be divisible by an odd prime p (this is a wheel condition; a prime equal to p is a named exception). For p≥5, write the scale d_t/d=3^(t+a_t)/4^t, and take its image modulo p up to sign. Each distinct such class bans exactly one opposite pair of initial d residues. Hence the exact number banned is twice the number of distinct classes, before any other wheel is applied.

At p=5 the A scalar is 1 and the B scalar is 2; modulo sign, the latter swaps the two nonzero classes. As soon as any B step is present and both sides are retained, the full fence forces 5|d.

At p=7 the B scalar is −1 and the A scalar is 4, an order-three element modulo sign. Thus a pure B rail never adds more forbidden pairs at 7. But as soon as at least two A steps are present and all boundaries are retained, A counts 0,1,2 occur and **7|d**. A word containing two A's and one B therefore forces 35|d, rather than the same single repeated forbid-set as the pure 3/4 rail. This is the signed 9/4 multiplication test at actual odd table coordinates.

For example the A,A,B word has forward marked guard 4³|d, so the minimal parameter after the 5 and 7 wheel is d=2240. The four center functions, as multiples of an integer k≥1, are 13440k,30240k,68040k,51030k. The eight linear flank functions are locally admissible at every prime: 2,3,5,7 are cleared by those centers, and any prime ≥11 rules out at most eight residues. Admissibility is not an infinitude statement or a Fermat square witness.

Finally, the factorization arithmetic here retains ordered guards and physical source labels. A matrix-multiplication tensor contraction retains shared indices in a different model; equal endpoint scalar and equal local odds are not license to replace those indices or to infer an exponent.
