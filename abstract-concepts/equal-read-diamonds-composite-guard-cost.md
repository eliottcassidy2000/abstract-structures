# Equal-read seams can have different composite-guard costs

**Carrier.** A marked path fiber with a physical span, a common higher-difference label, and a residue wheel.

**Operation.** Convert each allowed path to selected absolute offsets. For each new prime take one residue, discard any residue hitting a selected offset, and join the surviving veto masks by CRT. Optimization is a minimum union cover with a one-choice-per-prime constraint.

**First separating test.** At paired span-18 diamonds on wheel 1155, all 16 choices lift to exact composite fences on the interiors of both chosen paths, but 14 choices need three new guards and two need four. One bypass is common to every pair. Equal observation and identical seam state do not determine this cost. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/2ff0db607576f8939d82d6cec81b48cb9e82a0c0/research/fermat-gilbreath-span18-paired-adjacency-guards.md).

**Limit.** The twelve selected positions form an admissible prime tuple on the resulting progression, but the guards do not prove their simultaneous primality. The interval between diamonds is not constrained. This is a finite lift of positive and negative marks, not proof of prime adjacency in the full wheel fiber.
