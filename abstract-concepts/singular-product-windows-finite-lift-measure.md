# Finite-lift sampling selects the multiplicative measure at a square-contact seam

Read first: the [unit-window budget](https://github.com/eliottcassidy2000/abstract-structures/blob/0e406fb10ebcc63e8f278f9db44dfe4d601e1ba8/concepts/square-sum-endpoints/singular-square-contact-lift-budget.md) identifies admissible valuations and unit congruences on ts=D; the [square-contact lift test](https://github.com/eliottcassidy2000/abstract-structures/blob/db3a70544bb97c7c4e536751d30e4f70a32ed83c/abstract-concepts/two-square-contact-exact-local-lift-test.md) reduces an odd-prime seam to one window and a dyadic seam to two. This note counts actual residue-pair lifts, rather than merely counting parameter branches or assuming a measure on one factor.

## Nonzero D: every unmarked valuation contributes the same number of lifts

Let h=v_p(D)<∞, fix marks t≡a mod p^r and s≡b mod p^u, and take precision N>h+max(r,u). Work modulo p^N. A surviving branch i=v_p(t) has j=h−i=v_p(s). Write t=p^i w, with w a unit. Pull both marks to w by substitution and inversion, as in the source card: their joint requirement is either no unit condition or one unit class modulo p^m, m>0. Incompatibility removes the branch.

For each allowed t there are exactly p^i possible s, since solving ts=D fixes s modulo p^(N−i). Because N−i>u, all these choices share the marked s-residue. In the unmarked-unit case there are (p−1)p^(N−i−1) values of t; in the marked-unit case there are p^(N−i−m). Thus
```
unmarked unit, one valuation:     (p−1)p^(N−1)
marked unit class mod p^m:         p^(N−m).
```
In particular with both factor marks zero, all h−r−u+1 feasible valuations have the same number of lifts. Uniform sampling of pairs is uniform on these valuations, whereas uniform additive Haar applied to the parameter t favors the smaller valuations geometrically. The extra p^i solutions in the other factor are exactly the Jacobian correction. Dividing the pair count by (p−1)p^(N−1) gives the unit-normalized multiplicative measure on the exact hyperbola t↦(t,D/t).

At 2 one may sum the disjoint factor-window counts. If instead counting marked root pairs (u,v) at the same sufficiently large modulus 2^N, multiply their total factor count by two: the map (u,v)↦(u−v,u+v) has a two-element kernel mod 2^N, and both kernel translates preserve marks at depth k<N−1. This applies only to the specified dyadic windows inside the image.

## Zero D: finite-lift mass collapses to the crossing

For D=0, suppose both marks vanish and N≥r+u. For t of valuation i between r and N−u−1, we have p^i solutions for s and the same pair count (p−1)p^(N−1) as above. The remaining branch t≡0 mod p^(N−u) has p^u choices of t and p^(N−u) choices of marked s. Hence the exact count is
```
p^N + (N−r−u)(p−1)p^(N−1).
```
For any fixed k≥max(r,u), the number of lifts where either coordinate has valuation below k is at most (2k−r−u)(p−1)p^(N−1) once N is large. Under uniform sampling of lifts this probability tends to zero. Thus the exact p-adic zero fiber is two axes, but the finite-lift limit is a point mass at their crossing, not Haar measure along either axis.

The same collapse occurs if N is taken sufficiently large for each nonzero D and v_p(D) tends to infinity in fixed zero-mark windows. The uniform list of allowed valuations gets longer; the fraction with either factor at any fixed bounded depth tends to zero.

These formulas were independently replayed on 3446 small product windows across p=2,3,5, including D=0 and unequal marked precisions. They count local lifts and their limiting distributions. They do not estimate the height of global realizations or give an independence assumption for shared variables across several seams.
