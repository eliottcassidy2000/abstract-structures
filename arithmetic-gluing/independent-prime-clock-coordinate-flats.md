# Exact return sets for independent prime clocks are coordinate flats

This extends the archive's [two-clock bounded-step obstruction](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/chanpak_two_three_archive_20261115/INDEPENDENT_CLOCKS.md) to arbitrary Laurent-polynomial interactions. It is an exact equation theorem, not an approximation or a claim about the heights of the finite exceptional solutions.

Let p₁,…,p_r be distinct primes and let P∈Q[X₁^±1,…,X_r^±1]. For any c∈Q, the address set

    { n∈Z^r : P(p₁^n₁,…,p_r^n_r)=c }

is a finite union of coordinate flats: on each flat some coordinates are fixed integers and all remaining coordinates are unrestricted. Its intersection with the nonnegative orthant is consequently a finite union of coordinate cylinders there. This allows cross terms such as X₁X₂, not just separate clocks.

Write P−c as a sum over distinct monomials with nonzero coefficients (handle the zero polynomial separately). At any solution partition the terms into minimal vanishing subsums; there are finitely many possible partitions. For each block choose one reference term. Dividing the block by its reference reduces it to an equation in ratios from a fixed finite-rank multiplicative group, with no vanishing proper subsum. By [Evertse–Schlickewei–Schmidt](https://annals.math.princeton.edu/2002/155-3/p04), there are only finitely many tuples of ratios. Singleton blocks cannot occur. A fixed tuple, after removing the constant coefficient ratios, imposes for each block equations

    ∏_i p_i^((α_i−β_i)n_i)=u_(α,β).

Taking the valuation at each named prime supplies independent equations (α_i−β_i)n_i=v_{p_i}(u). Thus each nonempty fiber fixes some individual coordinates and leaves the others entirely free. Every address satisfying this ratio tuple makes that block vanish, so the argument gives equality, not a finite outer cover of the return set.

The prime separation also pinpoints how to change the geometry. For clocks X_i=∏_j q_j^(A_{ji} n_i) with reused primes, the same proof gives integer affine lattices defined by linear valuation equations, no longer necessarily coordinate flats. For example P=X₁−X₂ with both clocks powers of 2 admits the diagonal n₁=n₂, which never appears as a finite union of coordinate flats. In the independent case even adding polynomial cross terms does not create a genuinely sloped family of exact bounded returns. For P−c nonzero, every flat fixes at least one coordinate because some block has two distinct monomials.

## Reusable marked-return criterion

A finite repertoire of word types whose *net change on a return to the same marked state* is a nonconstant Laurent polynomial in mutually independent prime clocks cannot give bounded-step returns arbitrarily deep in every clock. For each permitted change its exact solution set lies in finitely many fixed-coordinate walls, unless the change is an identity of the formal Laurent polynomial. Thus a new Chan–Pak construction in this class must obtain its reusable move from a formal contact identity, a reused-prime address relation, or a boundary clock rather than independent interior tuning. This only applies when the return formulas and their finite repertoire have actually been established; it neither excludes more flexible tournament constructions nor asserts Chan–Pak. The same valuation equations are a finite rational-torus toy model of what named integral comparisons preserve; they do not construct a shtuka or prove a global height inequality.
