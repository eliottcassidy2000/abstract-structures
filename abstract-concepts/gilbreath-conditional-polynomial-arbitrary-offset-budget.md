# Arbitrary polynomial block edits: a conditional bound through the prime supply limit

Combine the [fixed-degree splitting argument](gilbreath-conditional-polynomial-block-edit-budget.md) with the [arbitrary-offset quadratic method](https://github.com/eliottcassidy2000/math/blob/6c7ef51f8f439ff6ee09024818e70162c77c900c/research/gilbreath-sparse-edits-shared-curvature-prime-block-bound.md). For higher degrees one does not need either a finite alphabet of cumulative errors or a common splitting prime when only the total number of edits matters.

Fix d, let the block width b be fixed or at most a fixed power of log A, and start at prime A. Suppose all but s of K block sums agree with one integer-valued polynomial of degree <=d−1 in the block index. The altered sums can have arbitrary magnitudes. Under Dedekind GRH, there are constants c,C>0 depending only on the degree such that
```
min(K,floor(c A/(b log A))) <= C(s+1)(log A)^2
```
for all sufficiently large A. In particular if s+1 <= c' A/(b (log A)^3) for a sufficiently small constant c', then K=O_d((s+1)log² A). For fixed b this allows any fixed s=O(A^σ) with σ<1.

## Localize the entire prefix, interpolate separately on each clean piece

The ordinary prime number theorem gives at least c A/log A primes in (A,2A]. Hence the first L=min(K,floor(c A/(b log A))) actual consecutive-prime blocks fit into that interval. Remove the edited block sums in this one prefix. There are no more than s+1 clean pieces.

Reindex each clean piece independently to begin at zero. Its endpoint polynomial Q(z), obtained by summing the clean block sums starting at its actual initial prime, has degree at most d and is integer-valued. If the piece has fewer than d blocks it already has bounded length. Otherwise Q(0),...,Q(d) are all in [A,2A], so its binomial-basis coefficients and the coefficients of d!Q have magnitude O_d(A). This bound does not involve the original offset or the index of the piece. Also Q is nonconstant on any nonempty clean piece. The splitting-field argument from the fixed-degree theorem applied to this single polynomial gives a root modulo some prime p=O_d(log² A), after excluding the leading coefficient primes and primes <=d. The constant is uniform over all pieces. Because p<A, the piece cannot have p consecutive prime endpoint indices. Thus every clean piece has O_d(log² A) blocks; add the removed edits to obtain the stated minimum.

Choosing c' small makes it impossible for the prime-supply cutoff to be the minimum on the left for a long run. The proof uses only the PNT-scale localization, not a short-interval result. For quadratic endpoints the splitting fields are quadratic and the corresponding selection can use Dirichlet GRH, as in the earlier arguments.

This is a conditional obstruction for a sparse-polynomial prime tape. It does not force such a tape from a failure of Gilbreath's conjecture.
