# Monotone wheel state for splicing full arms

Aliases: prefix residue-mask join, saturated multi-spike height fence.

Carrier: the last named arm, its cumulative translation modulo each wheel prime, and the union mask of all translated marks at each wheel. Operation: compose an adjacent shift at the identical arm, add the shift on every wheel, and OR in the next translated arm. A full mask is absorbing and invalid. Keep the exact shift height separately; a wheel state gives admission, not the height or primality of surviving paths.

Why keep the full mask? Two four-arm patterns below the true cutoff pass every three-arm subset yet fill wheels 79 and 97 once joined ([independent exact audit](https://github.com/eliottcassidy2000/math/blob/c0fbb44113be6fd055ad3d829f819822ccf975ab/research/erdos-gilbreath-saturated-three-spike-wheel-height.md)). The same state proves the exact four-arm max-gap minimum and the five-arm actual-prime exclusion through 8.5×10²⁴ ([proof and replay](https://github.com/eliottcassidy2000/math/blob/546680915f08667adde3358e8b49d53f70035cb6/research/heraclitus-gilbreath-saturated-three-spike-height-and-five-arm-fence.md)). The prime exclusion also needs a short-interval theorem; mask admission alone never proves consecutive-prime occurrence.

Next check: prune masks dominated at the same named arm and cumulative phases, retaining a mask subset with no larger maximum gap, and distinguish exact witness counting from existence before merging states.
