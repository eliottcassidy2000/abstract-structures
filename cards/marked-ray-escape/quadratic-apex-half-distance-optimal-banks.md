# The quadratic apex code reaches a sharp high-noise ceiling in complete and near-complete banks

Use the [physical complement-code reduction](https://github.com/eliottcassidy2000/math/blob/b53d0d9ac0f92432d62b53110448ed0a49ead843/research/gilbreath_quadratic_apex_one_error_exact_probe_budget_20261214.md): at odd depth d, every mask on the d−1 unknown bits can be physically read, and an adversary may replace any reported bit. Nondegeneracy of the quadratic polar form means each nonzero input displacement yields both a binary read difference and its complement, for different base inputs.

Write m=d−1 and q=2^m. A fixed bank of N queries is a multiset of masks, with integer multiplicities n_x for x in F₂^m. Set
```
 H(v)=Σ_x n_x (−1)^(v·x).
```
Its exact minimum distance on the physical states is (N−max_{v≠0}|H(v)|)/2. This formula concerns the physical nonlinear code, not merely its linear span, and follows directly from the pair of complementary difference weights. Thus the largest possible guaranteed errors corrected is floor((δ−1)/2) when the resulting distance δ is positive.

## Sharp full-bank and adjacent-bank thresholds

For N divisible by q, the uniform mask bank is optimal with δ=N/2. Moreover it is the only *multiplicity profile* attaining that distance, since all nontrivial coefficients must vanish, and Walsh inversion forces every n_x equal. This rigidity is independent of how queries are ordered.

For N odd, parity makes every H(v) odd. A bank achieves the ceiling δ=(N−1)/2 **iff** N≡1 or −1 mod q (for positive distances; at N=1 both sides of the distance formula are zero). Sufficiency: take a uniform bank and add one mask or remove one mask. Necessity: write N=kq+r, 0<r<q. Among all integer profiles of mass N, Σ n_x² is least when r multiplicities are k+1 and the rest k. Parseval then forces
```
 Σ_{v≠0} H(v)^2 = q Σ_x n_x² − N² ≥ r(q−r).
```
If every nontrivial coefficient has magnitude one, the left side is q−1. Hence r≤1 or r≥q−1. At equality the profile is forced to be a uniform bank plus or minus a single named mask. In all other odd lengths some nontrivial coefficient has magnitude at least three, so the distance is at most (N−3)/2. More generally the same sum-of-squares inequality lower bounds the peak by sqrt(r(q−r)/(q−1)), rounded up to an integer of parity N.

At depth five there are sixteen possible linear masks. Lengths 15,16,17 have optimal distances 7,8,8 and all correct three corrupt reads. At an odd length like 19 the naive half-distance ceiling 9 is impossible. This is a complementary high-redundancy regime to the exact one-error length theorem; it does not settle every length or adaptive strategy. The four-vertex XOR distinction is what forces absolute Walsh coefficients here: one cannot retain a favorable sign of the same physical difference while dropping its complement. None of the masks is being asserted available on actual prime appends.
