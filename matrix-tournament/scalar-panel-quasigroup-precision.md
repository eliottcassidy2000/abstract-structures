# Shared-address scalar panels: from safety to exact precision

| Marked input | What the contraction can see |
|---|---|
| Joint read uniform on an affine coset | Each normalized phase is zero or a deterministic unit. No denominator. |
| Every proper read safe, full read unsafe | The proper reads must actually be uniform and independent. Every fractional entry uses all the panels. |
| Minimum independent bank, one address per tuple of all but one panel | The hidden last read is a quasigroup. At two and three symbols this first bank is affine. At prime palettes of at least five symbols it need not be. |
| Larger bank containing a full uniform table | A signed binary cube can change every full-support coefficient without changing any proper marginal. |

Use (p^d) addresses and (r) scalar panels. In ramified units, the worst joint loss is (d(p-1)-r) at all (dge r) and also at the minimum (d=r-1) for (pge5). Below these ranks the tests force safety or cannot accommodate the required independence. The two constructions are different: above the minimum one can add a signed cube to a uniform table; at the minimum one must **trade** the cells of a binary subquasigroup to move no line sum. When the upper bound is positive, there is a single witness that attains it on *every* full-support frequency.

[Large-table result](https://github.com/eliottcassidy2000/math/commit/eec26bf750fb34aebce1fded0e61757e6a811ca8) · [Minimum-rank proof and exact top-moment criterion](https://github.com/eliottcassidy2000/math/commit/0643715e637c0111aa54ddd3048aec984ecd6f5d) · [Littlewood's independent Latin trade](https://github.com/eliottcassidy2000/math/commit/e16ff681d2d62a3f2d868893c666db8026a4f95e).

**Readout:** take a named full Fourier coefficient, center each factor by subtracting 1, and use the vanishing of all the proper Fourier terms. Each centered factor contributes one cyclotomic uniformizer. The denominator is the size of the address bank. Their difference gives the exact law, not the sum of losses from pairwise contractions.

**Where transfer stops:** the argument uses scalar panels on one common uniform address, not compositions with distinct hidden addresses, arbitrary vector-valued panels, or unmarked tournament classes. It supplies a local precision budget, not the uniform complex spectral certificate in the tensor preprint or an absolute-shtuka comparison.

**Next exact question:** with vector-valued panels, which minimal orthogonal arrays substitute for Latin hypercubes, and which minimal trades change the extremal ramified coefficient without expanding the bank?
