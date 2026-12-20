# The joint-ramp Paley counts have a semicircle and two escaping outliers

Take p>5 and a uniform named shift h in F_p. Count N_h of X for which X, 10−X, and X+8h are all nonzero nonsquares, as in the [joint ramp and Paley fourth-vertex construction](https://github.com/eliottcassidy2000/math/blob/d70ad630b53008eb0d028c9ac5b1e61cd88b8b6c/research/shannon-gilbreath-joint-ramp-all-shifts-exact-classification.md). Put Z_h=(8N_h−p)/sqrt(p). Then the empirical law of Z_h tends weakly to the Sato–Tate semicircle on [−2,2], but its second moment tends to **3**, not **1**. The whole discrepancy comes from two named collision shifts. In particular this is not a Gaussian overlap model.

**Regular shifts.** For 8h not in {0,−10}, expanding the three nonsquare indicators gives
```
8N_h−p = t_p(E_h)+O(1),    E_h: Y²=X(10−X)(X+8h).
```
The linear character sums vanish; the distinct-root quadratic sums and the deletions at the three roots contribute bounded corrections. The cubic term has sign minus in the expansion and is precisely the Frobenius trace. Under X=10x this is the fixed quadratic twist by −10 of the Legendre family with parameter λ=−8h/10. The regular shift enumerates every λ≠0,1 exactly once. Apply [Kaplan and Petrow, Proposition 1](https://arxiv.org/pdf/1510.03980#page=8), with the trivial auxiliary subgroup: the normalized traces equidistribute vertically in the Sato–Tate measure. A fixed sign twist preserves that symmetric limit. Hasse bounds every regular normalized count by 2+O(p^(−1/2)), so all regular absolute moments converge to the corresponding semicircle moments (in particular the second moment is 1).

**Collision shifts.** At h=0 the repeated test leaves N_h=|A|=p/4+O(1), with A the first two-nonsquare set. At 8h=−10 the last argument is the negative of the second: for p≡3 mod 4 this gives N_h=0, and for p≡1 mod 4 it gives N_h=|A|. In either case the two exceptional Z values have absolute size sqrt(p)+O(p^(−1/2)) and probability 1/p each. Thus for each fixed r>0 the unconditional absolute r-th moment obeys:
* r<2: the semicircle moment;
* r=2: limit 3;
* r>2: asymptotic 2p^(r/2−1).

The mean of Z_h tends to zero (also directly from the overlap mean), so the limiting variance is 3. For p≡3 mod 4 this recovers the leading term in Shannon's exact variance and explains its factor-of-three discrepancy from regular Paley probes.

There is also a finite signed pairing for p≡3 mod 4: replacing X by 10−X sends shift h to h' with 8h'=−10−8h. Hence N_h+N_h'=|A|−1_{−8h∈A}. Within the two strata of that indicator the distribution is exactly symmetric about its own half-total. The collision pair is in the same stratum, so even a very symmetric finite experiment can have non-negligible outlier variance.

This is a distribution across the **local** finite-field fourth-vertex probes. It does not sample actual prime starts, and it does not determine a rational elliptic-curve rank.