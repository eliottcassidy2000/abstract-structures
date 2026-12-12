# Unique-witness matching and spoke hitting
**Carrier:** a family of proposed moves, each with a fixed set of existing witnesses; each witness draws capacity from a pair of old resources. The resources are marked, not interchangeable just because total capacities coincide.

**Exact composition law:** When every move has a unique witness and two resources at that witness, with the two resources on opposite sides, compatible moves are matchings. If the same move cannot appear in two witness fibers, the local matching optima add. Capacities do not have to be charged a second time at a different witness.

**Failure on forgetting multiplicity:** A double-witness move must consume the union, not choose its cheaper witness. If counts of moves with one or two witnesses are r₁,r₂, a minimum one-witness cover gives r₁≤ν, and the total resource budget gives r₁+2r₂≤B. More generally a set of old resources meeting every candidate gives a direct upper certificate.

**Hostile test:** Two cyclic progression recipes can have the same per-edge cap and explicit supported candidates while differing on whether their one-join budget is saturated. In the five-step obstruction every candidate uses one of the four nonexceptional right spoke types, no matter how translations are mixed. [Proof and replay](https://github.com/eliottcassidy2000/each-problem/blob/8135ebf5c6bd6028b9ab7277156367b6342a6d21/erdos-600/unique-witness-capacity.md).

**Nontransfer:** If new moves can jointly create previously nonexistent witnesses, the fixed witness model does not apply. Compare [ordered witness capacity](ordered-witness-capacity.md) for why an all-old-witness ceiling misses doubling via a new translated address. A Hall certificate is a proof about the specified repair model, not a proof of the unrestricted Erdős limit.
