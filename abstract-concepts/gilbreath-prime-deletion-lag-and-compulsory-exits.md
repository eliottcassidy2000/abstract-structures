# The deletion lag turns prime-residue exits into compulsory omissions

Match a subsequence of the primes to the genuine mod-8 labels term by term. At a retained prime of genuine rank r the expected label is at rank r−d, where d is the number skipped. After any skip, if d≤K and r is the first different color after K equal genuine labels, r cannot be retained: every possible expected position still has the old color.

This turns the growing monochromatic-prime marker theorem into a lower bound c log log N on the number of omissions through rank N, when the first omission is early. For the exact finite wall problem, a deletion-state search finds no failure through 2,048 retained labels with at most 20 omissions, when prior walls are unit and the final link is a genuine successor. A 45-label witness with 21 omissions ends with two genuine links and height 5. This is not a real prime-wall counterexample: the deletion cost is the reason its history is ineligible.

[Proof and exhaustive replay](https://github.com/eliottcassidy2000/math/blob/76b92a426d70a54219fea5d39005f8b05ce13118/research/gilbreath_prime_deletion_cost_barrier_and_exact_minimum_21_20261214.md).
