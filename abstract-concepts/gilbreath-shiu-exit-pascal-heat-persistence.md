# A genuine Shiu exit cannot cool uniformly in a fixed number of appends

The [guarded-exit theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/7ee7a6ca2555b042c02a0c88ff3ab0912b1d808d/abstract-concepts/gilbreath-shiu-exit-hot-prefix-efficient-guard.md) gives an actual right edge with an arbitrarily long initial block uniformly far from HZ. Those hot cells cannot all disappear quickly, even if the continuation is allowed to use arbitrary half-gaps instead of actual primes.

Write x^{(t)}_j for the right edge at depth j after t further appends beyond an exit, and let ρ(z)=dist(z,HZ). The exact recurrence is x^{(t+1)}_{j+1}=|x^{(t+1)}_j−x^{(t)}_j|. Subadditivity of cyclic distance gives
```
ρ(x^(t)_j) ≤ ρ(x^(t+1)_j) + ρ(x^(t+1)_(j+1)).
```
Indeed the old value is either the sum or a signed difference of the two new values. Iterating this inequality yields the **positive Pascal** certificate
```
ρ(x^(0)_j) ≤ Σ_(i=0)^k binom(k,i) ρ(x^(k)_(j+i)).
```
Unlike the mod-2 Pascal stencil this is an inequality over the physical nonnegative cyclic distances, so no cancellation or guessed sign choice occurs.

For an actual exit prefix of length L with all ρ≥D, the first L+k cells after **every** k-step continuation have total ρ-mass at least L D/2^k: sum the inequalities for j=0,…,L−1 and note that each later cell has coefficient at most 2^k. In addition, if D>2^k C, every window of k+1 cells beginning at depth j<L contains a cell >C. In particular at least ceil(L/(k+1)) of the first L+k cells are >C. This uses L disjoint starting possibilities, with nonoverlapping windows obtained by taking starts 0,k+1,2(k+1),… below L.

Thus for any prescribed number K of subsequent actual prime appends and any cutoff C, take D>2^K C and a Shiu run of the necessary length. At every time k=0,…,K after exit, the actual right edge still has arbitrarily many entries >C (choose L≥W(K+1) for at least W in every row). A bounded-time reset after a genuine prime-run exit cannot be uniform either. This is not a statement about the last/deepest coordinate.

The factor 2^k in the local inequality is optimal for arbitrary nonnegative edges: start with a constant block of height 2^k C and append 2^(k−1)C,…,C. On each update the whole block plus its new leading cell is constant at half the previous height. Choose H>2^(k+1)C for the same example in cyclic distance. This sharpness example is synthetic, not an assertion about attainable post-exit prime gaps.
