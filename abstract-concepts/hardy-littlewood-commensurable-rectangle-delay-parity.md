# Which commensurable far-edge rectangles determine the twin count?

The [locked far-edge test](https://github.com/eliottcassidy2000/math/blob/c0fc9c6ff9149509f0a5ac31c4937532b02f411b/research/hardy-littlewood-parallel-quadruples-far-edge-cross-rectangle.md) uses cutoffs α=β^k. The full commensurable criterion for that argument is a parity rule.

Write β=θ^m and α=θ^k with 0<θ<1 and positive integers m<k. Divide both m and k by their gcd. If the resulting **m is odd**, then the far-edge rectangle asymptotic
```
A(αX)[A(X)−A(βX)] ~ s₂² α(1−β) X²/log⁴X
```
is equivalent to the Hardy–Littlewood twin main term (using the usual bounded upper-sieve normalization). If the reduced **m is even**, the implication cannot be obtained merely from this rectangle and monotonicity: there are nondecreasing synthetic integer count models, with at most one arrival per integer and bounded positive normalized count, which pass the rectangle but not the main term. No actual prime cancellation is proved.

## Odd denominator: stop at the common address

The normalization in the far-edge proof writes the log error u(t) at t=log X as
```
u(t)=w_t u(t−mh)−(1−w_t)u(t−kh)+o(1),
h=|log θ|,    δ≤w_t≤1−δ.
```
The bounds on u follow from the sieve upper bound and the assumed positive rectangle main term; the logarithmic normalization errors tend to zero. Here m,k are now coprime (replace θ accordingly). Expand this signed recurrence as a tree, stopping each branch immediately when its total delayed index reaches or exceeds L=mk. There are boundedly many levels for these fixed m,k. Before adding terms with the same address, leaf magnitudes sum to one, because every split has absolute weights w and 1−w. Two branches reach exactly L: k pure positive steps of size m and m pure negative steps of size k. Their signs are opposite when m is odd. Both weights have magnitude at least δ^k, so adding leaf coefficients by address reduces their total absolute sum to at most 1−2δ^k. The o(1) errors still sum to o(1), by bounded depth. All leaves lie at finitely many fixed shifts in [L,L+k−1], hence taking the limsup of the bounded absolute error forces zero.

This stopping rule works even though the two monochromatic paths have different depths. What matters is their shared address and opposite signs, not equality of the number of moves.

## Even denominator: an undetected sign character

If coprime m is even then k is odd. Take a synthetic normalized count profile a(e^t)=exp(d cos(πt/h)). It obeys a(βX)=a(X) and a(αX)=1/a(X). It therefore satisfies the normalized rectangle recurrence a(X)=βa(βX)+(1−β)/a(αX) exactly. For a fixed sufficiently small d>0 the count A_*(X)=s₂ X a(X)/log²X increases eventually with derivative below one; rounding it down at integers gives the stated count model with vanishing normalized rounding error. Its profile is not constant. The negative control and the odd-denominator contraction exhaust the commensurable choices. No assertion about incommensurable choices is needed.

This is a signed gluing criterion for the arithmetic target: opposite transports must meet before they cancel. It does not supply the far-edge four-prime estimate itself.
