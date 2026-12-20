# Mixed selector precision and the residue anchor

**Carrier:** finite free ambient module over a DVR, marked submodules A_i, marked leg quotient images C_i in the overlap cokernel, and individual extra depths s_i. **Operation:** take torsion *after* adding the scaled marked subgroups, not before. Separate single-leg checks miss cancellations.

**Exact special case:** slope lines O(1,b_i) in O⊕O/π^a. To kill torsion require max(s_i,s_j)≥(a−v(b_i−b_j))_+ on every pair. A least-depth leg is an anchor; set it to depth zero and take each other depth equal to its clipped valuation distance to that anchor. Ultrametricity proves feasibility and certifies a weighted optimum over anchors.

**Forgets:** the combinatorial allocation retains marked residue distances, not geometric descent or a global height. In the three distinct-slope example two individually torsion-free shallow legs together still produce a false overlap. [Proof and Lean scope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c7af8c3125185796a98554d1b2db7c4c3d44f4f/research/heraclitus-project11-selector-overlap-mixed-precision.md).
