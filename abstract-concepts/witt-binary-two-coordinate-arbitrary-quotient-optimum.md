# Binary two-coordinate Witt storage: the monomial floor is unconditional for quotients

Extends [the first diagonal carry storage model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/57f56dcdf7a0073176e69a52ab78fdd02d9e6bee/sources/riemann-witt-simultaneous-frobenius-diagonal.md). Let K have characteristic two, N=2^(r+1)≥4, B=K[x,y]/(x^N,y^N), and W the span of first diagonal carries (even-exponent monomials with an exponent at least N/2). Among **all** algebra quotients of B retaining W injectively, the minimum dimension is (N−1)². This includes nonmonomial quotients. At 4→8 the minimum remains 49; by contrast a linear restriction alone only records 12 new values. This result is for the ambient ring, not a Lean certificate or absolute-shtuka construction.

## Proof

Write w=x^(N−2)y^(N−2). The subring K[x²,y²] is a truncated polynomial complete intersection with one-dimensional socle Kw. Any nonzero ideal of this subring contains w: multiply a nonzero element by elements of the maximal ideal until a nonzero socle element is reached. Consequently for an ideal I of B, injectivity on W is equivalent to w∉I. (W contains w, and I intersected with the subring is an ideal there.)

Choose a linear functional lambda on B/I nonzero on w and pull it back to B. The perfect top-coefficient pairing in B writes lambda(b)=[x^(N−1)y^(N−1)](ub) for a unique u. The coefficient of xy in u is nonzero. Since lambda kills I, so does lambda after multiplication by every b in B, and hence I⊆Ann(u). In particular dim B/I≥rank(mult_u).

There are only three possibilities for the lowest degree of u. Ranks may be checked over the algebraic closure, since base extension preserves matrix rank.

- Degree zero: u is a unit; rank N².
- Degree one: take formal coordinates with u as the first coordinate and a transverse linear form as the other. In these coordinates mult_u has rank N(N−1).
- Degree two: the homogeneous quadratic has distinct linear factors over the algebraic closure because its xy coefficient is nonzero in characteristic two. Change linearly so that it is XY. Any higher-degree terms can then be absorbed into formal changes X→X+a, Y→Y+b. In degree k≥3 write the error as Xa_{k−1}+Yb_{k−1} and adjust the other coordinate by each listed coefficient; none of the degrees below k change. Iterating gives a formal automorphism taking u to XY, so rank is (N−1)².

These formal coordinates descend to B: in characteristic two an Nth power of a series in the maximal ideal lies in (x^N,y^N), and the same applies to its inverse. Thus the argument really is an automorphism on the truncated chart, not just an initial-form inequality.

The quotient by (x^(N−1),y^(N−1)) attains the floor. At equality I=Ann(u) and u has order two, so over the algebraic closure every optimum is a coordinate change of that box. It need not be monomial in the original names; for example ((x+y)^(N−1),y^(N−1)) also works, since the image of w in the new coordinates is (x+y)^(N−2)y^(N−2). Every optimum still maps to the old chart: after extension and normal form the ideal has no terms below degree N−1, while all old monomials have degree at most N−2.

At N=4 a complete binary replay of the 32768 u with xy coefficient one counted ranks 9,12,16 with multiplicities 4096,12288,16384 respectively. One way to reproduce it is to encode each polynomial as a 16-bit word, compute the 16 columns by truncated monomial shifts, and row-reduce by XOR.

## Related distinctions

- [Border versus exact tensor rank](https://github.com/eliottcassidy2000/math/blob/ddd51ebf32ce55ac7bd9b835f70d38db5be7fe4d/research/littlewood-witt-product-carry-exact-higher-tensor-rank.md): splitting a truncated point can lower limiting rank. The coordinate change here does not split it; the preserved socle still forces dimension 49 for an exact algebra quotient.
- [Sylvester products](https://github.com/eliottcassidy2000/math/blob/b1beaba755dbad891e2ad28e1a9e372257635a0e/07-reflections/sylvester-mersenne-lossless.md): pairwise coprimality makes an entire exponent tuple recoverable, not just the series remainder. Here the one nonzero witness forces recovery of the whole even-exponent subring; the ideal property replaces pairwise coprimality.
- [Signed frieze necklaces](https://github.com/eliottcassidy2000/math/blob/7fb518380d3fa6385e71b935e97d7408f59408de/05-knowledge/results/signed_frieze_cut_necklaces_20261206/README.md): re-rooting changes the visible cut without changing its class. In the storage theorem the box is intrinsic up to a coordinate change over the algebraic closure; it need not literally be a monomial box in the named coordinates.
- [Golay secant quotient](https://github.com/eliottcassidy2000/math/blob/3a472a4ef8db787803c7fb6d58ff18199ad336e2/05-knowledge/results/fermat_golay_midpoint_caps_paley_secant_rule_20261212.md): reflections of label counts need not lift to the incident geometry. As in the Witt setting, compare the observable structure with what the quotient is required to preserve multiplicatively.

## Parallel Gilbreath probe calibration

The [three-gate parity/Sidon criterion](https://github.com/eliottcassidy2000/math/blob/042c5e4d2a066cdd2678d0c8a4348ca2349c549c/research/heraclitus-gilbreath-fresh-probe-bounded-menu-sidon-spacing.md) makes the even-sized menu calculation exact. For 2k starts in a minimum-size bank let L_k be the least span of k integers with all distinct-pair sums distinct. Then the smallest menu {1,…,B} is B=2L_k+2. At least one parity needs k starts; if B≤2L_k+1 the even parity cannot fit k, and the odd parity cannot fit k+1 since L_(k+1)≥L_k+1. At B=2L_k+2 use both parity copies of a sharp set. For k=4,5,6,7,8, exhaustive enumeration gives L_k=4,7,12,18,24, hence B=10,16,26,38,50. Replay the lower checks by fixing the first element at 0, adding larger x through the candidate span, and rejecting each branch if any x+a repeats a previously stored sum. This is a finite synthetic-probe result, not a consecutive-prime claim.
