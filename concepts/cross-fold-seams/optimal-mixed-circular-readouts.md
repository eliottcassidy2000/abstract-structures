# Optimal mixed-wheel circular readout

[Proof](https://github.com/eliottcassidy2000/math/commit/30acd06324a46b6262391e72b122c1671dd3bcde). On every length n at least five, n−1 proper windows without singletons recover every route: n−2 ternary windows and one parity window. Prefix windows peel the extra coordinates; the five-coordinate core has a two-dimensional ternary kernel and the parity row reads its four projective directions once each. Both single-wheel endpoint graphs are disconnected, but their union is a tree. No bank of n−2 windows can work even over exact integer sums: a nonconstant potential on the endpoint components gives a physical signed collision with total zero.

General test for one parity repair: on the mod-3 kernel's dual, the selected coordinate forms must hit each nonzero projective direction an odd number of times. The nonorthogonality incidence matrix of ternary projective space is orthogonal over F2. This retains a precise difference between a route decoder and any prime-occurrence application.


[Long-only optimal version](https://github.com/eliottcassidy2000/math/commit/a294533c2c70fa33b442c53128a638e45a235863): every window can be required to have length n−1 or n−2. Read complements of singleton and adjacent-pair omissions, which lock components to alternate T,0 or X,T−X, where T is the total hidden lap. A free triple and free singleton realize the four projective directions; the last parity omission makes all four multiplicities odd. The joint endpoint-tree bound still applies.


[Exactly two parity reads](https://github.com/eliottcassidy2000/math/commit/c8671a73602bc831fd0cd85e574eddb90aa964a7): if all n−1 windows must be near-full, exactly widths 5 and 9 fail for n>=5. For most widths use a free triple and two singletons, anchoring the remaining span so its multiplicity of the total direction is 1 modulo 6. The two parity windows first expose one singleton and then apply the four-direction read to the remaining projective line. Two explicit layouts cover widths 10 and 11; exhaustive finite collision tests prove the two holes.


**Free masks, two fewer reads.** [Sharp site bound](https://github.com/eliottcassidy2000/math/commit/c7c961263fa47f9fc165d3a8cb35d9cf3f4f586e): with ternary rank d>=4 and d−2 parity reads, exactly d+4 sites are needed. For the lower bound collapse repeated ternary check columns by parity of each projective class; a projected signed zero-sum would give a physical collision by pairing the copies. The universal d reduction ends at the 13-point ternary projective plane, where the largest avoiding binary subspace has dimension four. Two rank-two blocks attain the bound. This is distinct from the interval-constrained layout.
