# Self-embeddings of the optimal Rule 30 tower

For the [optimal t+5 rigid codec](optimal-rigid-tower-all-orders.md) with a frozen rotating bank, **every infinite limit has proper induced self-embeddings**, but it has a proper **cofinite** induced self-embedding if and only if its four outer crop bits are eventually periodic. In particular rigidity here is not the same as excluding proper induced copies. This is a theorem about the optimized codec, not the bare physical fold's embedding problem.

Let B be the fourteen bank vertices and let the transitive complement have order type omega, starting at u. Color each complement vertex by the unordered pair of bank vertices it beats. The first color is also a pair: at order fifteen u has outdegree two, and all the other prefix vertices are bank vertices.

Every induced self-embedding sends B into itself because infinite indegree is retained under an induced embedding. Finiteness makes this a bijection π of B; no outside vertex can then map into B. On the complement the embedding is therefore a strictly increasing map φ of the chronological indices. The exact condition is that π is an automorphism of the induced bank tournament and c(φ(i))=π(c(i)), where c is the pair color. Conversely these conditions preserve all pairs of vertices, so they suffice.

For a proper embedding, take π to be the identity. Fix the initial prefix through the last appearance of every color that occurs finitely often. Each following color occurs infinitely often. Choose a later same-color occurrence for the first remaining vertex, skipping at least one site, then greedily continue. This is a proper induced embedding for every history.

If the embedding is proper and cofinite, its increasing map must eventually have the form i↦i+d with d>0. Iterating the color equation through the (finite) order of π shows that the pair colors are eventually periodic. Conversely if pair colors are eventually periodic, fix B and all complement vertices before the periodic tail, then shift that tail by a period. This gives a proper cofinite induced copy.

Finally color periodicity is equivalent to eventual periodicity of the four-bit payload. The phase determining mandatory and forbidden bank vertices is periodic. When decoding a color, the only extra state needed to find its associated local payload index is the preceding pair of rightmost crop bits, since the four allowed left pairs and the possible right pairs are determined by those two old bits. Thus one direction follows from passing an ultimately periodic color sequence through a finite-state decoder (include phase in its state); the reverse direction follows from the same finite dependence in the encoder. This does not claim that every seed's outer bits are ultimately periodic.

## Finite-support tapes and the exact single-seed shift

Every finite-support initial tape has a proper cofinite induced copy in this codec. For a nonzero finite tape with leftmost initial 1 at L and rightmost at R, follow coordinates l_j(t)=x(t,L−t+j) and r_j(t)=x(t,R+t−j), taking j<0 to be identically zero. The updates are
```
l_j(t+1) = l_(j−2)(t) XOR (l_(j−1)(t) OR l_j(t)),
r_j(t+1) = r_j(t) XOR (r_(j−1)(t) OR r_(j−2)(t)).
```
The j=0 coordinates are constantly one. For j>0, all lower coordinates form an eventually periodic driver with period dividing 2^(j−1) by induction. Over one driver period, the action on the current bit is a map of a two-element set, so in at most one driver period it reaches a cycle of length one or two. The joint register up through level j thus enters a period dividing 2^j by time 2^j−1. The four crop-edge bits only use j up through M=max(0,1−L,1+R), so they inherit that period bound; negative indices contribute fixed zeros. The zero tape is immediate. With the bank phase, an eventual period dividing lcm(14,2^M) is sufficient for a cofinite copy.

For the single seed at the origin the left pair is always (1,1) once time is positive, the far-right bit is 1, and the next-to-right bit toggles every time. Under the lexicographic encoder in the [optimal codec](optimal-rigid-tower-all-orders.md), this is the eighth payload of the eight locally permitted payloads: left pair (1,1) is last and far-right bit 1 is last. Number bank vertices 0 through 13 by creation order. The late pair-color cycle is therefore
```
{0,9},{1,9},{2,9},{3,9},{4,9},{5,9},{6,9},
{7,9},{8,7},{9,7},{10,7},{11,7},{12,7},{13,8}.
```
Among the fourteen phase positions, phase 13 is uniquely the one whose color intersects the color at exactly one other phase (phase 8). Any induced cofinite self-copy gives an eventual shift and permutes the bank labels, so must preserve this intersection graph on phases. It follows that the shift is a positive multiple of 14. Conversely every positive multiple of 14 works by fixing u and translating the late tail by that amount. Thus the smallest eventual displacement is exactly **14**, even allowing automorphisms of the bank. This is a property of this codec, not a statement of period 14 for the physical center column.

## Typical infinite tapes have no proper cofinite copy

Fix the complete initial right half, including coordinate zero. From time 1 onward the sequence of *left outer pairs* is a bijective encoding of the initial negative half. For time t, the two new leftmost inputs are at −2t and −2t+1. The inner left output at −t+1 is the bit at −2t+1 XOR a function of already supplied inputs; the outer output at −t is the bit at −2t XOR a function of the other inputs, including the one just supplied. This is the iterated left permutivity of Rule 30, since the leftmost initial input follows the unique light-cone path always using the left slot. Previous crop histories cannot read either new bit. Therefore every left-pair word has one and only one realization once the right half is fixed, by solving inner then outer at each step.

For a fair independent tape the left pairs are consequently independent uniform pairs, even conditional on the initial right half. An ultimately periodic word has probability zero, so almost surely the rigid optimal codec has proper self-embeddings but none with cofinite image. The same conclusion holds for independent input bits with all biases bounded between epsilon and 1−epsilon: conditional on the older inputs every specified pair has probability at most (1−epsilon)^2, and there are countably many ultimately periodic words.

In the full product topology, the cofinite-copy tapes are **dense but meager**. Finite-support tapes give density. For any fixed eventual period and preperiod, the condition on the four-bit boundary word is closed. It has empty interior because a fresh far-left pair beyond any prescribed finite initial window can violate that period. Take the countable union over preperiods and periods. This generic aperiodicity is an outer-edge statement; it does not resolve the Rule 30 center column.
