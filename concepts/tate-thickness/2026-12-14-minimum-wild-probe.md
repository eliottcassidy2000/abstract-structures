# The minimum wild Tate probe does not need cyclotomic coordinates

Input: [tame blindness and the wild probe](https://github.com/eliottcassidy2000/math/blob/a7baaa89bf4a66051553a279a289ac733bcd223d/05-knowledge/results/kaczynski_witt_tate_tame_blindness_and_wild_probe_20261214.md), which adjoins both the level roots of unity and a root of the principal unit. This variant eliminates the former extension globally from the probe.

Let p be odd, u=1+p, N=p^k (k≥1), and let q=p^m ζu^b be any Tate parameter over Q_p as in the source. Put L=Q_p(u^(1/N)). Then

    [L:Q_p]=N,    |E_q(L)[N]|=p^min(k,v_p(m)).

More generally consider a single field L' chosen independently of q and read the normalized count |E_q(L')[N]|/|μ_N(L')|. Among fields for which this count equals p^min(k,v_p(m)) for every q, the least possible degree is exactly N.

**Proof.** The polynomial (1+X)^N−(1+p) is Eisenstein at p: all internal binomial coefficients are divisible by p and the constant term is −p. Thus [L:Q_p]=N and L cannot contain μ_p, since p−1 does not divide N. On L the unit coordinate of q dies modulo Nth powers: reduce b modulo N in Z_p; the omitted multiple of N is an actual principal-unit Nth power over Q_p. Likewise ζ is an Nth power over the base. The class of p has order N in L^×/(L^×)^N. To see this, enlarge temporarily to L(μ_N); the two-character independence argument in the source shows that p still has exact order N there. Any relation over L would persist in that larger field. Tate uniformization now gives the displayed torsion count.

For the lower bound use q=p^N u. The demanded normalized count is N, so the image of E_q(L')[N] in Z/N includes 1. By uniformization, q must be an Nth power over L'; thus u has an Nth root over L'. Every such root has degree N by the same Eisenstein argument, so N divides [L':Q_p]. This lower bound is for the specified universal single-count read, not for adaptive strategies or for arbitrary observables.

**Scope.** This removes the whole cyclotomic degree from the physical probe, not from the proof of its correctness. It recovers a truncated local valuation, not its magnitude across primes, a global height estimate, or an absolute shtuka. It is the same atlas move as the marked tournament read: keep the coordinate needed for the invariant, while a comparison chart used to prove correctness need not be physically adjoined.
