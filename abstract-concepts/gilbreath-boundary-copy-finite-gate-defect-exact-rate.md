# A single boundary gate fault can halve the sharp cooling rate of a marked spike

Use the [period-three overlap result](https://github.com/eliottcassidy2000/abstract-structures/blob/1e27432ce87bc50c01c34925c28f119c8df72fb4/abstract-concepts/gilbreath-period-three-gate-arbitrary-lanes-sharp-cooling.md) and the [binary Pascal parity bank](https://github.com/eliottcassidy2000/abstract-structures/blob/04800ac01d822f92301bbbcbcbda9ab022711024/abstract-concepts/gilbreath-inverse-pascal-coordinate-fixed-adaptive-fault-budget.md). A spike at position 0, with binary tail, has an exact finite budget. For height h≥2, gate g at position 0 and neighboring binary height b,

    G_g(h,b)=h−g−(b XOR g).

Thus starting at cap M≥2, first cooling at position 0 is exactly the first time the cumulative gate weight plus neighboring mismatch weight reaches M−1. A tail equal to a one-site copy of the gate row attains the maximum possible survival on that boundary among all binary tails, not just periodic tails. A discrepancy with that copy never helps a spike.

## Exact exposure to a finitely perturbed odd period

Take the gate word (011) repeated, then flip initial bits at a finite set S ⊂ {0,...,P−1}, where P=2^k. At the left boundary the perturbation at double-step t is

    f(t)= XOR over j in S of 1[j is a binary submask of t mod P].

This follows from Pascal XOR, or by expanding (1+X)^t in F_2. So f is P-periodic. In the 3P-step joint period, each t mod P visits all three pristine phases, exactly once each. Where f=0, two of these contribute to cumulative gate weight; where f=1, one does. The exact weight per period is therefore 2P−wt(f). For a single flipped source j it is 2P−2^(k−popcount(j)). The spike with copied binary tail attains this exact loss until cooling. Finite-window use does not require infinite periodic prime data: the first T+1 actual input sites determine all of the first T boundary steps.

The asymptotic gate contribution to loss per step is at least 1/3 for every finite perturbation, and equals 1/3 **only** if the perturbation flips just the boundary input j=0. Indeed wt(f)=P iff f is constantly 1, and the subset-zeta transform over F_2 is invertible (order by submask inclusion, with unit diagonal). That particular flip changes the boundary clock from 011 repeated to 100 repeated, so the copied-tail example has limiting lifetime-to-height ratio 3 instead of 3/2. One flip at j>0 gives loss 2/3−2^(−popcount(j))/3, strictly faster than 1/3. The contrast matters because the gate itself, not a reported bit read by an external observer, is changed.

For arbitrary binary tails the extra loss is precisely the named mismatch count. The analogous calculation works for any pristine boundary gate trace of odd period d: if it has weight w, and f has period P, the new weight is wP+(d−2w)wt(f). This explains why phase averaging works for a finite Pascal defect against an odd clock; it does not license an independence assumption on actual prime parity. To use this at the prime-2 wall requires an independent certificate that the relevant right tail stays binary, and arithmetic control of the true gate and mismatch sequence. Neither is assumed for the infinite prime array.