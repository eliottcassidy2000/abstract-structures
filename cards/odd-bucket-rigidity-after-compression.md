# Odd-bucket rigidity after compression

**Input.** An addressed overlap histogram is built from atoms of weights one and two. The exact (uncompressed) geometry permits only one odd nonzero bin size, namely one.

**Transport.** Every odd bin must be an isolated singleton, and no doubled atom may use that bin. If there are exactly two singletons, rounding them to a single doubled atom on either original slot preserves the allowed overlap-size test. Indeed any bin where the singletons separate has size one before rounding; the changes are just (1,1) to (0,2). For larger singleton sets the same rounding need not preserve bins.

**Example.** At the double-Gewirtz Moore edge, the stabilizer kernel has 81 compatible zero-defect singleton charts. Their addressed odd bins exclude every legal doubled attachment. This removes the integer rank-230 case while retaining the scope of both marks. [Pinned proof](https://github.com/eliottcassidy2000/math/commit/bdb8ba226738eb0e6856eb13cf4f0f01203f41b3).

**Separate analogy.** The [octavic pole-symbol calculation](https://github.com/eliottcassidy2000/absolute-shtuka/commit/81c643caaf2aceeeb409466297abf5aca950931c) shows that a valuation-only histogram can miss a genuine unit-residue lift obstruction. Both tests retain marks; graph bucket cardinalities do not imply arithmetic lifting, or conversely.
