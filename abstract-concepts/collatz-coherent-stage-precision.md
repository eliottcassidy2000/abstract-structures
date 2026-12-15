# Coherent stage precision, not matching marginals

[Source trace and exact transport proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0b5d64f951608fd7f7f4506ecc33c3784e164ccb/notes/fermat-collatz-coherent-stage-precision-20261215.md). Connect [same-address descent](../concepts/same-address-descent/README.md) and [residue-tree precision](../concepts/residue-tree-precision/README.md).

- **Carrier:** one fixed Collatz inverse word and one valid ternary target cylinder. Prefix lengths and odd counts retain both multiplier and offset.
- **Operation:** stage i modulo 3^n_i leaves e_i active digits after its forced prefix. Undo its marked affine map. Every active digit read is a truncation of one common source.
- **Loss test:** the joint read has max(e_i) free digits. A bank that samples the same marginals separately has sum(e_i) and need not be a transport even if its per-stage statistics are exact.
- **Scope:** the published Collatz density proof has actual integral maps and a separate Fourier estimate. The annotated rational-abc proof exposes a version of the joint vanishing input but does not replace it with this finite transport theorem. In the released project-zeros comparison, independent auxiliaries require a distinct justification before they can be read as a coherent arithmetic trajectory.
