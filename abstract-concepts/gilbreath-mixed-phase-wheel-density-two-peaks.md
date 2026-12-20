# Mixed early phases can give two different optimal wheel windows

The [single-phase density peak](gilbreath-adjacency-density-peak-growing-mark-count.md) is unimodal after the span. For a *mixture* of early phases the same assertion fails: there can be two disjoint local maximum windows. This is an exact limiting construction for the CRT-phase model, not a claim of non-unimodality for any specific cap-seven shape.

Suppose k is fixed, the initial random number of residual holes J_B divided by a scale j tends to a bounded variable V, and j and B tend to infinity. For after-span survival q and the scaled clock parameter x=jq, the density of passing both marks and all hole tests, relative to the early marked-safe mixture, satisfies
     
    j^k · density → x^k E[exp(−xV)]
     
uniformly for x in any compact positive interval. The [mixed Poisson result](gilbreath-adjacency-tail-poisson-cutoff.md) gives the conditional completion factor E exp(−xV). For the marked-safe factor, compare ∏(1−k/p) with q^k = ∏(1−1/(p−k))^k. Their logarithms differ by O_k(Σ_{p>B}p^(-2))=O_k(1/B), uniformly in the final cutoff. Hence multiplying by j^k gives the profile. Individual clock steps shrink to zero, so the same profile holds when rounding to available primes.

Take k=1 and V=1 with probability 1/100, V=100 with probability 99/100. The profile is
     
    F(x)=x[0.01 exp(−x)+0.99 exp(−100x)].
     
At x=.01 it exceeds both values at .001 and .08; at x=1 it exceeds both values at .08 and 2. For instance F(.01)≈.00374, F(.08)≈.000765 and F(1)≈.003679. Thus there are two separated local peak windows, and the strict comparisons persist on the discrete prime wheel for large templates. This mechanism uses a sparse early phase with only 1% mass and a much denser early phase, so a single average initial count does not predict a stopping rule.

The two-phase starting condition can be realized by finite CRT constraints, rather than invented hole counts. Choose one marked offset and 100j other designated offsets forming an admissible set, for example take all offsets multiples of the primorial through 100j+1. At every prime up to the span pick a phase avoiding all designated offsets and the mark. Use a new distinct prime larger than the span to guard each remaining omitted odd position, in both phases. To distinguish the phases, in the one of weight 1/100 dedicate fresh primes to also guard 99j of the designated offsets, leaving j; in the other choose neutral residues at those primes, leaving 100j. These neutral residues exist because the primes exceed the number of offsets in the span. All constraints involve only finitely many primes; take B beyond them and choose neutral residues for unused primes beyond the span. Parity can be fixed at the start. This construction retains safe marks in both phases, and supplies no unconditional prime hit.
