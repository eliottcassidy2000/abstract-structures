# Two-sided Pascal source sensitivity

**Carrier.** One source in a fixed integer absolute-difference chamber, with output at a dyadic depth n−1. Hold comparison signs fixed, including tie conventions. Work in half-prime coordinates so shifting the original prime by 4 shifts its source by 2.

**Read.** The coefficient mod 4 is the unsigned Pascal coefficient plus a correction from negative gates. A gate contributes exactly when both the forward path count from the selected source and the backward path count from the apex are odd. Thus one reads the **intersection** of two Lucas cones, not the entire backward cone used for a [full-value fold ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/37212876001f7d35327ccdfaada389443fe759ff/abstract-concepts/gilbreath-dyadic-mod-four-odd-fold-sierpinski-ledger.md). At dyadic depth one also adds a single bit for the midpoint source.

**Exact size.** For interior source j, the intersection has 2n−n/2^v₂(j)−2 candidate gates. Split the intermediate layer parameter by parity. Odd layers in the auxiliary sum contribute n uniformly because their two upper bit masks complement each other. Even layers recurse on even j and vanish at odd j. Total incidence across all interior sources is 4(n−1)(n−2)/3. This counts candidate signs, not independent bits or queries proven necessary.

**Verified transfer.** [Proof and prime examples](https://github.com/eliottcassidy2000/math/blob/3a2beabd2b49488066452a3b63fbad9dab39c956/research/littlewood-gilbreath-one-site-two-cone-mod-eight.md) show two depth-seven actual consecutive-prime windows with the same comparison signs and pointwise mod-four marks, differing by one offset of four, yet with apices 1 and 5. The changed site is not central, and the unsigned Pascal coefficient would miss the change mod 8. The same document verifies two chamber-crossing cases separately.

**Limit.** This is a local derivative in a fixed chamber. It neither predicts whether actual adjacency lets a given source move nor bounds the prime-2 wall. Chamber-crossing changes use the full nonlinear fold ledger instead.
