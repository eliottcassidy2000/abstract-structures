# Every parity check has an exact marked rank correction for collision energy

The [odd-group classification](https://github.com/eliottcassidy2000/math/blob/50fe1ac0b7b29c8a5cf54582af1c63cbffd0f4e5/research/gilbreath_uniform_parity_conditioned_energy_odd_group_classification_20261214.md) says when all syndromes have the same autocorrelation. Even without that hypothesis, the energy blowup can be priced by a per-difference complement rank instead of paying 2^(2r) indiscriminately.

Fix a full-row-rank binary check matrix A of rank r on n gate bits. Write δ=x−y as an integer vector in {−1,0,1}^n, and S for its support. Let r_S=rank(A on columns S^c). For two independent uniform words on the syndrome-b coset, the probability of that particular δ is
```
 P_b(δ) = 1[A1_S=0 and b−A_S x_S is in im(A on S^c)]
          · 2^(2r−r_S) · 2^(−n−|S|).
```
The factor at the end is the unconditioned probability of δ. The reason is that δ fixes both words on S and the shared word on S^c solves one affine system of rank r_S. The denominator is 2^(2(n−r)). This also gives an exact scalar collision computation by summing those terms for which the marked integer combination of gate weights vanishes on the chosen clock. The diagonal S=∅ always costs just 2^r.

Define Δ as the maximum rank loss r−r_S among the supports **of nonzero colliding integer differences with A1_S=0**, for the given clock and weights (set Δ=0 if none). Then every conditional off-diagonal energy is at most 2^(r+Δ) times the original off-diagonal energy, uniformly over the syndrome. The normal odd-group case has Δ=0 at every clock. More generally if only collisions of small support are used, one can bound Δ just on the corresponding supports, or stratify the collision sum by deficient rank and pay only for the classes that occur. This keeps the marked XOR support and the integer signed sum as separate reads, rather than declaring a parity check either free or unusable.

For example an even two-site check with equal weights has an off-diagonal difference supported on both checked sites at the odd syndrome. The complement loses one rank, so its factor is 4, and this off-diagonal bound is attained. In contrast a check containing a third site outside that difference may leave full complement rank and cost only 2 for that difference; no global oddness test is needed to use the exact local factor.

Applied per block to the [power-close clock collision argument](https://github.com/eliottcassidy2000/math/blob/70dc34671c0626d3412ce744fafa0d47190ae0ce/research/gilbreath_almost_all_power_close_wall_clocks_collision_energy_20261214.md), a uniform bound on r+Δ can replace the pin budget in the off-diagonal Markov step, with the diagonal still priced by r alone. This is conditional on the specified checks and collision-support rank bounds, not a statement that actual Gilbreath signs arise from such a coset.
