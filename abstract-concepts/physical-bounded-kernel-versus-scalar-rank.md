# A bounded physical kernel is not the scalar rank

## Signed score coordinates
- **Object:** erased edge orbits under a named reversing involution; score differences are signed incidence columns. The actual collision vector is ternary because orientations are binary.
- **Exact test:** vertex-disjoint unbalanced cycles, no balanced cycles, at most one halfedge per component. A loose handcuff may have a real dependence with coefficient two on its bridge, but this is not a physical binary collision.
- **Result:** maximum erasable orbits m+floor(m/2) exceeds linear rank m. The [proof](https://github.com/eliottcassidy2000/math/commit/4a490d1eb14a2bef1d571e09452600fbedff78b4) and [independent maximal-bank count](https://github.com/eliottcassidy2000/each-problem/commit/3c11fd54cff5a396822e0b17e391a14befcd99df) retain the signed graph and the actual physical edges.
- **Loss boundary:** no Hamilton-count reconstruction claim; exact degree read only.

## Sparse divisor observations
- **Object:** finite Cayley–Delannoy prefix gcd; each prime has a distinct visible power depth. The literal read indices are bounded by K.
- **Exact test:** reading just the prime-power indices attains every valuation minimum. Testing n at the greatest visible p-power forces a read at its multiple. These maximal powers exceed sqrt(K) and cannot share one legal index.
- **Result:** asymptotically optimal read count π(K); ordinary binomial weight needs every prime power. For Cayley weight, n=2p^f forces a read of exact valuation f at each depth. [Proof](https://github.com/eliottcassidy2000/math/commit/0e2097240c5103d4cfd7bd5ba88e9f7d3c77a4b1).
- **Loss boundary:** gcd statistic only, not arbitrary computation of n or fast factoring.

## Rooted Hamilton inverse
- **Object:** rooted two-cover C and ordinary Hamilton count H of one fixed-hub tape grammar. Empty seams are charged by an actual bit-reversal debit.
- **Exact test:** canonical mask with both end bits set; C'−H'≥C−1 and H'≥3H. Each inverse chooses a named binary seam in C' and recovers the mask and t precisely.
- **Result:** every odd C is individually realizable from the root, yet 249,077/500,000 odd H≤10^6 are attained in this restricted grammar. [Proof and census](https://github.com/eliottcassidy2000/math/commit/f89358d4c65b29fbb1f4864204cb6f94b2803abe).
- **Loss boundary:** projecting away H or C loses the continuation obligations. Nontransitive or moving hubs need their own marked rules.

The common operation is to identify the original finite admissible coefficients or indices before taking a rational span or scalar statistic. Compare [marked integral lattice](../concepts/marked-integral-lattice/README.md), [residue precision](../concepts/residue-tree-precision/README.md), and the [common source bit budget](common-phase-and-original-source-address-budget.md). These are distinct exact maps, not one theorem identifying the objects.
