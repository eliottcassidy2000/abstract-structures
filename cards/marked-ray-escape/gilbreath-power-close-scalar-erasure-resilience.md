# Power-close scalar coverage survives adversarially pinned comparison gates

The [collision-energy theorem](https://github.com/eliottcassidy2000/math/blob/70dc34671c0626d3412ce744fafa0d47190ae0ce/research/gilbreath_almost_all_power_close_wall_clocks_collision_energy_20261214.md) gives coverage with an actual prime-gap input and one freely signed layer. Its averaged bound can absorb a large number of adversarially pinned gates, **after** the clock is announced. One need not union-bound over which signs are pinned.

Let N,H,K,J be as in the linked theorem, so K≈8 log₂ N and J≈H/K disjoint groups after the deterministic initial erasures. For any integer r≥0 with r<K/2, all but
```
                 O(2^r N (log N)^2/H)
```
clock primes in [N−2H,N−H] still have full scalar coverage if, in **every** group, an arbitrary r additional gates may be pinned to arbitrary signs, provided 2^r ≤ N and N is sufficiently large. The exceptional prime set can be chosen *before* the subsequent adversarial pins.

## Why no union loss is needed

For a block with a gates, let E(p) be the collision probability of two independent uniformly random subsets. Suppose r'≤r gates are pinned. Split each random subset into a free part and its bits on the pinned sites. The two pinned-site choices agree with probability 2^(−r'), and on that event the original pair collides exactly when its free parts collide. Thus the new energy E'(p) is at most 2^(r')E(p), for every particular choice of pinned sites. The actual pinned sign values only translate the possible sums. The inequality controls arbitrary masks simultaneously, not merely random thinning. This is the marked XOR comparison on the erased coordinates: retaining equality of the two erased words gives a nonnegative part of the full collision count.

Choose the good clock primes by Markov using the *old* off-diagonal energy threshold J²/(4N·2^r). The integer collision proof bounds the aggregate off-diagonal energy across the clocks by O(KJ), so the displayed exception count follows. The diagonal terms, originally ≤ J N^(−4), remain negligible after paying 2^r. Then Σ_b E'_b(p)≤J²/(2N) for every pattern of additional pins. The harmonic-mean step and Cauchy–Davenport give all scalar values from a single frozen board, just as before.

For H=N^α with fixed α>17/30, the same short-interval prime estimate from the linked theorem makes the bad fraction vanish even with r=floor(β log₂ N) pins per block for any fixed 0≤β<2α−1. This allows a positive fraction of the active sites to be prescribed in advance at almost every such clock. It is a robust support theorem, not a claim that the true Gilbreath comparisons can be changed or that this robustness selects the actual wall residue.
