# Repeated block means versus prime-pair drift

If a length-N prefix has period P, the mean on the first block equals the mean on its longest whole-period prefix, of length P floor(N/P). No pointwise approximation or probabilistic independence is used. Apply this to the half-gap XOR word: its mean is the frequency of switches between consecutive prime residues mod 4. The [Lemke Oliver–Soundararajan pair-bias conjecture](https://pmc.ncbi.nlm.nih.gov/articles/PMC4978288/#s1) predicts drift in that mean. Its error term, compared against the derivative of the drift between the two exact means, forces log(N/P)=O((log N)^(1/4)/log log N). Mere existence of the limiting mean would not do this.

This links the [right-edge height-five test](../../abstract-concepts/gilbreath-first-failure-terminal-mod-three-run.md) and dyadic parity reads to a precise arithmetic input. The bias hypothesis is open; an unconditional proof of the leading drift already suffices for ruling out any fixed power-law period. A finite dyadic witness at 2^22 is checked separately and unconditionally.

[Proof, scope, and replay](https://github.com/eliottcassidy2000/math/blob/5b16b2285e491bb144f79544a72868f9691a33ea/research/gilbreath_dyadic_blackout_and_consecutive_prime_bias_20261214.md)
