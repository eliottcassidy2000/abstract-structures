# The critical uniform near-offset exponent for undeformed FCC/BCC is one third

[Weil's dual-lattice argument](https://github.com/eliottcassidy2000/math/blob/18d1e1261a2135976921934e186c7bbab9a27c80/research/weil-mondrian-uniform-offset-near-matches-planar-fcc-bcc.md) gives a rotation-uniform O(R^(-1/5)) offset error with period lengths O(R) for equal-volume FCC/BCC, with explicit constants. For the same undeformed covolume-one lattices, every exponent strictly below 1/3 is achievable uniformly in the relative rotation and bounded target offset (ineffective constants). No exponent above 1/3 is possible uniformly in the rotation, even near offset zero. This sandwiches the **critical exponent**, not the endpoint bound.

## Upper bound

The reciprocal lattices are the same FCC/BCC pair exchanged. Their squared lengths X,Y lie respectively on constant multiples of integers and have an irrational cubic ratio of scales. [Roth's theorem](https://doi.org/10.1112/S0025579300000644), applied to that fixed ratio, gives for every ε>0 and every nonzero pair
```
|X−Y| (X+Y)^(1+ε) ≥ c_ε > 0 .
```
The case of one zero is immediate by minimum lengths; for both positive, multiply the rational approximation bound by the denominator and use that the larger squared length bounds the denominator up to an absolute constant.

Use Weil's auxiliary lattice of (S(u−v),(u+v)/(2R)), whose reciprocal point is ((a−b)/(2S),R(a+b)) with a,b from the two reciprocal lattices. Write z,w for the lengths of those two components and M²=z²+w². One has |X−Y|≤(2S/R)zw and X+Y≤2S²M². Hence
```
c_ε ≤ 2^(1+ε) S^(3+2ε) M^(4+2ε)/R.
```
Set S=R^(1/(3+2ε)). The dual minimum is bounded below by a positive constant independent of R and rotation. The same covering-radius transference inequality yields error O_ε(R^(-1/(3+2ε))) and common midpoint O_ε(R). For bounded offsets the vectors themselves are O_ε(R). This does not recover the explicit constant at exponent 1/5.

## Lower bound when the rotation may vary

Take D₃={z∈Z³: sum(z) even}. The two lattices are 2^(-1/3)D₃ and 2^(1/3)D₃*. The second contains the scaled integral triples. Obtain infinitely many positive rational approximants m/n to θ=2^(4/3), with |m−θn|≤1/n. A bounded common multiplier corrects both norm conditions: choose an odd k from {1,3,5,7} so neither km nor kn is of the forbidden form 4^j(8ℓ+7). For each integer the even-valuation case excludes exactly one odd residue class for k mod 8, the odd-valuation case excludes none. Multiplying both by 4 preserves this nonforbidden status. By Legendre's three-square theorem, 4km and 4kn are squared integral norms; 4km is even, so every representing triple has even coordinate sum. Thus the normalized FCC and BCC have squared lengths 2^(-2/3)·4km and 2^(2/3)·4kn, whose difference is O(1/n). (Here the rotation is applied after choosing the vectors.)

Choose reciprocal vectors a,b with those lengths and rotate one lattice so they are antiparallel. Writing L=|a|≈√n, this gives |a+b|=O(L^(-3)). Set H=1/(8|a+b|) so that H≫L³. For all primal u,v with |v|≤H, a·(u−v) is within 1/8 of an integer, because a·u+b·v is an integer. But t=a/(2|a|²) has a·t=1/2. Hence every such difference stays at least 3/(8L) from t. Since H≫L³, this disproves any error O(H^(-β)) with β>1/3 in a bound uniform over rotations and bounded offsets. Allowing |v|≤C R for fixed C simply replaces H by C R in this argument. It does not establish sharpness for any one fixed rotation or the endpoint at exponent 1/3.

The same lower-bound test with [Lagrange's square–hexagon Pell sequence](https://github.com/eliottcassidy2000/math/blob/cbf28792cebbc7f5f61b24329985a9e6feeb5e6f/research/lagrange-mondrian-square-hexagon-sharp-cubic-pell-gap.md) gives sharp rotation-uniform exponent 1/3 for square–hexagon (their duals are rotations of the original unit-covolume lattices). For square–triangle, the dual squared triangular lengths are b/√3; from the Pell pair a,b for hexagon use the square norm 2a and the Eisenstein norm 4b. This again gives normalized dual gaps O(L^(-3)), matching Weil's upper exponent.

## Archive comparisons

- [Effective 3–4–5 Pollock rotation](https://github.com/eliottcassidy2000/math/blob/4becf5bf430f2ba14d88a871d007afa57d92ee12/research/cauchy-pollock-effective-345-rotation-fcc-bcc-box.md): a rotation of integral triples retains parity while enforcing a box. Here a bounded scalar repairs both norm conditions before an arbitrary real rotation; no Pollock representation is inferred.
- [Gilbreath compulsory prime-tail factor](https://github.com/eliottcassidy2000/math/blob/4becf5bf430f2ba14d88a871d007afa57d92ee12/research/hardy-gilbreath-hub-reciprocal-tail-compulsory-prefactor.md): the size parameter alone loses a necessary arithmetic constraint, namely the exact dilation divisor. Here raw rational approximants must first pass two three-square tests. This does not replace actual prime adjacency.
- [Finite-width Ferrers transport](https://github.com/eliottcassidy2000/math/blob/4becf5bf430f2ba14d88a871d007afa57d92ee12/05-knowledge/results/gauss_ferrers_equal_finite_width_resolvent_20261210.md): width must be controlled before taking a limiting result. Here keeping the midpoint bound distinguishes an offset theorem from bare density of differences.
