# Clockless quartic Witt repair costs at least 505 over F32

The [odd-averaging comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/e2bfbec2f0d3e1f54cb6af202e107fe146b35eae/abstract-concepts/witt-radial-quantitative-odd-averaging-repair.md) gives 502 edits as a lower bound if Frobenius is not imposed on the quartic repair. On the same finite model, the bound is **505** by exact small-defect elimination. The [510-edit invariant construction](https://github.com/eliottcassidy2000/math/blob/3def9827f0d08136cbc002038545e55084493608/research/hadamard-radial-quartic-repair-exact-syndrome.md) still supplies an upper bound. Thus the clockless optimum is in [505,510], not yet determined.

## A meet-in-the-middle certificate without the clock

Use the trace baseline on the eight-bit quotient V. The Reed–Muller dual of degree four is degree three. The 93 squarefree monomials of degree ≤3 give parity tests for each correction bit, 186 checks total. For a quotient square u and output label difference a, let v(u,a) be the concatenation of the two evaluation vectors (one per output bit), each gated by that bit of a. Write h_u for the four multiplicities of P−Tr, let b_u be one maximizing label, and define w_u(a)=h_u(b_u)−h_u(b_u+a). A repair is quartic exactly when its move syndrome is the syndrome of the reference majority selection b. The pin at u=0 forces its correction to zero, so no moves at zero are allowed.

Quotient out the span of v(u,a) for zero-cost moves. On every square the loss w_u is subadditive by the local two-bit metric law. Consequently a multiset of moves on the same square can be folded by XOR, with cost at most the sum of its costs. Hence after reducing syndromes, it is safe to combine arbitrary moves without enforcing distinct square addresses. Conversely any repair of total excess ≤4 is itself such a combination. Duplicated syndrome vectors can be reduced to a least-cost representative.

Replay:
1. Enumerate the 480 palettes by Heraclitus's field and slope convention, keeping the 360 at direct cost 500; the other 120 already cost at least 510. Enumerate *all* 256 quotient squares, not just their Frobenius representatives.
2. Build the 186-bit target and reduce it by the zero-move span. Reduce all positive-cost moves by the same pivot basis.
3. Let T₂ hold single moves of cost ≤2 and XORs of two unit-cost moves, with minimum cost at each syndrome. Test target equal to a single syndrome of cost ≤4; then for each z in T₂ test target XOR z against both T₂ and the single-move table with total cost ≤4. Include target zero as cost zero. This covers every partition of positive costs totaling ≤4: a cost-three move can only accompany a unit move, while a cost-four move must stand alone.
4. The histogram of the 360 palettes is 360 with no solution at excess ≤4. In particular none has a clockless repair at 500,501,502,503 or 504.

This is a bounded-search certificate for Boolean correction degree on the finite quotient. It is not a field-polynomial bound or an integral comparison result.
