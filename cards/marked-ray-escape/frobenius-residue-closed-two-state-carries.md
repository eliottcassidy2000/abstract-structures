# Check residue closure before expanding the carry state

Two independent stocks contribute a+c b at each radix-B position. If c divides B, fixing a target digit fixes the residue of every candidate carry output. When the stock bands overlap, use the whole interval. When they do not, project to the digit's residue lane first: the feasible carries are still one interval, with upper endpoint the reference maximum or one less.

This extends normal-basis-blind prime-degree size counting to every base field, including q=11 where holes and genuine carries coexist. It does not count witnesses or price edit paths. [Proof, constructive backtrack and 4,800 independent checks](https://github.com/eliottcassidy2000/math/blob/21037a4c62f398d2447fb217b072a67686f1b1f6/research/projective_blind_prime_degree_two_carries_all_fields_20261214.md).

**To reuse on a multiscale tournament ledger:** identify the actual atomic orbit stocks, then test whether the next block size is divisible by the gap between bands. A shared radix alone does not justify replacing a sparse set by its interval, and counts do not determine the cost of maintaining compatible named witnesses.