# When dyadic dilation forces the entire Pascal optimizer to tensor

The [low-bit dilation certificate](https://github.com/eliottcassidy2000/math/blob/936bea0f37de3bb7326fe94fbcad367df8557a43/research/heraclitus-pascal-low-bit-dilation-certificates.md) preserves the best support value on many rays. At strict breakpoints it preserves the whole set of minimizers.

Write F(n,k) for marked coefficient budget k and put v=F(n,k). Assume
```
F(n,k−1)>v,     v < 2 ceil(n/(2k)).
```
For k=1, interpret the zero budget as having no marked input. Under every simultaneous dyadic dilation (n,k)→(2^m n,2^m k), every optimizer is the tensor of an original optimizer by the factors 1−x_i on the m added low bits. There is a bijection of normalized optimizers, over any field. Moreover the dilated budget is still a strict breakpoint; spending even one coefficient less cannot attain v.

## Proof

For a single doubling split by its lowest bit as a+x_low b. The two sheets each have length n, with outputs Z(a) and Z(a+b). At budget at most 2k the coefficient counts A,B obey A+B≤2k. If A≤k−1, the even sheet already needs more than v. If A=k, the even sheet needs at least v; equality in total forces Z(a+b)=0, so b=−a on the prefix by invertibility and A=B=k. If A>k, then B<k. A nonzero constant in b allows normalization of the difference of the two output sheets; that difference already needs more than v by the strict breakpoint. A zero constant in b makes both output-sheet inputs marked, each with budget at most 2k. The product bound gives total support at least 2 ceil(n/(2k))>v.

Thus on budget 2k only the pure tensor case can reach v, and tensoring gives it. The same reasoning at budget 2k−1 rules it out, since the tensor case requires A+B=2k. The second hypothesis is invariant under doubling because the ratio n/(2k) does not change. Induction proves the conclusion, including the optimizer bijection.

## Application: the nearly-twofold product-gap ray is rigid

Use [the family](https://github.com/eliottcassidy2000/math/blob/7ff8d99316d0e36c3d950055d2e484a5d91454e6/research/gilbreath-coordinate-product-gap-sharp-factor-two.md) n=2u²−u+1, k=2u−1 with u a power of two ≥2. There v=u+1 and the strict margin is 2 ceil(n/(2k))=u+2. At k−1=2u−2 split at high bit u²; the upper prefix has t=u²−u+1 sites. If an output has weight ≤u+1, its lower coefficient belt has at least u coefficients by the full-cube staircase (below u it needs ≥2u outputs). If the upper apex cancels, its coefficient belt has at most u−2 terms, and its transform is a difference of the sheets. The product bound forbids weight ≤u+1 because (u−2)(u+1)<t. If the upper apex does not cancel, its output alone needs at least ceil(t/(2u−2))≥2, besides at least u lower outputs. That also forbids u+1.

In particular 121 sites at budget 15 and every dilation have exactly the same normalized optimizer set, up to the forced new factors. Dilation keeps the nine-versus-sixteen product gap but introduces no new ways of achieving nine.

Archive parallels: [the plateau endpoint census](https://github.com/eliottcassidy2000/abstract-structures/blob/4c0ae6303f23f42a281e4d012a5dc20c7c03a57c/research/gilbreath-pascal-plateau-endpoint-exact-extremizer-census.md) finds free bits when the support bound is tight; the argument here instead forces each newly adjoined bit. [Parallel-divider covariance](https://github.com/eliottcassidy2000/abstract-structures/blob/21f58263583ec3d68338f37b62516b2e3a6dbc29/research/mondrian-parallel-divider-gcd-covariance.md) separates digit levels by their Fourier support, unlike this exact cancellation of a digit sheet. [Mondrian nested widths](https://github.com/eliottcassidy2000/abstract-structures/blob/2f0a3a016113faf1dd0d3ff14baa782daeff3509/research/mondrian-width-bank-complete-census-through-four-panels-two-strips.md) show why retaining all minimizing banks matters separately from retaining the value. This is local marked Pascal support, not consecutive-prime realization.
