# Cap-three Gilbreath: exact even-sheet terminal language

Extend the [odd-sheet classification](https://github.com/eliottcassidy2000/abstract-structures/blob/7f0c715564e5788bc3ca5cdc7d8c1ddc23a6db37/abstract-concepts/gilbreath-cap-three-parity-split-and-linear-hole-family.md), and specialize the [all-append suffix register](https://github.com/eliottcassidy2000/math/blob/68885ada5caec7696b3d2fa96718cb59787829b3/research/weil-gilbreath-bounded-cap-all-append-suffix-register.md) to a certificate with no dynamic-programming table.

Let the old word a be hole-free: a_i <= 1 + sum_{j>i} a_j, with 0<=a_i<=3. Start b_0=x and b_{i+1}=|b_i-a_i|. On the even passing sheet b_L=0, a site has negative new slack **if and only if** its terminal suffix of heights is one of these eight families. Every 0+ is a nonempty run, independently chosen.

| First height | Exact terminal suffix |
|---|---|
| 3 | 3 1 0+ ; 3 0+ 1 0+ |
| 4 | 4 1 1 0+ ; 4 1 0+ 1 0+ |
| 5 | 5 2 1 0+ ; 5 2 0+ 1 0+ |
| 6 | 6 3 1 0+ ; 6 3 0+ 1 0+ |

Each matching site has slack -1. The two families beginning at 6 always have a second match one site later; these are the only two-site failures. For deciding existence rather than identifying all sites, only the first six families are necessary.

Proof. Write B=b_i and let W be the sum of later heights. Failure means W<=B-2. If B>=7 then b_(i+1)>=B-3>=4 and b_(i+2)>=B-6>=1 (neither the first step nor the second can be past the terminal zero), so W>=2B-9>=B-2. Equality in the last inequality occurs at B=7, where the budget could be met only by the path 7 -> 4 -> 1 -> 0 ... and hence the old word ends in 3,3,1,0*, forbidden by its second 3. For B>7 the inequality is strict. Thus B=7 is also impossible. For B=0 or 1 the budget is negative; for B=2 all later heights would have to be zero, leaving the old word with rightmost nonzero 2. In fact the B=7 cutoff does not require checking any earlier sites.

For B=3 the budget is 1. No later positive height leaves the old word with rightmost nonzero 3; one isolated 1 gives exactly the two displayed types. For B=4 the next height is 1 or 2 within budget (it is at least B-3). A 2 would have to be the last positive height, violating the old rightmost-nonzero condition. An isolated 1 with no further positive height would force old suffix 3,1,0*, also forbidden. So the next 1 must be followed by one more 1. For B=5 the next height is 2 or 3, and a 3 would leave rightmost old nonzero 3. Following 2, one further 1 is required to avoid an old rightmost 2. For B=6 the next height is at least 3, but 4 cannot step directly to zero, and 5 exceeds budget. Following 3, one further 1 is required to avoid an old rightmost 3. Conversely, the later mass of every displayed suffix is B-2, so each gives slack -1 directly. Positive first heights are nonincreasing until the fold first enters [0,3], never rising above 3 thereafter. Within a matched suffix the only possible additional match is exactly the 3 after a 6; enumerating earlier matches is unnecessary because each of them would itself need to be one of the displayed forms.

Exact replay through every hole-free old word of length at most 9: {"n":504895,"bad":88986,"doubles":9696}. The finite replay corroborates the proof, not the actual-prime conjecture. For a prime application, look for consecutive-prime constraints on the old driver suffixes (2,1,0^*) and (3,0^*,1,1,0^*) that generate the two low matches; those terminal drivers are successive fold heights, not consecutive prime gaps. Checking primality of selected top sites alone is insufficient, as shown by the [fixed-span penultimate twin alias](https://github.com/eliottcassidy2000/math/blob/771291aa934d6f88af59d90e97c96261578d7fac/research/gilbreath-minimum-width-all-prime-fixed-span-pinned-prefix-alias.md).

Archive transfers:
- [March: exact vs. log-space Burnside](https://github.com/eliottcassidy2000/math/blob/c2fef1f57ee7acb4800547336eabe82d32f73c6a/04-computation/log_speedups_s91h.py): replacing totals by bounded summaries works only if the integer threshold survives; here the retained information is the whole marked terminal pattern, not only a numeric log or average.
- [June: one-far versus two-far boundary limits](https://github.com/eliottcassidy2000/math/blob/ee47f33d55cbc7b72349413da5f72af19ff579af/07-reflections/the-far-element-limit-is-a-boundary-function.md): one defect may be diagnosed in isolation, but neighboring contacts can couple. Here the coupling is exactly the 6-to-3 transition, not an asymptotic or a claim about runner coverage.
- [November: parity-conditioned tournament divisor](https://github.com/eliottcassidy2000/math/blob/f55fc066ec01a2cbd2e1cbb0b1187bb629cb0cb9/session197/orbit-wildcard/PARITY_PRIMES.md): select the parity sheet before compressing. Our terminal-zero language does not transfer unchanged to terminal one; this is not a tournament divisibility claim.
