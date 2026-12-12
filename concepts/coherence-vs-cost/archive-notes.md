# Historical notes: coherence vs cost

[Concept index](../README.md). Original public notes preserved with their stated proof scopes.

## 1. One global witness forces a local defect: the reassociation pentagon

[AscendNoosphere, *A Sharp Three-Quarter Test for Associativity*, §§1–2](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/QuarterLaw.tex#L151-L223). Fix one associativity failure (x,y,z). For every w, left cancellation makes the two end terms w((xy)z) and w(x(yz)) unequal. The four-edge path around the other side of the pentagon must therefore fail somewhere. Three of the failure sets are coordinate lines; the fourth is a pullback under a bijective translation. Their union covers the whole quasigroup. Each has size ≤nb if b is the worst fixed-pair failure fraction in that direction, so b≥1/4. Opposite multiplication exchanges the two outer directions. Equality in the bound forces a disjoint four-piece cover, which is why the overlap pattern matters. This counting part is directly rederived; the particular order-36 loop attaining the thresholds is a source construction, not an independently checked result here. **Transfer:** seek a fixed failed relation and a family of transported constraints whose union is forced, then measure how often two constraints can fail together. Arbitrary non-bijective transport loses the bound.
