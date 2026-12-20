# Disjoint cut witnesses give an adaptive fault budget

[Gilbreath row-161 instance](https://github.com/eliottcassidy2000/math/blob/5a73d0fa2b8f6f511f4583960aee5822bc60ea20/research/littlewood-gilbreath-two-million-adaptive-any-interval-faults.md). This is an observer lemma, not a statement about arithmetic continuation.

Suppose k reference checks, when all truly passing, force the target outcome. Suppose there are b·k bad witnesses and any one allowed measurement differs from its reference value on at most b of these witnesses. Against t silent corruptions and e marked erasures, with reference checks repeatable, the exact adaptive budget is (k+1)t+k+e.

**Upper.** Query each of the k checks until it has t+1 passing answers, ignoring erasures and stopping unsuccessfully at t+1 total failures across all checks. No accepting branch encounters more than k(t+1) passes and t failures. No rejecting branch can have reached all k thresholds.

**Lower.** Erase e initial measurements. Give k(t+1)−1 truthful reference answers. The number of witness distinctions is at most b[k(t+1)−1], so one witness differs from that transcript at most t times. Follow that witness for the next t replies. It used at most t lies to mimic the prefix, while the reference uses at most t lies to mimic the suffix. This is an indistinguishable transcript within (k+1)t+k+e−1 attempts. The lower bound works without rereads and works for exact-valued responses if the same incidence bound holds.

**Interval model.** Let each witness displace the prefix-sum function on its own disjoint set of cut positions. An interval has two endpoints, hence b=2. The row-161 example has four such witnesses and two clean checks, giving 3t+e+2. Higher-order obstructions can matter only if the selected comparison bank no longer forces the actual row; the witness bound itself only uses the named tapes.
