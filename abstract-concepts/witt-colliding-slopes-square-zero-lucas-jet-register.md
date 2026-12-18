# Independent square-zero slope shifts give a Lucas register

This refines [Shannon's first-order collision test](https://github.com/eliottcassidy2000/abstract-structures/blob/97dda723054e0bc6a9d8a2d95e930812b2aced25/abstract-concepts/witt-symmetric-reads-labelled-base-cover-and-collision.md) in one explicit model. Work over a coefficient field K of characteristic p. For a cluster of s coincident named slopes beta, use independent infinitesimals eps_i with eps_i²=0, retaining cross-products of different eps_i. This is *not* the ordinary first-order truncation, which kills every product of two epsilons, nor the whole Witt overlap when its coordinates have higher nilpotence.

The unordered local polynomial is product_i (Y-eps_i), Y=X-beta; write E_j=e_j(eps_1,...,eps_s). Then

    E_i E_j = binom(i+j,i) E_(i+j)   (and E_t=0 for t>s).

Indeed two overlapping subsets have zero product, and each union of size i+j has exactly that many decompositions. The E_j are nonzero in their distinct degrees j<=s, since squarefree monomials are a basis. They span the entire permutation-invariant algebra: each homogeneous degree has one orbit on its squarefree monomial basis, even in modular characteristic.

The exact minimal number of polynomial generators for the unordered local read algebra is **1+floor(log_p s)** for s>0. A named generating bank is E_1,E_p,E_(p²),..., stopping at s. In fact for j=Σ j_a p^a,

    E_j = product_a E_(p^a)^(j_a) / product_a (j_a!).

This follows by the digit-by-digit no-carry multiplication law; cross-digit coefficients are 1, and repeated same-digit coefficients give j_a!. Conversely the class of each E_(p^a) survives in the maximal ideal modulo its square: every product of two positive-degree reads of that total degree has binomial coefficient zero mod p. No other E_j survives, by the displayed expression. This proves minimality even for nonlinear, inhomogeneous choices of algebra generators. Any pth power of a positive-degree generator vanishes, and mixed monomials with weighted degree above s vanish. Thus the read algebra is a truncated p-digit box with a degree boundary.

For multiple distinct residue slopes, coprime lifting of the residue factors recovers the separate cluster polynomials from their product. One can see that recursively: at each nilpotent order the corrections to the factors are uniquely determined by the invertible CRT linear map for the coprime reductions. In the model with independent variables assigned to different clusters, the recovered invariant algebras tensor, so the minimal generator count adds across clusters. This extends the first-order rule 'one class sum per distinct slope': an s=7 binary cluster has three indecomposable reads, at orders 1,2,4, and those determine all seven coefficient shifts in this model.

The exact bridge to the Pascal / Rule 90 archive is the no-carry binomial coefficient, not equality of the dynamical systems. The exact bridge to tournament labels is the orbit-sum definition on squarefree subsets; identifying labels forces a symmetric read algebra but does not delete the higher indecomposable reads.
