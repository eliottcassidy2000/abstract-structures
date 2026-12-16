# The pair-heavy four-world endpoint costs exactly 3t+2 in two batches

In the [equal-Hamming-matrix family](https://github.com/eliottcassidy2000/abstract-structures/blob/13374897c81270dbfdda60a9dcf790ea5ad114f9/abstract-concepts/four-world-equal-hamming-geometry-unbounded-read-gap.md), fix the endpoint with no flags shared by all three rivals. There is one private flag per rival and t distinct flags for each pair. The baseline is zero, and there may be t lies. We need only distinguish the baseline from the three alternatives. The exact optimum with **at most two batches** is **3t+2**, one below the fixed optimum. Unlike a [bound for a chosen opening](https://github.com/eliottcassidy2000/math/blob/8bb98bbe163fc9feee62af52935ea83b5dddda80/research/heraclitus_four_world_isometric_family_two_batch_opening_laws.md), the lower bound here treats every first batch. The unrestricted many-batch lower bound is separate.

## Lower bound by a first-reply adversary

Write (P_{ij}) for the t flags shared by rivals i,j and (D_i) for all (2t+1) flags distinguishing i from the baseline. Suppose the opening reads a set Q. A useful rule is: if the first reply's ones lie entirely in (D_i) and both baseline and i remain possible, then the last batch must read **every** remaining flag of (D_i). Indeed the errors already spent by the two worlds sum to (|Q\cap D_i|). To separate them after the opening, the remaining distance must exceed (2t-|Q\cap D_i|), exactly one below the total remaining inventory. It does not matter whether the reader also needs to distinguish other rivals.

If there is a pair i,j for which neither side has read all its (t+1) flags outside their shared group, reply one on the opening flags in (P_{ij}) and zero elsewhere. The baseline uses at most t lies; each rival i,j spends only its queried hits outside (P_{ij}), at most t. All first ones belong to both. Thus the last batch must read everything left in (D_i\cup D_j). Its complement among useful flags is just the third private flag, so the total is at least (3t+2).

The remaining openings have at least two private flags already read; otherwise a pair with both privates absent satisfies the preceding case. They also have at least two entire pair groups already read. If they have at most one, take that group (or any pair if none is full): both outside pair groups are incomplete, so neither side has exhausted its outside stock. If all three groups and at least two privates are read, the opening already costs (3t+2).

The only case left is two full groups, say (P_{AB},P_{AC}), and an incomplete (P_{BC}). Reply one precisely on (P_{AB}). The baseline has spent t lies, but B spends at most (t-1) lies on its opening hits in (P_{BC}) plus one on its private flag. Thus B survives and every unqueried flag in (D_B) is forced in the second batch. This includes all unread pair flags; at most one private flag was unread to begin with. Again at least (3t+2) flags are needed.

## Matching strategy

Read every pair flag, all (3t) in one batch. If the reply has more than t ones, the baseline is impossible. If it has fewer than t, every rival is impossible. At exactly t ones, a rival survives only when all reported ones occur in its two incident pair groups; at most two rivals survive. Read their private flags as the second batch. Each surviving rival and the baseline have already spent all t lies, so those clean bits decide. This costs at most (3t+2) for every first reply.

This sharp read budget is an abstract edge-sharing theorem, not a direct realization by prime flags or a prime-occurrence claim.
