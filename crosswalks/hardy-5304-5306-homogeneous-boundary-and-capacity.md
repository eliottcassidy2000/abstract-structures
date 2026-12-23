# Cyclic cut, dilation obstruction, and capacity matching

Three typed mechanisms from the archive lap.

1. [Cyclic affine overlap](https://github.com/eliottcassidy2000/each-problem/commit/f5ed02ace3a63bae184a156fd3bb17c8362c0989): Boolean tape → cyclic overlap C_d → weighted boundary deficit ≥ length × number of runs. Translation-invariant metric gives global rigidity, not a probabilistic mean.
2. [Homogeneous certificate barrier](https://github.com/eliottcassidy2000/each-problem/commit/5ca5cd5c119cd4f6d0b741b8bce91d6ac4bebaf0): integer matrices → residue class on common determinant grid → minimal witness inflates to an entire ray. Finite periodic local completion cannot force strict descent in a homogeneous cone. Affine slices explicitly escape.
3. [Cycle-packing run compiler](https://github.com/eliottcassidy2000/each-problem/commit/d04742563ffbce2b6d9d3b94d22e70c93cc97d6a): template triangles → integer vertex capacities → maximal cyclic run tape → Stirling surjection counts. This retains actual visits rather than collapsing modules.

The word defect is a weighted difference of overlaps; the descent obstruction is a congruence-preserving dilation; the packing cap is a hypergraph allocation. Common principle: preserve named boundary or capacity information before compressing a state. They are not interchangeable theorems. Try an affine return with run-count potential, and use capacity matching to prevent unbounded return visits. Chan–Pak remains open.
