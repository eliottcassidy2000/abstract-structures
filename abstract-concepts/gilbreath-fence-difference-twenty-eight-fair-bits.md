# The scalar fence difference contains 28 independent fair bits in distribution

Let Y=X61−X71 after removing the weight-three decision shift. From the [published integer Laurent coefficients](https://github.com/eliottcassidy2000/abstract-structures/blob/5d2c5024d3e1ad7a082de8076df97e1e3345e6e7/abstract-concepts/gilbreath-fence-smallest-scalar-difference-modulus.md), multiply the generating polynomial by t^43 to start at exponent zero. Then the exact factorization is

```
(t+1)^28 (t^2+t+1) (t^2+1)^2 R(t),
```

where every coefficient of the degree-26 R is strictly positive. After normalization, this gives the distributional decomposition Y = −43 + Bin(28,1/2) + U + 2 Bin(2,1/2) + Z, with independent terms, U uniform on {0,1,2}, and Z having weights R. The added shift from the hidden join is independent. The factors represent independent variables in law, not individual named swaps.

| Weight-two chart size | Factor at −1 | Primitive cubic factor | Primitive quartic factor |
|---:|---:|---:|---:|
| 10 | 2 | 0 | 0 |
| 18 | 0 | 0 | 0 |
| 24 | 24 | 1 | 2 |
| 4 | 2 | 0 | 0 |
| 3 | 0 | 0 | 0 |

The cubic and quartic roots give uniform readings modulo 3 and 4 separately, **not joint uniformity** of the two readings. Indeed the joint mod-(3,4) distance from uniform is the mod-12 distance, exactly 27041813021671114630913/405400167369039748792320, about 0.066704. Compare the mod-5 uniformity error, about 2.7734×10⁻⁷. The large fair-binomial factor suppresses modes according to their angle, not according to the numerical order of the modulus. This complements [the scalar module and decision classification](https://github.com/eliottcassidy2000/math/blob/8d45761f55a8a439b8f6c11154410edaef857daf/research/weil-gilbreath-fence-difference-blind-modules-and-decision-threshold.md).

The characteristic function satisfies
```
|E exp(iθY)| ≤ |cos(θ/2)|^28 |(1+2cos θ)/3| · |cos θ|^2 .
```
In particular the difference between the two shifted conditional laws is bounded in total variation by `sqrt(Σ_(k=1)^(m−1) sin²(2πk/m) |φ(2πk/m)|²)`, by Parseval and Cauchy–Schwarz.

## Integer replay

Divide the pinned list by the three monic factors, checking zero remainders; multiplicities in the table can likewise be read by interpolating each scalar weighted cofactor independently. The degree-26 remainder from the pinned list, in ascending order:
```
1176120,43140438,734595021,7731051525,56527971321,306315931049,1282611939489,4275929637785,11611714536969,26151611340405,49541732964539,79802198779843,110170970718483,131051329147779,134716390143859,119756826682395,91913941688899,60658801725513,34185132356196,16281929605252,6457019429744,2087532769728,533788374528,103263061248,14102221824,1202356224,47775744
```
For the mod-m check, accumulate the pinned coefficients by exponent residue. With resulting buckets H_j and T=ΣH_j, the uniformity error is Σ|mH_j−T|/(2mT). Shifts of the polynomial change neither the uniformity error nor the distinction between separate and joint uniformity. These statements concern finite composite fence repairs only.
