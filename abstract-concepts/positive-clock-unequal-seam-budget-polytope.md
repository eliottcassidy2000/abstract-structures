# Unequal positive-clock budgets are a simplex feasibility problem

**Carrier:** a positive time allocation among named ports, including unspent time. **Mark:** each observable seam remembers the subset of ports contributing to its time. **Read:** integrated logarithmic suppression of each subset sum, in units of π times the window.

**Exact move:** give each port a nonnegative mass q_j with total one. A named subset A can demand b_A exactly in the sense of a guaranteed lower budget iff b_A ≤ q(A) ≤ 1−b_A for one common q and every requested A. The first inequality charges the mean; the second charges the reflected mean. Sufficiency puts a whole chunk at a single port sampled with probabilities q. Any given subset then reads a Bernoulli chunk. Convolution composes budgets by adding their unnormalized charges.

**Failure of forgetting a seam:** on four ports the two half-budget pairs 12 and 13 allow a singleton to reach 1/2. Adding the half-budget pair 14 pins every singleton to 1/4. There is no justification for aligning separately optimal seams without carrying their common masses.

**Scope:** this is integrated capacity, not uniform attenuation on specific bands. Pointwise cancellation and frequency revivals require separate tests. Compare [coherence versus cost](../concepts/coherence-vs-cost/README.md) and the [simplex clock for all rays](artin-simplex-clock-all-rays-sharp-log-budget.md). [Proof and replay](https://github.com/eliottcassidy2000/math/blob/8e47d38e527a5759022d2cad7f0c023ce6a0382a/research/positive-artin-clock-three-port-sharp-log-budget.md).
