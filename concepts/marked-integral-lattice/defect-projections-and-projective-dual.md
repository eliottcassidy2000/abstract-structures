# Projection defect reads the marked dual lattice

- **Object:** a full lattice M between π^kL and L over a DVR, with L marked.
- **Operation and observation:** apply a named primitive row s. The exponent of s(M) records how much of the first lattice defect survives projection. A simultaneous change M→GM and s→sG⁻¹ preserves the projected ideal.
- **What is lost:** the Smith profile omits the relative position of the kernel. Even a shear fixing all addresses through depth j can change a fixed row's result from k to j.
- **Exact repair:** all projective row directions modulo π^k reconstruct the dual and thus M. With unrestricted Smith lengths, no fixed bank can omit a direction. With known cyclic quotient length, the same row returns the common projective prefix and the optimal adaptive budget is (q^n−1)/(q−1)−1+(k−1)(q^(n−1)−1).
- **Next test:** locate where the released proof uses the exact kernel correction rather than its scalar inequality. Fixed-place equivariance is not compatibility across primes. The polynomial Witt carry and the linear lattice shear are not identified.

[Proof, replay, and typed Lean crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e09585d857ea5d0a737773f8ca7ef20953034920/notes/projective-defect-probe-and-release-type-trace.md). See also [residue-tree precision](../residue-tree-precision/README.md) and the related [rank-two Kummer field-probe model](https://github.com/eliottcassidy2000/math/commit/d67785074753cca87cfecc5df07b84889108b725).
