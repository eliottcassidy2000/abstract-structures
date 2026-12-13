# Sparse inverse taps and the random-component density

**ID:** marked.sparse-inverse-component-density. **Scope:** a fixed finite-support, invertible causal mask in the cap-two aligned strip; no claim about prime contact sparsity.

- **Choose the inverse witness:** a missing output flag tests one entire inverse column. Once the input budget permits every singleton output, every raw read is mandatory. At width nine the inverse column has offsets 0,1,8,9. Compare [all-width marked contact inverse](gilbreath-four-vertex-all-width-contact-inverse.md) and [batch raw unions](gilbreath-batched-contact-read-union.md).
- **Change the observer, change the nullspace:** pair XORs leave a flip on each unanchored query component. If the mask has w taps, a component of size s costs at most sw input marks. Thus for k≥w, components need d=1+floor(k/w) slots. Random d-slot blocks achieve the lower-bound density 1−1/d up to a bounded repair: cluster separation makes inverse supports disjoint; only finitely many low-output-weight cluster shapes matter at fixed r,k.
- **The repair uses mask arithmetic:** the nearly full flip costs no bulk input for a Pascal mask, since F/(1+z) times (1+z^N) lives at the two endpoints. Treat small complements separately. A raw-read detector, fixed localization, and adaptive localization need not have the same budget. The sharp pair detection lower bound survives adaptivity; fixed localization substitutes twice the sparsity budget.

[Proof and finite replay](https://github.com/eliottcassidy2000/math/blob/4ce17de61db49d27fb6b13437898918dae8b068c/research/ramanujan_gilbreath_sparse_wall_pair_probe_density_20261213.md).
