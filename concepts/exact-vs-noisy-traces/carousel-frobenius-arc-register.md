# Exact Frobenius masks versus noisy carousel reads

Read this beside [exact versus noisy trace](README.md), [Fermat/Bott clocks](../fermat-bott-clock/README.md) and [marked binary matrix halves](../marked-binary-matrix-halves/README.md).

**Object:** regular carousel on q=2m+1 labelled sites, A=P+...+P^m. **Move:** square over F2; each mask gives the parity of the predecessor under inverse modular doubling. **Survives:** R masks distinguish all m arc displacements exactly when 2^R>=m, decode s=-qM mod 2^R. **Repair:** for q=2^k+1 the full period is (w, complement(w)), w begins with 1; distance 2 per period, t repeated periods distance 2t. **Failure:** one wrong read at a single period cannot in general be corrected, and an adjacency fault before squaring is a different fault model.

[Source S143](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S143.md); [exact generalization and distance proof](https://github.com/eliottcassidy2000/each-problem/commit/16700dd6ea5b8318725b5b5c4fb2f8cad80c5463). Use this as a decoder in forced odd carousel matching, and distinguish actual map from scalar trace. No general A000568 or Fermat result.