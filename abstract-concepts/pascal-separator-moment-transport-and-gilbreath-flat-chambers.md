# Exact moments of the last nearby separator and flat Gilbreath chambers

## A separator has the same first 2n moments as a finite bank

In the last-nearby radius limit of the [Pascal separator theorem](https://github.com/eliottcassidy2000/math/blob/70e6674830392b8971d81f64fc40f9d27bbe70d5/research/nemenyi-staircase-last-nearby-pascal-separator.md), allow any distinct even active sites a_0,...,a_n. Let v be the normalized real vector with entries proportional to 1/P'(a_i), where P(X)=product_i (X−a_i). Its moments sum_i v_i a_i^h vanish for 0≤h<n (Lagrange interpolation). The remaining one-dimensional projection has law Pr(J=j)=|(Uv)_j|² on odd sites j, Uv=(2/pi) sum_i v_i/(a_i−j). The [reciprocal isometry](https://github.com/eliottcassidy2000/abstract-structures/blob/3e3d59f3d04bcb5b036ac9b749227c40e714ee5e/abstract-concepts/staircase-reciprocal-cofactor-total-mass.md) is U*U=I.

Multiplying the transform by j gives j Uv = U(av) when sum v_i=0. Iterating gives j^m Uv=U(a^m v) for m≤n. For 0≤k≤2n split k=m+l with m,l≤n and take the inner product:
```
E[J^k] = <j^m Uv, j^l Uv> = sum_i a_i^k v_i².
```
Absolute convergence follows by Cauchy–Schwarz from the finite 2n-th moment. The next absolute moment diverges: by the partial-fraction identity Uv is a nonzero constant times 1/P(j), whose squared tail scales as |j|^(-2n−2). Thus the ordinary finite-moment horizon is sharp.

For a_i=2i the comparison law is 2I, where I is hypergeometric (draw n from n marked and n unmarked), since Pr(I=i)=binom(n,i)^2/binom(2n,n). In particular the exact separator mean is n and its exact variance is n²/(2n−1), not just asymptotic to n/2. This exact moment identity does not equate the entire distribution or describe primes.

## When a signed Gilbreath chamber really carries the Pascal row

On a fixed comparison chamber, write each gate as tau times (right−left), with tau=±1. A zero comparison can be assigned either sign. Let c be the resulting linear form of one depth-d apex in its d+1 top half-gaps. The strongest integer cancellation, annihilating every polynomial top row of degree <d, holds exactly when the chosen gate signs are constant across each layer.

Indeed those d moment equations force c onto the one-dimensional alternating binomial line. Since the outer coefficients each have a unique path and magnitude 1, the line is attained only with |c_i|=binom(d,i). That means no cancelling paths at any endpoint. Strip off the fixed directional signs, which depend only on the endpoint. Swap left–right to right–left over any embedded diamond, holding the rest of the path fixed. The sign change is the ratio of the two intermediate gate signs. No cancelling paths forces every such pair to agree. These diamonds connect neighboring gates in every layer. Conversely layerwise constant signs multiply out as one global sign times the ordinary signed d-th difference. Exhaustively checked all 33866 abstract sign boards through depth 5.

Thus Rule 90's binary Pascal shadow does not usually lift to the integer moment annihilator: in an actual prime triangle, one layer with both a strict rise and a strict fall forbids it. This is an explicit obstruction to that particular proof route, not a wall counterexample.

Archive links: [swap-ledger Ehrhart moments](https://github.com/eliottcassidy2000/math/blob/a57a690fa52d5982a92dde203467e91cca01c335/research/shannon-permutation-swap-five-name-ehrhart-brion.md) derive compressed moments without full root recovery, unlike the law here which lives on an infinite lattice; [unit-distance Minkowski cubes](https://github.com/eliottcassidy2000/math/blob/a57a690fa52d5982a92dde203467e91cca01c335/04-computation/unit_distance_augment_cube_monad_s6.py) suggest separating which geometric moves truly commute, as the diamond test does; [quartic-grid Hensel lifting](https://github.com/eliottcassidy2000/math/blob/a57a690fa52d5982a92dde203467e91cca01c335/research/erdos_seven_center_double_pair_hensel_lifts_20261212.md) uses Lagrange barycentric moment cancellation under a different measure and reminds us a local algebraic match does not imply a global arithmetic one.
