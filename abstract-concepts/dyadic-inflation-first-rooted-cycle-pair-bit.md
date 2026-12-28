# Dyadic transitive inflation: first available bit is a rooted two-cycle seam
Definition: transitive fiber sizes t_i=2^k u_i, t_i≥k+4. Compress actual Hamilton paths into directed base run words with occupancy weight r!S(t,r).
Preserved data: dyadic fiber sizes, repeated named labels, rooted internal blocks, exact exterior Hamilton-path complement.
Loss / sidecar: absolute Hamilton low bits vanish under uniform inflation; parity of the next bit needs *cycles through the same named vertex*, not only odd cycles or raw support.
Proof move: 2-adic baseline walk sum=1 (invert I+2A=J+skew on every subset). Expand odd-j Stirling corrections; swapping two inner return blocks kills higher repeat terms, leaving exactly one label with three visits. Two rooted cycles disjoint outside their common root and odd exterior Hamilton path give bit Σ_i u_i B_i mod2 at 2^(k+3).
Typed links: [disjoint pack onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [shared endpoint](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [small-fiber bit](https://github.com/eliottcassidy2000/math/commit/c3f4c3a32a69de3b8e3f2bb806a4f7dcf8c7e5f5), [Paley mod4 flip flatness](https://github.com/eliottcassidy2000/math/commit/ed7f84ba6d17190af1e37b301633643a9df4d729). Absolute count fence distinct from signed edge sensitivity.
Next test: second bit in general base; the triangular equal-fiber example is special.
Source proof: https://github.com/eliottcassidy2000/math/commit/17f5d4aacd00cd5d1a76ae9d5655f41971fe9675
