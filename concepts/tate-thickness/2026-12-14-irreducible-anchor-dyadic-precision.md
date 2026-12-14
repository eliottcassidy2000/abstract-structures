# The irreducible anchor's finite dyadic error is one commutator

This refines the [three linked charts on full rails](https://github.com/eliottcassidy2000/math/commit/018124c1b63fc587e0b6e89917a6681a9ba56a38). Work in the linked matrix comparison after retaining the cyclotomic plane, at level ell^n. Put R=Z/ell^n and let D be symmetric with irreducible characteristic polynomial mod ell. The identity and D increments force a common comparison A to satisfy A A^T=I and AD=DA. Here the increments are literal marked uniformizer Kummer coordinates, not scalar counts. Consider a symmetric period coordinate matrix Q with entries in R (the calculation applies simultaneously to each free coordinate).

The commutant over R is exactly R[D]: lift any cyclic vector mod ell to obtain a cyclic basis over R; a matrix commuting with D is determined by the image of that vector. This ring is the depth-n reduction of the ring of integers of the unramified extension of Q_ell defined by the characteristic polynomial of D. Every element is symmetric. Therefore the remaining condition is A²=1.

For odd ell, A=±I, since the reduction is a field and of A+1 and A−1 one is a unit. Thus there is no finite precision loss. For ell=2 and n≥2 the exact list is
```
A = ±I + 2^(n−1) B,     B ∈ the algebra F_2[D] of size 2^g.
```
Indeed A reduces to 1 in the residue field. Lift to the unramified valuation ring; if n≥3 at least one of v(A−1),v(A+1) is exactly 1, as their difference is 2, and their product is divisible by 2^n. Hence one factor is divisible by 2^(n−1). For n=2 the result follows from reduction alone. Conversely all listed A square to one. At n=1 only the identity occurs.

Thus the exact ambiguity at n≥2 is
```
Q' = Q + 2^(n−1)(B Qbar + Qbar B),  B ∈ F_2[D],
```
with the same B for all period coordinates and Qbar denoting reduction mod 2. This follows by multiplying A Q A^T; the quadratic correction vanishes. The ambiguity is a binary commutator space (plus and minus coincide), invisible below the top digit. It vanishes precisely when all coordinate reductions commute with D. It is sharp already in rank 2: take D mod 2 = [[0,1],[1,1]], Qbar=diag(0,1), and B=D. The off-diagonal top digit changes. A positive-definite integral valuation matrix can be obtained by adding sufficiently large even diagonal entries to both representatives. This is a calculation at finite linked precision, not a constraint on the size of integral periods or a global height bound.
