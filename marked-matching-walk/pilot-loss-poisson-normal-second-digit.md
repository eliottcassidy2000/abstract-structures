# The second digit of empirical pilot loss

In the [extreme-alphabet window](https://github.com/eliottcassidy2000/math/blob/488854179b01470ee24fa8a51ccc4f92b5c773de/research/reconnection-finite-pilot-extreme-alphabet-poisson-loss.md), n uniform draws into q boxes have λ_q=n/q→λ>0, and the report alphabet b grows so θ_q=q e^(−λ_q)λ_q^b/b!→θ∈(0,∞). Let N_j count boxes occupied exactly j times and L_q be the optimal empirical squared error per box. Write μ_q=q e^(−λ_q)λ_q^(b−1)/(b−1)!=b θ_q/λ_q. Then jointly
```
(N_b, (N_(b−1)−μ_q)/√μ_q, b(N_b−qL_q))
       ⇒ (Z, G, (λ/θ) Z²)
```
where Z is Poisson(θ) and G is an independent standard normal. The finite centroid corrects the first Poisson loss by a *quadratic* rather than a linear function of the rare count.

**Proof.** First Poissonize with N~Poisson(n) total draws; use the same infinite iid draw sequence for fixed n and N, with N independent. In the Poissonized sample, occupancies are iid Poisson(λ_q), so (N_b,N_(b−1)) are the two cells of a multinomial with probabilities θ_q/q and μ_q/q. The joint characteristic function after centering and normalizing the latter cell tends to exp(θ(e^(it)−1)−u²/2): expand q log(1+(θ_q/q)(e^(it)−1)+(μ_q/q)(e^(iu/√μ_q)−1)) and remove the centering phase. Both rates are O(b) and b=O(log q/log log q), so the square-log error vanishes.

To remove the random draw total, with probability tending to one both totals lie within an interval of n±q^(3/5). Adding one ball at a time, counts at either tracked level can change only if the chosen box previously contained b−2, b−1, or b balls. At any deterministic intermediate total in that interval, that occupancy is binomial with success probability 1/q. Its mass in those three levels is O(b²/q) uniformly: compare to Poisson(λ_q) using the falling-factorial ratio, whose relative variation is exp(O(b q^(−2/5)+b²/q))=1+o(1). A union bound over the whole interval costs O(b² q^(−2/5))=o(1). Thus the two tracked counts agree in the two samples with probability tending to one, and inherit the joint Poisson–normal law.

The [established empirical optimum](https://github.com/eliottcassidy2000/math/blob/488854179b01470ee24fa8a51ccc4f92b5c773de/research/reconnection-finite-pilot-extreme-alphabet-poisson-loss.md) merges only b−1 with b with high probability, and pooling an empty level costs zero. Its exact scaled loss is N_b N_(b−1)/(N_b+N_(b−1)). Hence b(N_b−qL_q)=b N_b²/(N_b+N_(b−1)) on that event. Since μ_q/b→θ/λ, the joint limit follows. No convergence of unbounded moments is used: rare failures of the optimal partition are allowed outside the high-probability event.

This is another place where the marked overlap can be read on demand: the rare count predicts the whole first-order loss, and its square predicts the first centroid correction. It is a finite-occupancy theorem, not a model for actual prime residues.
