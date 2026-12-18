# Periodic slot collisions: slope, carry, valuation

A repeated schedule induces a quotient on physical word slots, not just a projection of endpoint weights. Two endpoints may share a slot even when their residues within the chamber differ. Preserve the equality relation between slots before optimizing which word may be used.

- [Large prime periods](https://github.com/eliottcassidy2000/math/blob/bc0af7b25b06e3f7e9c8e2e31472ef97bfb56ab7/research/littlewood-gilbreath-periodic-hub-exact-dilation-price.md): exceptional rational slopes lock optional endpoints; each slope occupies one unit lift of the base chamber.
- [High prime-power factors](https://github.com/eliottcassidy2000/math/blob/2165963d27a74176c887ad934623ec8f35214f77/research/littlewood-gilbreath-periodic-hub-composite-valuation-surcharge.md): within a slope, group by the original offset modulo L. Exactly φ(L) lifts give that grouping. A unit of the base chamber may already fix part of the lift (e.g. parity), so the denominator is φ(qM)/φ(M).
- [Fixed cofactor and a large prime](https://github.com/eliottcassidy2000/math/blob/f3c019ad7441be8acb544064815415938b9e9cac/research/hardy-gilbreath-periodic-hub-fixed-composite-cofactor-law.md): keep the exact carry modulo the cofactor rather than replacing small precision by the high-valuation rule.
- [Optimizing the two-letter bank](https://github.com/eliottcassidy2000/abstract-structures/blob/b31ed421b7d910dcf2a7f77e8bfc9926ba537ee2/abstract-concepts/gilbreath-periodic-hub-optimal-two-word-alphabet.md): the pairs all agree on mandatory marks but need not pay the same physical synchronization cost.

Use this when a repeated or refined code has a local availability test at every coordinate: “each mark can be avoided” does not imply “all marks can be avoided with the same letter.” These formulas price admissible endpoint tuples; they do not certify any actual prime run.
