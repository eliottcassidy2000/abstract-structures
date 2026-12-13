# Translated derivative supports as certificate constraints

- **Carrier:** a multilinear Boolean polynomial and an actual input word.
- **Mark:** deviations are centered at the actual input. A revealed coordinate has deviation zero.
- **Move:** translate the full polynomial once and put a hyperedge on each nonempty nonzero coefficient support. Hidden coordinates must form an independent set of this hypergraph. Minimum-size and minimum-weight certificates are its complementary hitting sets.
- **Locality:** for interval windows of length a, forbidden supports fit within a span of a sites, so the last a−1 omission flags suffice for optimization. The [length-two graph gate](https://github.com/eliottcassidy2000/math/commit/87ed1073b3288a07d8ffe88c252ad022b1172f80) is one special case. [Length three](https://github.com/eliottcassidy2000/math/commit/8ac86ee1c7c4d0515e7f8795a5dffc4d6b5ae132) requires ternary edges and has exact fair certificate density 885/1664 on long full paths.
- **Boundary:** this optimizes supplied certificates, not raw reading of an unknown word. The [marked-start sweep](gilbreath-lucas-band-marked-start-sweep.md) checks one partially disclosed word directly; neither proof supplies prime-specific cap hypotheses.
