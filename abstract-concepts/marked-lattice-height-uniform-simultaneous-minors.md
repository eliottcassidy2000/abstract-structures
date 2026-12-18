# Uniform marked height for simultaneous full-rank column subsets

Fix k≤m≤n with m≥k+1. Call a k×n integer matrix good if for every m-subset J of columns, its restriction to J has full row rank modulo every prime. Equivalently, every such J generates the full integral row-coordinate lattice. Suppose a fixed chart A₀ mod M is good at each prime dividing M, and for each other prime a good k×n matrix over that prime field exists. (The latter condition is just unrestricted finite-field feasibility.) Then there is a good lift of A₀ of height

    O_(k,m,n) [ M (log M / log log M)^(1/(m−k)) ]            (M≥16).

This works for any modulus, in the original marked integer frame. It extends the [uniform pair-height estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f7e2568a596e8fde9a60ca651893af1f1f84dc2/sources/marked-primitive-pair-uniform-upper-height.md) to simultaneous maximal-minor conditions. It complements but does not match the [CRT lower obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/821ca953c034dee8a0b6bd3c0024d87444476d4f/sources/marked-dyadic-lifts-unavoidable-height-overhead.md), whose logarithmic exponent is 1/m.

## One common CRT setup

Choose a large constant z depending only on k,m,n. For each p≤z not dividing M, fix a good full k×n residue matrix. By CRT combine those prescriptions with the whole given chart into a matrix mod Q, with M≤Q≤C_z M. Every good full k-row matrix at the protected primes has each initial row prefix good on every J. Choose a canonical residue in [0,Q) for each entry. Each row will use offsets in {1,…,R} independently in its n coordinates, giving entry heights at most Q(R+1).

## Inductive count

Suppose the first j−1 rows are already good on every J at every prime. Work on a fixed J, omitting the n−m outside choices (they multiply all counts by R^(n−m)). Write d=m−j+1≥2. At primes dividing Q the new prefix is good by construction. For z<p≤R, p not dividing Q, choose pivot columns for the first j−1 rows modulo p. Conditional on the new row's offsets at those columns, membership in their span forces one residue on each of the d remaining offset coordinates. Thus the bad proportion for these primes is at most

    Σ_(z<p≤R) (1/p+1/R)^d ≤ Σ_(r>z) 1/r^d + O_m(log(2R)/R).

To see the error bound expand the powers and sum over integers up to R. Choose z so that the sum of the tail bounds over all J is below 1/4 for d≥2.

For large primes, fix j−1 pivot columns I having a nonzero *integer* determinant D in the old rows; at j=1 let D=1. It exists as those old rows have full rank modulo every prime. The number of prime divisors of D above R is O_j(log(MR)/log R), since its entries have height at most Q(R+1). For one such prime, use possibly different pivot columns (the induction ensures the old rows have full rank there). Each nonpivot offset has at most one eligible value since p>R, so this branch vetoes at most O_j(R^(j−1) log(MR)/log R) offsets.

For p>R, p∤QD, fix one column l outside I. For each assignment of the j offsets at I∪{l}, let E be the determinant of that j×j augmented minor. As a function of the offset at l this determinant is affine with nonzero leading coefficient ±QD. Hence the E=0 assignments number at most R^(j−1); even discarding every completion of these assignments costs at most R^(m−1). In each E≠0 assignment the only relevant primes divide E, and at most O_j(log(MR)/log R) of those exceed R. For each such prime, the span condition permits at most one completion in the remaining m−j offset coordinates. This branch vetoes at most O_j(R^j log(MR)/log R) completions. Dividing by the box size R^m, the full large-prime contribution for this J is

    O_j(1/R + log(MR)/(R^(m−j) log R)).

This is an all-prime bound; it does not presume a chosen lattice vector has small prime factors.

Union-bound over J and choose R=ceil(C (log M/log log M)^(1/(m−k))) with a sufficiently large fixed C. The bad fraction is strictly less than one at every j≤k, using the weakest exponent m−k, so the induction chooses one row at a time. It never changes the initial chart or preceding rows. Enlarging the constant handles the bounded range of M. Neither this estimate nor the lower construction gives a global absolute shtuka, a comparison of genuine auxiliary sections, or a sharp worst-chart exponent.

## Three structural links

- [March ternary Pascal](https://github.com/eliottcassidy2000/math/blob/213abb58b3d710bbc6766e0fc6f3518c33cc74aa/05-knowledge/results/category_trinomial_baer.out): its exact three-way weight separates the size of the state space from the number of independent addresses. Here the address count after elimination is d=m−j+1, not the length m of a row restriction.
- [June Goldbach–Zeckendorf representational hypergraphs](https://github.com/eliottcassidy2000/math/blob/fb7b1886d04a683b5015ecc77a1ba45655cc3a4e/07-reflections/goldbach-polygonal-zeckendorf-s501.md): existence can come from a thick family of candidates without a canonical representation. The offset box here is thick enough to leave a witness by explicit counting; this is not a transferable prime-pair estimate.
- [October signed Golay bridge](https://github.com/eliottcassidy2000/math/blob/bc5e61e3a88cd74dc31bbd0a6bbf906ac12b666e/05-knowledge/results/golden_signed_relation_geometry_20261019.md): retaining the missing coordinate distinguishes equal-looking quotient carriers. Here the integer minor E is exactly what the finite-field span count drops, and its prime divisors control the otherwise unbounded veto budget.
