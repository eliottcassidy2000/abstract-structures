# A finite-horizon packing certificate for Erdős #25

Extend [Kaczynski's marked-overlap packing](https://github.com/eliottcassidy2000/math/commit/3ac2482617e7e23ba7968504a46ae77a10c7968a). One need not wait for a whole CRT period. The same packed witness certifies a lower bound on the observed hit density; its physical cost is a weighted sum of moduli, not their least common multiple.

Take any finite packing t_e from that proof, with rows of moduli m_e at most H, and at most D marks per row, including the row itself. Write M=Σt_e and A=Σm_e t_e. For the interval of integers H<n<=X, of length L=X−H, every packed row is active. Evaluate Z(n)=Σ m_e t_e 1_{C_e}(n). Then

    E Z >= M−A/L,
    E Z² <= M² + D M + A²/L.

Indeed for any compatible pair the indicator product is one class modulo the lcm; its frequency on any interval differs from its Haar mass by at most 1/L. Incompatible pairs contribute zero identically. The same error bound applies to single rows, giving the first line, and summing over ordered compatible pairs bounds all second-moment errors by A²/L. The Haar inequality in the linked proof gives the rest of the second line. Cauchy–Schwarz now guarantees at least the fraction

    (max(0,M−A/L))² / (M²+D M+A²/L)

of actual hits in that interval. The same formula works without charging a repeated mark more than once. It can be strengthened by retaining compatibility in the error term instead of charging every pair.

In particular, since A<=HM, taking rows up to H=o(sqrt(X)) yields an effective route to density one whenever the corresponding finite optima M(H) grow: the deficit is O(D/M(H)+H²/X+H/X). This proves no new unrestricted density-one case when M(H) is bounded. It does give a direct, replayable certificate at physical cutoff X, and separates the overlap budget D/M from the finite arithmetic sampling budget. Working at a height cutoff alone or computing a huge CRT period is unnecessary.
