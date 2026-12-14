# One representative per syndrome cuts sparse repair overhead from 4^r to 2^r

In the [sparse repair under overlapping checks](https://github.com/eliottcassidy2000/math/blob/d9c9fb3430783510f27617c519975cb56b2a4d71/research/gilbreath_short_scalar_repairs_preserve_arbitrary_overlapping_binary_checks_20261214.md), replace the XOR of two independent sparse samples by one sparse sample and one **fixed representative of its syndrome**. This retains exact overlapping checks and reduces the collision cost.

Fix a usable block and its unpinned actual gates, and partition its uniform t-subsets into syndrome classes s, with probabilities w_s. For each nonempty class choose one t-subset Y_s in it. A candidate X in that class makes the zero-syndrome physical flip X XOR Y_s of size at most 2t. For fixed s, its scalar read is a translation of the signed scalar sum of X with the starting sign flipped at locations in Y_s. Indeed for binary bits X_i,Y_i, X_i XOR Y_i = Y_i+(-1)^Y_i X_i. Thus a collision of two distinct X,X' in the class is a collision for **some** starting sign pattern of exactly the original two t-subsets (not four subsets). The earlier bound that charges all such possible starting patterns uniformly covers this transfer.

Let E_s be the collision probability for the uniform class after the representative repair. Let F be the off-diagonal probability of two unrestricted sparse subsets that can collide under some starting sign assignment. Then
```
               Σ_s w_s² E_s ≤ F + 1/binom(m,t)
```
where m is the unpinned retained population. Each ordered pair lies in at most one common syndrome class, so there is no union loss even though the sign chart used in the test can change with s. The diagonal identity is exact. Since Σ w_s²≥2^(−r), some syndrome has
```
               E_s ≤ 2^r (F + 1/binom(m,t)).
```
We are free to choose that class because the *repair*, not X by itself, has zero syndrome. This is the key distinction from conditioning two independent XOR words on zero syndrome. It also explains why the relevant pairing is same-syndrome complementary relative to a **named** representative, as in the marked four-vertex XOR chart.

## Prime-gap consequence

All inputs, deterministic erasures, clock intervals, pin hypotheses and superblock choices can be taken from the linked proof. The collision estimate for two t-subsets and any starting sign assignment is already present in the [unconstrained sparse repair proof](https://github.com/eliottcassidy2000/math/blob/30f37c9adbc9d67d0f708cfddd52099362b97908/research/gilbreath_power_close_wall_sparse_flip_repairs_arbitrary_pins_20261214.md). Apply it before the pins, then pay the same exp(O_η(t)) to avoid pins, now on just two samples. The new lemma yields, uniformly over the check matrix and starting board, a repair set of size at least 2^(−r)N^α exp(−O_η(sqrt(log N))) per good superblock. The diagonal is still negligible: 2^r/binom(m,t), with m a fixed fraction of exp(sqrt(log N)). The same disjoint-block sumset argument therefore gives repair cost
```
                   2^r N^(1−α) exp(O_η(sqrt(log N)))
```
at almost every prime clock at distance H=N^α, α>17/30. There are at least 2^(−r)N^(2α−1) exp(−O_η(sqrt(log N))) disjoint repair groups. In particular r≤β log₂ N is allowed for any fixed β<2α−1, with all pins and check rows chosen after the clock. This doubles the logarithmic check-rank range of the two-XOR-sample proof. It concerns frozen comparison boards with actual prime inputs and does not select the true wall residue.
