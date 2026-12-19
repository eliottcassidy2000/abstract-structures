# Signed-cycle strips at even height: the complete integral seam law

Let h=2m≥4, let n≥1 be the height parameter (there are n−1 physical layers), and let s=±1 be the product of cycle edge signs. Join like vertices in successive layers with positive edges. Write M_s for the signed biadjacency, with any ordering of the two shores, and set d=gcd(m,n), r=n/d. Then

| seam | condition | cokernel |
|---|---|---|
| positive | all n | Z^(d−1) ⊕ Z/r |
| negative | r odd | (Z/2)^(d−1) |
| negative | r even | Z^d |

A factor Z/1 is omitted. The even-height cases are new here; at odd heights d=gcd(h,n) and r is odd, giving the prior [positive](https://github.com/eliottcassidy2000/math/blob/3ac6b7fecbece3a15f4487583b3afa1f645980a5/research/koizumi-positive-cycle-complete-smith-form.md) and [negative](https://github.com/eliottcassidy2000/math/blob/e8b5f0d58b0bc09e8ba7d978a178dd7a60594379/research/koizumi-negative-cycle-fold-and-smith-defect.md) tables. At even height there is no all-vertical reference matching, so this concerns the integral biadjacency and does not presume a canonical reference sign for matchings.

## One signed polynomial presentation

Switch vertex signs to put all sign in one seam. Represent signed cycle adjacency as A=S+S^(-1) with S^h=s. The full adjacency's layer relations eliminate everything except the first layer, via v_(i+1)=−A v_i−v_(i−1), v_0=v_n=0. The final relation matrix, up to overall sign, is U_(n−1)(A/2). The recurrence gives U_(n−1)((z+z^(-1))/2)=z^(1−n) Σ_(i=0)^(n−1) z^(2i). Remove the unit z^(1−n), put w=z² and separate the even and odd cycle positions. Each has the same presentation
```
Q_s = Z[w,w^-1]/(w^m−s, 1+w+⋯+w^(n−1)).
```
The full adjacency is also the off-diagonal block matrix with M_s and its transpose. Thus its cokernel is two copies of coker M_s, and uniqueness of the finitely generated abelian-group invariants identifies coker M_s ≅ Q_s. At n=1 the polynomial relation is 1, as required for the empty strip.

Write L_n(w)=1+w+⋯+w^(n−1). We may adjoin w^n−1 to the ideal, since it equals (w−1)L_n(w). In the Laurent ring the following binomial reductions use only Bézout on exponents:

- For s=+1, the two binomial relations reduce to w^d−1. Then L_n reduces to rL_d. On the free basis 1,…,w^(d−1) the sum L_d is primitive, so the group is Z^(d−1) ⊕ Z/r.
- For s=−1 and r even, m/d is odd. In a Bézout relation am+bn=d the coefficient a is odd; hence w^d=−1. Conversely this relation implies the two original binomial relations. Modulo w^d+1 the successive length-d blocks of L_n cancel in pairs, leaving no extra equation. The group is Z^d.
- For s=−1 and r odd, computing w^(mn/d) by either binomial relation gives −1 and +1, so 2 lies in the ideal. Over F_2 the binomial relations reduce to w^d−1 and L_n reduces to L_d. Since L_d divides w^d−1, the quotient is F_2[w]/(L_d), of dimension d−1. This derives exponent two directly without inferring it from the determinant.

For example, h=12 and n=8 give Z ⊕ Z/4 on the positive seam and Z² on the negative seam. At the same circumference n=10 gives Z ⊕ Z/5 versus Z/2. A direct signed biadjacency Smith replay passed all 224 matrices with 2≤m≤9 and 1≤n≤14, both signs.

## Archive transfers

- [Run-length residual coding](https://github.com/eliottcassidy2000/math/blob/9c4608d693d4049024e442353b68708a01e4b2c4/04-computation/tic/tic_gr3.c): eliminate redundant internal layers but retain the terminal relation, as with a reversible predictor and its residual.
- [The integral three-channel contact observer](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/01-canon/theorems/THM-4280-integral-three-channel-fat-contact-observer-and-sharp-five-jet-bound.md): distinguish an integral presentation from its scalar extension. Here passing to rational rank would erase Z/r completely.
- [The one-arm endpoint replay](https://github.com/eliottcassidy2000/math/blob/f58d5764cb4560559b10b84f7aadee796d3b736f/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/star_4096_replay.py): recompute from local endpoint data rather than trusting the aggregate count. Here this means replaying actual signed matrices in both parities rather than checking determinants alone.
