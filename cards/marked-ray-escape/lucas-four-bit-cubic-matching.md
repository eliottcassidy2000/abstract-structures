# Four low bits: four cubic marks are enough for exact paired toll

Use the [balanced completion identity and three-bit law](https://github.com/eliottcassidy2000/math/blob/54028212c24a62295a1c58a2b8fada81020d2b52/research/gilbreath_cycle_three_bit_exact_tetrahedral_defect_20261214.md). For four balanced Hamming coordinates (weights may be unequal), the **entire median-to-matching deficit** is determined by the four cubic Walsh coordinates
```
 S_i = Σ_v ∏_{j≠i} x_j(v), i=1,…,4.
```
No quadratic or quartic statistics are needed *for that deficit*. The four cubics do not in general collapse to one; their joint signed linear forms specify the exact residual sites.

## Cancel opposite words without spending any deficit

For an even list of words in any invariant binary word metric ℓ, the deficit edge cost is c(x,y)=ℓ(x XOR complement(y)); for weighted Hamming this is the total bit weight minus the usual distance. An opposite pair u, complement(u) has cost zero. If they are paired with x,y respectively, replace those two edges by the zero-cost opposite edge and pair x with y. By the triangle inequality in ℓ,
```
 c(x,y)=ℓ((x XOR complement(u)) XOR (y XOR u))
       ≤c(x,u)+c(y,complement(u)).
```
So some optimum simultaneously cancels **all** available opposite pairs. This argument also works with any even collection of distinct named sites carrying repeated words, and does not assume a cut budget can add overlapping pairs.

## Cubics determine the entire remaining instance

With n(x) the multiplicity of sign word x in {−1,1}⁴, odd Walsh inversion and balance give
```
 D(x) = n(x)−n(−x) = (1/8) Σ_i S_i ∏_{j≠i} x_j.
```
After the free cancellations, retain exactly max(0,D(x)) sites of type x. The exact deficit is minimum perfect matching on those types, charging a pair by the total weight of its equal bits. Equivalently solve an integer capacitated matching with at most eight positive types, including loops consuming two copies. The original cycle price is the known median bill minus this deficit. No original quadratic or quartic counts survive. At four bits the cubic sign map is invertible: in flip bits it sends b to b+(Σb)·1 over F₂, an involution. Thus this residual model keeps a genuinely four-coordinate marked record.

For an unbalanced panel, minimize this deficit over the feasible balanced completions from the linked identity. Computing the feasible S vectors is finite: store four plus counts and the four sums while processing each named site, testing at most sixteen possible signs there. This is a fixed-width procedure, not a claim of practical efficiency for large widths. The opposite cancellation proof extends to every width; at width five, one must in general retain the quintic as well as the ten cubic moments. More generally it is exactly the odd Walsh sector beyond the singletons that determines the balanced residual.

## One shared witness, no common protected bit

An eight-site balanced four-bit panel consists of three copies of 0000, one copy each of 0111,1011,1101,1110, and one copy of 1111. Every three-bit projection has cubic sum 4. In each of those projections one bit must lose some median credit, no matter how the other two are protected. In the full panel, cancel one 0000↔1111. The two remaining 0000 words can pair with two weight-three words, and the other two weight-three words pair with each other. At equal weights the deficit is 1+1+2=4: the two zero words cannot cost less than 1 each against any partner, and pairing the other two weight-three words costs 2. If the zeros pair together they already cost 4 and the remaining pairs cost at least 2 each. This is a dyadic-length symbolic cycle panel with multiple nonzero cubic channels, not an actual prime sign claim.

The comparison with a four-vertex tournament is precise in what is retained: a paired XOR read kills complementary marks; a Walsh count on named third-order views keeps the residual multiplicities. This does not prove a growing Gilbreath collar or absolute shtuka.
