# The separated inverse banks are literal base-eight digit fractals

Start with the [six-versus-four inverse-branch construction](https://github.com/eliottcassidy2000/math/commit/b197038cb52f2c210e62c67cda80469054ff5b56). Its two zero-preimage sets have exact descriptions as the positive halves of
```
Σ_(j=0)^(k−1) 8^j D,
D = {−7,−3,−1,1,3,7}   for interlaced blocks,
D = {−7,−3,3,7}        for sorted blocks.
```
Here the summands have independent digits; no value is zero and none is represented twice. To prove the description, apply the inverse block at scale s=8^j to the positive smaller preimages: its branches are c s ± y with c the positive digits, and the negative halves give the remaining signed digits. The smaller absolute contribution is at most s−1. For uniqueness, the first differing digit from the top contributes a discrepancy at least 2·8^j, and all lower digits together can cancel at most 14(8^j−1)/7<2·8^j.

Dividing by 8^k and reflecting the positive bank produces empirical probability measures converging to the distribution of Σ_(i≥1) D_i/8^i for uniform independent digits in the corresponding D. Its characteristic function, in the convention E exp(iξX), is the product of
```
( cos(ξ/8^i)+cos(3ξ/8^i)+cos(7ξ/8^i) )/3
```
over i≥1 for the interlaced bank, and of just the last two cosines averaged for the sorted bank. Thus the finite counting contrast is accompanied by a precise limiting geometry.

The limiting supports have Hausdorff dimension log(6)/log(8) and log(4)/log(8), respectively. Here the first-generation intervals `(d+[−1,1])/8` have disjoint interiors; endpoint contact is harmless. At depth k the analogous intervals have length 2·8^(−k), with disjoint interiors, so any interval of length at most 8^(−k) intersects at most two interiors. Uniform cylinder mass |D|^(−k) then gives the dimension lower bound by the mass distribution principle; covering by all cylinders gives the upper bound. The same dimension holds without reflection by taking only positive first digits. This is a geometry of freely built driver words, not a claimed fractal law for the prime gap array.
