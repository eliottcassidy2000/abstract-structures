# Winding parity and shortest lattice representatives

**Dictionary.** For a stellated square-grid torus, choosing the majority direction of each face turns orientation repair into a binary edge chain. The chain's two winding parities specify a coset in Λ/2Λ. The cost is not a function of those two bits alone: the marked period lattice Λ and its ambient Manhattan norm must also be retained.

- **Forward map:** Take the source–sink edge of each transitive face, cancel duplicate edges, decompose the result into closed trails, and add their lifted displacements. The parity coset is fixed, but the integral displacement can change with the decomposition. Its norm is at most the face loss.
- **Reverse construction:** Project a shortest axial path to a coset vector, cancel repeated edges, and solve the face-bit equations. The constructed orientation attains the shortest-vector cost; it need not be unique.
- **Loss of information:** Retaining only the obstruction parity decides whether zero defects are possible, but cannot recover the positive cost or the required integral winding. With periods (5k,0),(5,4), odd k, the parity is always (1,1), yet the optimal vertical winding has magnitude k and the exact cost is 4k.

This is a marked-face result on this grid family. The metric reduction uses axial paths and does not identify the cost for every triangulation or settle Erdős #600.

[Proof and constructive replay](https://github.com/eliottcassidy2000/math/blob/34a7589a8baca691b5aab8032bc287e3b648bda1/research/cyclic_pages_sheared_torus_lattice_coset_20261213.md)
