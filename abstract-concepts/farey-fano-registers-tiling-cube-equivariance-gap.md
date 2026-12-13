# Six bits are not six flip directions: the Fano–tiling equivariance gap

**Source.** The [Farey odd-link atlas card](farey-odd-link-parity-two-fano-registers.md) gives a split obstruction space U ⊕ U* for U = F₂³, with the natural GL(U) action. The order-five fixed-spine tournament chart has six free chords, hence can index all the same addresses after choosing bases. Can the flip graph keep that symmetry?

**No at six coordinates.** Every automorphism of the 6-cube is a translation followed by a permutation of its six coordinates: after moving the image of zero back to zero, the six neighbors determine the remaining vertices by their distances to zero and those neighbors. Its order is therefore 2⁶·6!, with no factor seven. A seven-cycle in GL(U) acts nontrivially on the Farey register, so no reindexing of the 64 tilings makes that rotation preserve individual flips. This is already a failure for a cyclic subgroup, not just for the full projective group.

**One Fano plane supplies seven positions, but the natural module does not split.** Take even binary subsets of the seven nonzero vectors of U. Summing the vectors in a subset gives a surjection σ onto U (any nonzero x is the sum of two distinct nonzero vectors). Its dimension-three kernel consists of the evaluations of linear functionals on the seven vectors: every nonzero functional picks a four-point affine plane whose vector sum is zero, and dimensions agree. Thus the kernel is U*. If a GL(U)-equivariant linear section existed, the lift of x≠0 would be fixed by its stabilizer, whose point orbits have sizes one and six. The only nonempty even invariant subset is the complement of {x}; it sums to x. But the symmetric difference of the forced lifts of two distinct nonzero x,y is {x,y}, not the complement of {x+y}. So this tempting six-bit realization is a **nonsplit extension**, unlike the two Farey registers.

There is a useful limit to that failure. Restrict to a seven-cycle g. In a labeling by consecutive powers of g, the binary cyclic code of even words does split: t⁷−1 factors as (t−1)(t³+t+1)(t³+t²+1) over F₂, so the two degree-three registers are recovered by the Chinese remainder map. That models the single rotation, not all projective relabelings.

**Full symmetry with two Fano boards.** Evaluate the U* coordinate on all seven nonzero vectors of U and the U coordinate on all seven nonzero covectors. The resulting length-14 binary code is equivariant for the coordinate permutations and records each register separately. The weight of a nonzero pure word is 4, and of a mixed word is 8. This is an explicit encoding, not a map of Farey matching graphs to tournament flip graphs or an extension of the fixed-host Erdős result. Its sharpness under linear permutation reads is proved below.


## Sharp coordinate budgets: seven for addresses, fourteen for linear reads

In fact **seven** is enough to keep all projective symmetry if addition need not be kept. Let P be the seven nonzero vectors of U, and for λ≠0 let A be the four points with λ=1, B the three nonzero points with λ=0. Send the pair (x,λ) to the even subset in this table:

| Condition | Even subset of P |
|---|---|
| x=0, λ=0 | empty |
| x≠0, λ=0 | P minus {x} |
| x=0, λ≠0 | A |
| x≠0, λ≠0, λ(x)=0 | B minus {x} |
| x≠0, λ≠0, λ(x)=1 | B union {x} |

The map is visibly equivariant. The two-point output recovers x as the sum and B as the third point on the line; the four-point outputs from x=0 sum to zero and those from λ(x)=1 sum to x, so that case also recovers B and λ. The six-point cases recover the omitted point. Thus this is an equivariant bijection onto the 64 even subsets (checked independently on all 168 group elements and 64 inputs). The cube obstruction above proves optimality at seven for equivariant address encodings. It does not preserve addition: even for two pure vector words, the symmetric difference of their six-point outputs is a two-point word rather than a six-point word. Nor does it preserve single flips: the even half has no single-bit edges.

By contrast **fourteen is necessary** for a linear injective read with symmetry acting by coordinate permutations. For such a map, a coordinate in an orbit with stabilizer H is an H-invariant linear functional on U ⊕ U*. If the orbit size is not divisible by seven, then (because |G|=168) H contains an element of order seven. That element has no nonzero fixed vector or covector: for example its minimal polynomial on U is one of the irreducible cubics above. Thus those coordinates give zero. Below 14 positions there can be at most one useful orbit, of length seven, and its stabilizer has order 24. It cannot fix both a nonzero vector and a nonzero covector. Indeed each separate stabilizer has order 24, and the point stabilizer permutes the nonzero covectors in orbits of sizes three and four, according to their value at that point. So the coordinate vanishes on at least one entire summand, and every translate does too. Two seven-coordinate blocks as above attain the bound. This proves optimality for linear reads with positions permuted by the group, not for other kinds of action on coordinates.

## A connected optimal-width chart: the radius-three ball

There is also a nonlinear encoding with connected single-flip geometry. Take all subsets of size at most three of the seven nonzero vectors of U. For an address (v,f) in U × U*, use:

- (0,0): the empty set;
- (v,0), v ≠ 0: the singleton {v};
- (0,f), f ≠ 0: the three nonzero points of ker f;
- v,f ≠ 0 and f(v)=0: the other two nonzero points of ker f, with v removed;
- f(v)=1: the other three points of the affine plane f=1, with v removed.

All rules are equivariant. A two-set uniquely recovers its line and the missing point. A noncollinear triple is a basis, so determines the unique f taking value one on it, and its sum is the missing fourth point. This distinguishes it from the collinear triples used for the pure covectors. The resulting 64 addresses occupy exactly the radius-three Hamming ball in Q₇. Exhaustive replay checked all 64 inputs against all 168 invertible linear maps of U (10,752 action tests). The no-sevenfold-symmetry argument above proves width seven is minimal even allowing arbitrary cube automorphisms.

The even-set encoder above has no single-flip edges. The radius-three chart instead inherits a connected single-flip graph with 154 edges: every nonempty subset connects to each of its one-element deletions. This supplies a projectively equivariant flip graph on addresses, not a claim that the edges lift to Farey matching moves.

Atlas inputs: the [two Farey registers](farey-odd-link-parity-two-fano-registers.md) give the five group orbits; [matrix halves](../concepts/marked-binary-matrix-halves/README.md) separates coordinates from preserved operations; [Golay centroids](../concepts/golay-affine-centroids/README.md) motivates keeping the full support orbit, not just its cardinality.

### Why no fully symmetric translation move can be a single flip

The [even-set and XOR card](farey-fano-seven-addresses-fourteen-linear-coordinates.md) compares relabeling and addition. Let W = U ⊕ U*, and let S be any nonempty GL(U)-invariant set of nonzero increments. No injective assignment of W to any binary cube, even nonlinear and not assumed equivariant, sends every move x → x+s (s in S) to one coordinate flip.

For distinct s,t, the four vertices x, x+s, x+s+t, x+t are distinct. Their image is a four-cycle in the cube and opposite edges flip the same coordinate. Thus the coordinate used by s is constant along every other move and along s itself by reversal. In the component generated by S each s uses one fixed coordinate, different from the other coordinates used at the origin. A nonempty subset of S summing to zero would close a walk while flipping each of those distinct coordinates once. Hence S must be linearly independent. But it contains an orbit of at least seven elements in the six-dimensional W. The connected chart above keeps projective symmetry but necessarily loses translation invariance of its moves. This does not rule out matching moves admissible at only some addresses.
