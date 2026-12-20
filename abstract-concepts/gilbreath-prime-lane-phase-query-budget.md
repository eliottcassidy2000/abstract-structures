# Rank-phase query budget on actual Gilbreath parity lanes

The [Euler replay card](https://github.com/eliottcassidy2000/abstract-structures/blob/2309c9cf97bd3f899a2e28f17ca64c780a193ce7/abstract-concepts/gilbreath-terminal-bank-exact-replay-period.md) asks if an odd lane can be detected without reading the whole bank when the entrance rank is known. Here the data are actual consecutive primes, not a periodic realization. Let s_i be the mod-4 bit of the ith odd prime, with 3 at index zero. At clock length 2n, lane j has parity
```
(s_(i+j) XOR s_(i+j+n)) XOR (s_(i+j+n) XOR s_(i+j+2n))
 = s_(i+j) XOR s_(i+j+2n),   0 <= j < n.
```
A sample is the resulting n-bit mask from 3n consecutive odd primes. We give the reader either no rank information or only i mod n. The task is zero versus nonzero, not identifying the mask. One query reads a named lane parity.

**Noiseless worst-case feedback never helps at a fixed phase.** If zero and nonzero masks both occur, the all-zero path must hit the support of every nonzero admissible mask. Conversely a minimum hitting set can be read nonadaptively and solves the task. A phase containing only one output class needs no reads. This is a decision budget, unlike identifying the full set of bits; compare the [elliptic interval query model](https://github.com/eliottcassidy2000/abstract-structures/blob/14f9892b412dea40594d0e498ac175c1a1974507/concepts/exact-vs-noisy-traces/elliptic-tournament-interval-arc-query-budget.md).

**Prime-prefix computation.**
- n=4: all four phases already have a zero and every singleton by terminal prime 751. Thus every phase requires all four reads, and those witnesses persist in longer prefixes.
- n=8: the corresponding cutoff is 78,623. The eight phase cutoffs in order are 34519, 29077, 78623, 44927, 53069, 64513, 39043, 43319. Every phase requires all eight reads from there on.
- n=16: without the phase, zero and every singleton occur by terminal prime 1,602,311, so all 16 reads are necessary. Through 10,000,000, knowing the phase reduces the worst case to 13. Phases 0,1,2,6,7 have budget 13, phase 5 has budget 12, and phases 3,4,8,9,10,11,12,13,14,15 have no zero mask in this prefix and need zero reads. The phase-aware savings are finite-prefix statements only.

**Replay.** Sieve the primes, omit 2, and collect masks from all triples of n consecutive blocks through the stated bound. Enumerate the observed nonzero masks by phase. For n=16, initialize a Boolean array on masks with their observed nonzero supports and apply the subset OR transform: for each bit b, set F[X] to F[X] OR F[X without b] on X containing b. A set of omitted reads X is allowed exactly when F[X] is false. For phase 5 one maximum omitted set is {4,5,8,10}. For the unphased n=16 certificate the first terminal primes for singletons 0 through 15 are 438847,438833,438829,673447,800731,1602311,1602283,460301,460297,460289,26189,460247,460231,568289,490493,438853; the first zero ends at 490463. The cutoff claim is for this mask model and these named queries, not for a general proof of Gilbreath.

**Unconditional edge witnesses at every width, unphased.** [Shiu's strings of congruent primes](https://doi.org/10.1112/S0024610799007863) give a monochromatic mod-4 run of length at least 3n. An interior panel is zero. Take the panel starting at the opposite-color prime immediately before a maximal such run to get a singleton at j=0. End a panel at the opposite-color prime immediately following such a run to get the singleton at j=n−1. One can choose the run far from 2; both colors recur by Dirichlet. These two lanes are always mandatory for n>=2. The argument does not control their rank phases or produce interior singletons.
