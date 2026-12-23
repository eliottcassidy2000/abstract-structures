# Affine debt / offset compiler to coalesce marked charts

[Proof, source audit, and exact finite replay](https://github.com/eliottcassidy2000/math/blob/c55e1dd241dbd0fbadb10d6ce9675579181c9b6e/research/shannon-zrc-affine-coalescence-compiler-3-5-7.md).

**Type:** proved constructive cylinder extension theorem. For shortcut x→(m^e x+e)/2 with e the parity, m=3,5,7, the exact relative state m^vA=m^uB+z is controlled by one parity bit. First reduce |u−v| by using an odd offset; then use whichever of mz±1 has valuation >=2 to repair the signed offset at equal slope. Two explicit exceptional words close m=5,z=1 and m=7,z=3. Any finite affine family with slope ratios powers of m admits a common subcylinder of any initial binary cylinder on which all actual orbits coincide at one finite time. Odd modulus constraints survive by CRT. For 3x−1 use sign conjugacy. Countable family: comeager, not measure one, and not all integer parameters. Projection x=2y+1→y now has literal one-step-offset coalescence certificates on dense cylinders, not unconditional descent.

**Typed crosslinks:**
- [ZRC Paper 17](https://github.com/jackyreaps/zero-regiment-calculus/blob/main/collatz/17_STRICT_1D_ENFORCED_CLOSURE.md): replaces the ascending branch; this theorem instead supplies a genuine orbit-merge receipt where applicable.
- [Zeckendorf dyadic precision aliases](https://github.com/eliottcassidy2000/math/blob/main/research/zeckendorf-ferrers-dyadic-width-precision-carry-aliases.md): finite endpoint readout vs signed carry; here free suffix repairs rather than assumes equality.
- [Petersen seam named bridge weights](https://github.com/eliottcassidy2000/math/blob/main/research/paley-nine-petersen-seam-two-component-shape-law.md): named pair repair extends to many charts via stable equality.
- [Witt joint carry degree rank](https://github.com/eliottcassidy2000/math/blob/main/research/witt-joint-carry-degree-filtered-rank.md): simultaneous marked constraints vs independent marginals.
- [Gilbreath prime-three inverse-fold transfer](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-prime-three-inverse-folds-arbitrary-depth.md): free-seed extension vs fixed-seed coverage is a shared methodological distinction.

At depth 25 in the initial (1,2) relative state, 18,999,702 of 33,554,432 address words have merged; 94,589 live relative states. This is exact finite cylinder mass, not general Collatz convergence. Further target: show global first-hit for the integer address without changing its high bits, or prove more than category-level coalescence.