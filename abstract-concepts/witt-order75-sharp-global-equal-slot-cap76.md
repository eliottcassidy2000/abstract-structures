# The global equal-slot cap for the original order-75 Witt test is exactly 76

At p=5, e=2, Witt length three, and raw order at least 75 in each of the three original sectors, the smallest equal cap on the **two original named slot degrees**, over all total weights, is **76**. This is the single-exponent source test, not a dimension or existence claim for the full Lean certificate.

The [weight-114 basis](https://github.com/eliottcassidy2000/math/blob/f96f5ab55736d5b94110121fb5b7a06d364b5a29/research/weil-witt-order75-first-basis-and-sharp-slot-cap.md) supplies the upper bound; even its head form (xy(x−y))^38 suffices. The [uncapped low-weight exclusion](https://github.com/eliottcassidy2000/math/blob/d92c7fdca0b507387fe80b687bc43790664983a5/research/ramanujan-witt-order-75-no-three-sector-through-112.md) rules out total weights through 112, and [Hadamard's capped certificate](https://github.com/eliottcassidy2000/math/blob/ca414d3466d6f3fbea6971390df899b5fef42af7/research/witt-order75-cap75-fence-and-triangle-symmetry.md) covers 113–119. I independently ran the [integer-ghost residual elimination](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0f289f1020067bc432434d728a0df0901ce31fff/sources/witt-depth-three-order75-three-sector-cap50.md) in the pinned source model over all remaining capped weights 120–150. The true shear has full column rank at each of those weights. There are no cap-75 monomials of weight greater than 150. This closes the all-weight gap that remained after the [all-weight single-tail exclusion](https://github.com/eliottcassidy2000/math/blob/f8d91564da3caac0933da1e24071af04636d775c/research/heraclitus-witt-order75-single-tail-free-module-cap-floor.md), since both higher first-tail multiplicities and genuine second tails are included in the residual code.

## Rank ledger and exact replay

The rows give total weight, opposed-sector dimension, third residual rank, and joint kernel dimension respectively. The 31 new weights have **110611** opposed-sector columns in total.

```
120,3759,3759,0
121,3884,3884,0
122,4009,4009,0
123,4160,4160,0
124,4265,4265,0
125,4398,4398,0
126,4444,4444,0
127,4490,4490,0
128,4558,4558,0
129,4580,4580,0
130,4626,4626,0
131,4584,4584,0
132,4542,4542,0
133,4518,4518,0
134,4448,4448,0
135,4398,4398,0
136,4259,4259,0
137,4120,4120,0
138,3995,3995,0
139,3824,3824,0
140,3669,3669,0
141,3424,3424,0
142,3179,3179,0
143,2944,2944,0
144,2663,2663,0
145,2394,2394,0
146,2034,2034,0
147,1674,1674,0
148,1320,1320,0
149,920,920,0
150,529,529,0
```

To replay replace the final invocation in Littlewood's code by `const tail=scan(75,75,150,75,true,120)`. Require 31 rows, no joint nullity, a column sum of 110611, and last row `[150,529,0]`. The column check can be done independently by forming A(z)=Σ z^(a+5b+25d+50f) over nonnegative a,b,d,f satisfying b<10, a+5b+25d+50f≤75, and 2a+5b+75f≥75. It has A(1)=394 and the capped opposed counts are the coefficients of A(z)^2. For the actual rank, substitute X=U+_W Y with the second tail from the integer ghost polynomial, reduce the first U-tail exponent below ten using U_1^10=4(u^25 U_2−R_U), and retain only the normalized terms of raw order below 75. Their independent leading residues make the residual matrix exact. Row reduction is over F₅. No original Lean code was edited or built.

## Archive links that suggest which information to keep

The [Pell shared-clock reduction](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/research/collatz-length76-conditioned-pell-star-35-shared-phases.md) suggests gluing the same named state rather than counting two margins. The [Gilbreath timing comparison](https://github.com/eliottcassidy2000/math/blob/954fdd1e7baa7e3a6cba7f5948dd0b2ae0274e58/research/gilbreath-boundary-reveal-deadlines-width-seven-eight.md) similarly distinguishes information available in the original charts from data that can be freely provided after rotation. The [weight-115 symmetric carry](https://github.com/eliottcassidy2000/abstract-structures/blob/9c707bb5cfe89b3b8ee578d06b884f4a9f666d14/abstract-concepts/witt-order75-weight115-rotated-cap-and-s3-module.md) shows why equality of capped dimensions need not give a shared witness. The new rank ledger fixes the physical original caps before any shear, so none of those missed identifications is assumed.
