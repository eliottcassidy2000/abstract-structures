# The fixed-histogram CRT reaches a power range after discarding rare rough moduli

The uniform exp(c k/log k) scale of the [carry-itinerary theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/3d254680178733dd3aa0e44e1a11e807347e3a24/abstract-concepts/narcissistic-digit-histogram-crt-fourier-itinerary.md) is sharp: the [repunit obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/778800a9a7dcb3ae51f7bc876ff23ebf89b529c4/abstract-concepts/narcissistic-fixed-digit-histogram-crt-sharp-uniform-scale.md) gives exceptional moduli. The same carry count now proves a **power-sized range for almost all rough moduli**, uniformly over all typical histograms and fixed suffixes. This is an averaged-modulus way around the obstruction, not a pointwise theorem or prime-weighted cancellation.

Fix b≥2, δ>0 and β>0. For dyadic scale M, restrict to moduli M≤m<2M all of whose prime factors are ≥M^β. There is an exceptional set of O_(b,β)(M^(1−β/2)) such moduli, depending on M but not on the histogram or suffix. Outside it, all fixed histograms containing at least δk zeros and δk ones, with arbitrary fixed suffix, satisfy

    Pr(N=a mod m) = (1+O(exp(−c k)))/m      for every a,

provided 2M ≤ exp(c' k), with c,c'>0 depending on b,δ,β. The result is for sufficiently large M, so m is automatically coprime to b(b−1).

## Proof: use a rational spacing grid before applying the swap bound

Write L=1+ceil(log_b(4M²)). With h a nonzero character, the adjacent-swap orbit is b^i times a nonzero rational x=h b^suffix_length(b−1)/m modulo 1. All reduced denominators are between M^β and 2M. Distinct fractions of denominator at most 2M are separated by at least 1/(4M²) when taken in the centered unit interval.

Call a position active when the centered representative has absolute value at least η=1/[2(b+1)]. The length-L carries z_i=b x_i−x_(i+1) uniquely determine the starting rational among all these denominators: two replays with the same carries would give starting separation strictly less than b^(−(L−1)). Only carries adjacent to an active position can be nonzero. Thus the number of rational starting phases seeing at most τL active positions is at most

    Σ_(t≤τL) binom(L,t)(b+2)^(2t)
       ≤ exp(L [H(τ)+2τ log(b+2)]),

where H is binary entropy in natural logarithms and τ∈(0,1/2). Choose τ so small that the last quantity is O(M^(β/2)). Mark as exceptional all integers m∈[M,2M) divisible by the reduced denominator of any of those phases in [M^β,2M). Each such denominator accounts for O(M^(1−β)) integers, proving the exceptional-count bound. This excludes every slow character of a good modulus, not just one particular starting frequency.

Now divide the k−1 possible swap positions into full blocks of length L. Every block of every nontrivial mode sees at least τL active positions, since multiplication by b keeps its reduced denominator and the modulus is good. If c' is sufficiently small, k−1≥2L and hence at least c'' k positions are active. Choose disjoint adjacent pairs on one parity and truncate as in the original swap proof; revealing the pairs still sees {0,1} with probability bounded below using the δk copies. Therefore each nontrivial Fourier coefficient is O(exp(−c_0 k)). Fourier inversion costs at most m in relative error, absorbed by making c' smaller than c_0. All constants are uniform in the histogram and suffix; the exceptional set was constructed on the rational grid before choosing either.

## Consequence for the two-radix pool

On a dyadic band of products m=u^a v^d with two distinct prime radices u,v≥M^β, the integer CRT statement now covers almost every modulus; k comparable to log X allows M to be a small fixed power of X. It does not allow all power bands or nonrough moduli. Even if every exceptional modulus produced as many prime hits as **integer** hits, each named condition n+1≡0 mod u^a, n+3≡0 mod v^d gives at most X/m+1 integers n≤X. There are at most two ordered prime-power assignments per m. Thus for M≤X the total discarded contribution, with the two customary log-prime weights, is O(X M^(−β/2) log² X). On every fixed positive power band this costs o(X/log² X), without any asymptotic for primes in progressions. The missing step is to turn typical-modulus **integer** mixing into a prime-weighted estimate on what remains; this note does not prove the Hardy–Littlewood triangle deficit.

The rational slow-phase count is analogous to the [Gilbreath split-frontier matching cost](https://github.com/eliottcassidy2000/abstract-structures/blob/3926be886a30ae1792bfda1a23f3bc727d70c895/abstract-concepts/gilbreath-ideal-moment-split-frontier-matching-loss.md), where a shared record screens many local aliases; [marked matching critical windows](https://github.com/eliottcassidy2000/math/blob/e8de425104edc21bbec2c6f085d81befee8afc5a/research/marked-matching-critical-window-poisson-three-cycles.md) illustrate why the exact number of bad configurations matters before averaging; and the [Roth two-axis monic comparison](https://github.com/eliottcassidy2000/math/blob/e8de425104edc21bbec2c6f085d81befee8afc5a/research/roth_monic_first_output_exact_two_axis_budget_20261215.md) separately illustrates retaining both named axes rather than testing them independently. These are proof-design parallels, not prime estimates.
