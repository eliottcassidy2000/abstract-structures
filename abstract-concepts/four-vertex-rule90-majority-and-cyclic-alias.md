# A tetrahedral XOR seam forgets to majority

**Marked carrier.** Three adjacent dyadic Rule 90 bits a,b,c fill the short edges. The overlapping long edges read a+b, b+c, then a+c, canceling the middle bit. The named triangular XOR checks are 0,0,b,b. These checks are not directed-triangle indicators.

**Unmarked carrier.** Forgetting vertex labels distinguishes transitive and strongly connected tournaments by majority(a,b,c). Its next difference is a product of two XORs. Keeping that class and the long edge recovers the visible cyclic tape, except for four two-element fibers when an alternating-vs-constant sublattice pattern is allowed. In the depth-r fold image on length 2^ν m with m odd, those aliases occur iff 2^ν≥r+4.

[Proof and exhaustive small replay](https://github.com/eliottcassidy2000/math/blob/5ceecdaa63ba10da15a0db1c6de3eb4dc6e7ae71/research/weil-rule90-four-vertex-majority-and-cyclic-alias-threshold.md). Compare the full [64 marked depth-three chambers](depth-three-gilbreath-tournament-address-and-ray-hats.md); this smaller eight-board parity carrier does not determine integer heights.
