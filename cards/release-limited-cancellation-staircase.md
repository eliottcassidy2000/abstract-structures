# Release-limited cancellation staircase

**Carrier.** A nonnegative integer guard excess e, with fold update e′=max(2b−e, e−2b−1) and delivered counter-mass b. Start after a spike, at e=2d. Supply at depth j is bounded by cⱼ and total supply by C.

**Operation.** Spend as early as allowed but never past floor(e/2). This attains the pointwise lower envelope max(0,2d−j−2 min(C,Σᵢ≤ⱼ cᵢ)), making the same path optimal for all nonnegative depth costs. Think of the area of a Ferrers staircase cut by an allowed release schedule.

**Preserves.** Exact smallest possible prefix mass under caps, and a converse lower bound on supply when observed mass is small. **Forgets.** Whether the real system can realize the attaining schedule. This is not the fixed-impact energy identity and does not assume isolated spikes.

**Test.** Allowing d units immediately erases all future excess; delaying the same d units leaves the mandatory countdown visible until they arrive. [Proof and Gilbreath scope](https://github.com/eliottcassidy2000/math/blob/ae01ff468f2097ccdf4ff974df4a625885bef9cb/research/heraclitus_gilbreath_half_guard_sharp_cancellation_budget_20261216.md).
