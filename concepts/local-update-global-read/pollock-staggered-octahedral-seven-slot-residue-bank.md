# Seven positive octahedral slots: a one-step stagger fills every residue, but not an interval

Use the [archived three-pair Pollock construction](https://github.com/eliottcassidy2000/math/blob/128297f1c74e3e7766466b14dd5a49d0d3f0dd00/05-knowledge/results/pollock_moore_solid_axes_20261209/README.md) and [coordinate-solid parity chart](./cubic-parity-companions-and-tournament-score-shells.md). The solid symmetry acts on the three offsets of reflected pairs. At one common center, permutations and sign changes preserve the norm and hence preserve the target. A minimal stagger breaks the coordinate-swap symmetry while keeping exact within-pair reflection. The result is absolute positive-integer arithmetic, but **not a proof of Pollock**.

Put O(x)=(2x³+x)/3. Let m≥5 with gcd(m,6)=1. Use three positive pairs centered at m−1,m,m+1 respectively, with offsets a,u,b, and add singleton O(m+j), 0≤j≤3. Then
```
N = 6O(m)+8m+O(m+j) + 4m(a²+u²+b²) + 4(b²−a²).
```
Indeed O(h+x)+O(h−x)=2O(h)+4hx², and the two outer center values add to 2O(m)+4m. No approximations are involved. The final term changes sign when the two exterior offsets are swapped; it is precisely the term erased by the equal-center “octahedral norm” projection.

Take (a,b)=(0,0) and both orderings of (t,t+1) for 0≤t<(m−1)/2. The differences b²−a² give 0 and ±1,±3,…,±(m−2). Since m is odd, these form a complete set modulo m. This is the least max(a,b) for a bank of offset differences with |a−b|≤1: radius R produces at most 2R+1 residues. With any single j it reaches every residue modulo m (4 is invertible), and the four j give the four parity classes modulo 4, since O(m+j)≡m+j mod 4. For comparison, if all three centers equal m, the three offsets contribute nothing modulo 4m: the same menu reaches at most four rather than 4m residue classes. Thus the small center stagger recovers every missing residue while keeping all six paired slots positive.

For each fixed residue modulo 4m, the selected outer offsets and j are uniquely determined. Vary u=0,…,m−1; this yields exactly m different totals in that residue, all from seven positive octahedral summands. Consequently the bank has exactly 4m² distinct actual integer targets, all of order m³. Independent enumeration checked 607,536 targets for 5≤m≤110, gcd(m,6)=1. It does **not** fill a consecutive interval: each labeled fiber retains the exact increment 4m u². The next proof obligation is a global height/coverage argument after varying the centers, not another residue check.

[Brady](https://arxiv.org/abs/1509.04316) proves all targets above exp(10^7) are sums of seven positive octahedral numbers. The finite region left by that result is not resolved by this bank. For Fermat numbers, a fixed binary modulus sees F_n=1 eventually (2^n≥ the modulus exponent). Thus a fixed-depth parity model alone does not distinguish the later rungs; a new unbounded arithmetic input would be necessary.

### Three archive transfers

- [Endpoint carry torsor](https://github.com/eliottcassidy2000/math/blob/6c326b221374a70a5444e1d4af1d5d012d94219f/01-canon/theorems/THM-2857-endpoint-galois-carry-torsor-and-phase-alignment-sidecar.md): a point-separating orbit suffices; here 0 and the two signs of consecutive-square differences supply exactly m residue witnesses without needing a larger alphabet.
- [Antihydra marked-ancestor barrier](https://github.com/eliottcassidy2000/math/blob/2a9a9c342e5940f0e50b97fba87a7cfb7a24de7b/05-knowledge/results/lca_ports_reverse_20261025/arithmetic/README.md): a symbolic itinerary need not give positive-integer realization. Here positive lifts are explicit, but a residue hit still does not certify a prescribed height.
- [Closing-tile dissection charge](https://github.com/eliottcassidy2000/math/blob/71cb222faec6dbd6a367b71d1832459fbcfc28e2/05-knowledge/results/closing_tile_polygon_dissections_and_metagraph_20261127/README.md): pairing cancels odd internal terms, leaving a marked boundary quantity. The two staggered centers leave the signed b²−a² term instead of erasing it.
