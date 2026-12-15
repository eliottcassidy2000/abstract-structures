# Pooled Lucas reads may retain a higher powered-head degree

[Rank test, source consumer, and example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/246733c8ed35cc3f41246355a3e35450de819102/sources/project11-pooled-lucas-head-lift-exact-rank-test.md).

**Carrier:** a homogeneous head polynomial split into named low residues and powered-head coefficient blocks. A single read must be Lucas-maximal. For an equal-cost pool, keep two matrices: A for all nonbase residue coefficients, B for the base coefficients. A useful pool is precisely a vector in ker A not in ker B. If the occupied powered blocks are linearly independent then pooling supplies no advantage.

**Exact witness:** for q=p^m, m≥2, the two-head input x^(q+1)+(x−y)x^p y^(q−p) has cheapest pure single read of cost 1+1/q and degree zero. The common first head increment costs 1/q and returns x^q. This is a local model, not a polynomial known to arise in the released elimination.

**Consumer boundary:** the literal source predicate names one derivative. Its unbounded elimination consumer only needs membership in a final derivative ideal, where termwise composition and addition allow the pool with maximum cost, not sum cost. The uniform worst-case bound remains sharp on a single monomial; a saving in the source requires rank information about its actual extracted polynomial.
