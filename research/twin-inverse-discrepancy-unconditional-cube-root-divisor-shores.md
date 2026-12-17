# Unconditional cube-root removal for the twin inverse discrepancy

The [inverse-discrepancy reduction](https://github.com/eliottcassidy2000/math/blob/e755edb641e5af76d366bea75cd3b0a5e676f97c/research/hardy-littlewood-deficit-modular-inverse-discrepancy.md) gives an X^(1/3−η) thin-shore cutoff under GRH. We can remove GRH and reach the cube root up to a log factor. Average over the smaller divisor before using progression cancellation.

Fix the product cutoff D=floor(X/log^B X) from that reduction. For every J>0 there is a K depending on B,J such that the unweighted Möbius-signed inverse discrepancy restricted to min(a,b)≤X^(1/3)/log^K X is O(X/log^J X), uniformly in X≤t≤2X and the upper product cutoff Z. In particular the original weighted criterion may discard both such shores with o(X) error.

## Raw occupancy on a rectangular block

Put the smaller divisor a in [A,2A) and the larger b in [L,2L), with product cutoff D<ab≤Z. A nonempty block has AL>D/4. For fixed a the restriction on b is an interval (including also the ordering). As in the reciprocity argument, in each reduced residue class modulo 2a the raw number of n in (X,t] in the marked CRT progression is a difference of floors, each monotone in b. If AL≤X, the sum of the sup norms and variations of these differences over all classes is O(A+X/L)=O(X/L). If AL>X, only O(1+X/L) classes can hit the interval at all on the full block, since the inverse phase must lie within O(X/(AL)) of an integer and has grid spacing 1/a. Each such class has O(1) variation. The same bound O(1+X/L) applies to the sum of variations plus sup norms. The opposite orientation is identical using the original inverse chart rather than reciprocating it.

Define M(L;q) as the maximum of the absolute Möbius sum on any interval contained in [L,2L] in any one reduced residue class modulo q. Partial summation, then triangle inequality over the smaller divisor, bound the raw weighted occupancy of the block (without the slowly varying log² factor) by

    O((1+X/L) Σ_(A≤a<2A) M(L;2a)).

## Progression averaging before paying the width

The [Möbius Bombieri–Vinogradov inequality, as stated in Shao](https://msp.org/ant/2017/11-4/ant-v11-n4-p.pdf#page=197), gives for any H the bound Σ_(A≤a<2A) M(L;2a) ≪ L/log^H L if 4A≤sqrt(L)/log^F L for sufficiently large F. One may use a maximal version directly; here is also a derivation from the stated nonmaximal version. On [L,2L] choose a grid of O(log^(H+3) L) endpoints, with spacing O(L/log^(H+3) L). Invoke the stated theorem at each grid endpoint with modulus limit 4A and exceptional exponent larger than 2H+10. The total exceptional set then costs O(L/log^(H+2)L), by the trivial O(L/A+1) bound at moduli comparable to A. On the good moduli the full endpoint sum bound is O(L/log^(H+2)L). Interpolating to any endpoint via O((L/A)/log^(H+3)L+1) missed progression sites costs O(L/log^H L) in the summed bound. The centered Möbius mean in the stated theorem can be replaced by zero by the usual Möbius summatory estimate (the sum of 1/φ(2a) on this dyadic band is bounded).

For the blocks here, L≳X/(A log^B X) and log L is comparable to log X. Thus the required range follows from A^(3/2)≪sqrt(X)/log^(F+B/2)X, supplied by sufficiently large K. Multiplying the progression bound by 1+X/L and by the O(log² X) block count still saves arbitrary log powers. Subtracting the continuous occupancy on these same blocks also costs O(X/log^J X): sum the longer Möbius variable first with its coprimality condition using the zero-free-region estimate in the inverse-discrepancy note, then sum harmonically over the smaller variable. This leaves precisely the claimed signed discrepancy estimate.

No new hypothesis is used. The remaining twin bound lives where both divisors exceed X^(1/3)/log^K X. The obstruction to pushing this argument farther is the progression-level condition A²≲L, together with AL≳X/log^B X at the low end of the moving product region; this result does not claim cancellation in the remaining two-large-divisor range.
