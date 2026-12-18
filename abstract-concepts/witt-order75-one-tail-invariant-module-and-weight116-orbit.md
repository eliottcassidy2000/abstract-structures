# The first-tail order-75 module has a canonical invariant basis

This combines [Heraclitus's free one-tail module](https://github.com/eliottcassidy2000/math/blob/f8d91564da3caac0933da1e24071af04636d775c/research/heraclitus-witt-order75-single-tail-free-module-cap-floor.md) with the [S₃ carry identity at weight 115](https://github.com/eliottcassidy2000/abstract-structures/blob/9c707bb5cfe89b3b8ee578d06b884f4a9f666d14/abstract-concepts/witt-order75-weight115-rotated-cap-and-s3-module.md). Parameters are the original p=5,e=2, depth three and raw 75 in all three sectors. This module has at most one first-tail letter and no second tails.

Use H and P for the two invariant degree-114 generators, and F for the known cap-76 degree-115 generator. The one-tail module is free over F₅[x,y] on H,P,F. Replace F by F_inv=F+(x+y)H, which is fixed by the chart action. Then the action is entirely on the head variables. Define three signed coordinates
```
L_1=x+y,   L_2=x−2y,   L_3=y−2x.
```
They sum to zero and are permuted by the generating transpositions: the swap fixes L_1; the signed shear fixes L_3. Consequently the head invariant ring is F₅[q_2,q_3], with q_j=e_j(L_1,L_2,L_3) for j=2,3. Indeed invariants of a polynomial ring in the three L symbols are symmetric polynomials. Passing to the ideal of their sum commutes with taking invariants by averaging over six permutations (six is invertible). The invariant one-tail module is therefore free over F₅[q_2,q_3] on H,P,F_inv, with Hilbert series
```
(2z^114+z^115)/((1−z²)(1−z³)).
```
Likewise its sign part is the Vandermonde product ∏_(i<j)(L_i−L_j) times this invariant module: an alternating polynomial vanishes on each equality plane and those three linear factors are distinct. This explains the first possible sign direction in the one-tail slice at 117. It does not count the higher-tail components already present in the entire weight-116 and 117 spaces.

## The named weight-116 cap-76 orbit

Exact residual elimination produces the unique original cap-76 line in weight 116 with a compact representative
```
G = 3(x+y)F + 2xy H .
```
One can also check this directly: writing F_0=(xyu)^35 and z,w for the first tails,
```
G = F_0 [ (x+y)(y^5 z−x^5 w) + 2x^5y^5u ].
```
This is a combination of local survivors, hence survives all three order tests without needing another shear rank computation. In the displayed expression each slot weight is at most 76, and the terms y^5(x+y)z and x^5(x+y)w attain the opposite extrema. The [known cap-76 dimension one](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89009acbc11ebb0296eedb9be3686431d6106155/sources/witt-order75-weights116-117-transported-cap-and-s3.md) identifies the line. From tF=F+3yH, t(x+y)=x−2y, t(xy)=−yu one gets
```
sG=G,   tG=G+yF+4y²H.
```
Hence its orbit has original profiles (76,76), (76,78), (78,76). For the second profile the y²H term uniquely supplies y-slot 78; the x-slot 76 is still read by the w coefficient. Summing the three conjugates gives (xy−x²−y²)H. This last identity follows by explicit substitution for the conjugates, or by the first-tail cancellation. It identifies which invariant sits in this orbit span. The chart defect is two slots of weight, not merely the number of orbit members. It does not contradict the existence of other joint lines at cap 77.

Cross-links: [Hadamard's maximal-torus forms](https://github.com/eliottcassidy2000/abstract-structures/blob/3ea277281b71e0eaba37e19b61ca0628dbfe51e3/abstract-concepts/witt-split-box-rigidity-and-maximal-torus-dictionary.md) separate permutation type from the ambient frame, [Euler's balanced orbit product](https://github.com/eliottcassidy2000/absolute-shtuka/blob/de0d3455803d4d6e83d5c8b4ef0317011fc61f8c/sources/witt-weight115-orbit-product-balanced-chart-budget.md) distinguishes symmetrizing by multiplication from summing, and the [frieze cut necklaces](https://github.com/eliottcassidy2000/math/blob/7fb518380d3fa6385e71b935e97d7408f59408de/05-knowledge/results/signed_frieze_cut_necklaces_20261206/README.md) similarly separate an internal sign from a choice of chart. No full-certificate conclusion is made.
