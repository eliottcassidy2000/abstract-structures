# Historical notes: triangle capacity saturation

[Concept index](../README.md). Original public notes preserved with their stated proof scopes.

## AS-C17 · saturation versus local capacity

| Card | Object and exact operation | Observable, loss or next test |
|---|---|---|
| AS-C17 · saturation versus local capacity | In #1033/#600 a triangle’s degree sum links to how many triangles its edges support; the book second moment counts overloaded edges at cap two. [Exact bridge](https://github.com/eliottcassidy2000/math/commit/203fbbe921ef5aae0e3ec9688469e90e455a1518). | Adding axes independently spends common pages twice; deletion can cost a positive fraction even near extremality. These are constraints for exact proofs, not solutions of the ratio limits. |

## 5. Astra #1033: a common exceptional vertex, not mismatched marginal bounds

[Astra #1033 proof guide](https://github.com/1337isnot1337/solved-conjectures/blob/4480a4d4a64d9e7940429b6200fd5cc80c02d958/results/erdos-1033-triangle-degree-sums/README.md) and [unequal-endpoint argument](https://github.com/1337isnot1337/solved-conjectures/blob/4480a4d4a64d9e7940429b6200fd5cc80c02d958/results/erdos-1033-triangle-degree-sums/unequal.md). The claimed sharp lower bound first regularizes a weighted counterexample and chooses an edge maximizing endpoint degree sum. Equal endpoints and unequal endpoints then follow different exclusion arguments. In the unequal case, two witness sets identify an exceptional vertex so its **same** degree gap must satisfy both the price and common-neighbor estimates; exact integer interval arithmetic excludes the residual range. Its README explicitly does not claim independent review or Lean verification. **Transfer:** treat the “same vertex/same packet” requirement as a named invariant and make the final range check reproducible. An analogous target in [our book bridge](https://github.com/eliottcassidy2000/math/commit/203fbbe921ef5aae0e3ec9688469e90e455a1518) is degree data and book data on the same triangle; a local overlap inequality does not give the global sparse ratio.
