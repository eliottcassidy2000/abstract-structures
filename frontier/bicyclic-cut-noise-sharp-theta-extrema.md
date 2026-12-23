# Sharp noise extrema on connected odd bicyclic free graphs

Fix odd n≥5 and any connected simple free-arc graph H with n vertices and n+1 edges. For cyclic-triangle parity of a tournament with all other arcs frozen, consider the uniform noise parameter where the absolute Walsh mass equals one.

**The least threshold is realized exactly by the diamond (two triangles sharing an edge) with any trees attached. The greatest is realized exactly by a bridgeless theta with its three paths as equal as possible.** In particular neither extremum belongs to the cactus family. Trees attached to the diamond can change the exact cut supports but not their size distribution.

The odd connected rank is n−1 and every cut is in the Walsh support. Write t=(1−ρ)/(1+ρ). Fourier orthogonality of the cut and cycle spaces gives
```
absolute mass = 2^(-(n−1)/2) (1+ρ)^(n+1)/4 · [1+t^w1+t^w2+t^w3],
```
where w1,w2,w3 are the three nonzero cycle-space weights. Indeed the indicator of the cut space is one quarter of the character sum over the two-dimensional cycle space; summing the independent edge coordinates gives the stated product. The mass is strictly increasing for 0<ρ<1, so the pointwise order on the weight sum reverses the order on thresholds.

For the smallest threshold, each sorted weight list dominates (3,3,4) coordinatewise. Every nonzero cycle-space word has weight ≥3. At most two can have weight 3, since the symmetric difference of two odd supports is even. Equality forces the two triangles to share an edge and hence form the diamond. Additional edges must be bridges since this subgraph already contributes cycle rank two.

For the greatest threshold, the sum of the three weights is twice the number of nonbridges: at every nonbridge the evaluation map from the cycle space to F₂ is nonzero, so exactly two words use that edge. The sum is at most 2(n+1). For 0<t<1, increasing any weight strictly decreases the sum, and transferring one unit from a larger to a smaller weight when they differ by at least two decreases it by strict convexity. Therefore the minimum sum occurs at the balanced triple of total 2(n+1). It is attained by a bridgeless theta, whose three weights are its three pairwise path sums. Conversely, a connected bridgeless simple graph of cycle rank two has either one degree-four vertex (two cycles meeting there) or two degree-three vertices (a theta); this follows by suppressing vertices of degree two, counting total excess degree two, and excluding any bridge. In the first case its weights are a,b,a+b with a,b≥3 and cannot be balanced. In the theta case balanced weights are equivalent to balanced path lengths.

At n=5 the two competing lists are (3,3,4) for the diamond with one bridge, and (4,4,4) for K₂,₃. Two triangles meeting at a vertex instead have (3,3,6), strictly between the extrema.

Archive joins: [Bass cut/cycle split](https://github.com/eliottcassidy2000/math/commit/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b) supplies the dual code; [Petersen seam cut layers](https://github.com/eliottcassidy2000/math/commit/49ec24d07758e64f2db54532ddbe2311f15b6e90) emphasize when a named overlap changes weights; [two-incidence cactus classification](https://github.com/eliottcassidy2000/math/commit/399220a4ccf19cb2d0c59678dc8a986a50fe4110) treats a theta as an essential-cover obstruction, while here a balanced theta is the noise extremizer. The cactus noise transfer is in [the preceding proof](https://github.com/eliottcassidy2000/math/commit/7eaa83024d6736ff56f72bf628987ab9c05de7f1).
