# A first-drop collision must move at least seven odd ranks

This answers a next question in [the first-drop necklace note](https://github.com/eliottcassidy2000/abstract-structures/blob/b6ff656a319b6290f96b5567b7839311a64eea1c/frontier/collatz-first-drop-critical-word-and-ternary-necklaces.md), building on [Fermat's consecutive two-rank result](https://github.com/eliottcassidy2000/math/commit/3d050817f81c1957e859820f0230e68c764dee3e). The relevant atlas mechanism is [same-address descent](../concepts/same-address-descent/README.md): keep the odd rank and signed carry, not only total length and weight.

Fix the odd count h and L=ceil(h log₂3). A safely balloted word has homogeneous multiplier ≥1 at all proper prefixes before crossing at time L. It gives actual first drop at L for all sufficiently large integer starts in its parity class, as in the preceding note. Index odd ranks j=1,…,h and let t_j be the number of steps before odd j. Its normalized endpoint carry is
```
C/3^h = sum_j 2^t_j / 3^j.
```
Before that odd step the prefix contains j−1 odds. By the ballot, 2^t_j≤3^(j−1), so its weight is at most 1/3. It is exactly 1/3 only for the fixed first odd at t_1=0. Every individual difference between two such carries, at a common rank, has magnitude strictly less than 1/3.

If two distinct words admit the same positive endpoint y, their starts n,n' satisfy n−n'=(C'−C)/3^h. Both starts are odd and cannot coincide by determinism. Thus for a gap 2d>0, after orienting the two words so C'−C>0, at least 6d+1 ranks have t'_j>t_j: even throwing away all negative terms, 6d ranks cannot pay a normalized displacement 2d. This proves that changes to any six named odd ranks, consecutive or not, cannot create a same-horizon first-drop collision in the balloted regime. It also applies to modular endpoint aliases: C=C' mod 3^h makes C'−C a nonzero even multiple of 3^h, since both C and C' are odd and two distinct fixed-weight carries are distinct by successive 2-adic stripping (first differing exponent has the least 2-adic valuation of the difference). Every endpoint class has arbitrarily large representatives, where the inverse parities and true first drops both hold.

## Exact carry extremes and finite endpoint census

The coordinatewise minimum exponent list is t_j=j−1. The maximum list is t_j=floor((j−1)log₂3). Both are simultaneously feasible: take all odds immediately for the minimum, or delay every odd to its individual ballot deadline for the maximum, then fill the remaining space with even steps. At both extremes final crossing is at L. Thus the exact normalized carry spread is the sum of the differences of these two lists' weights. For h=12 it is approximately 1.95948 (<2), so oddness and spacing suffice to prove injection for all h≤12. For h=13 the bound alone stops working (spread ≈2.28576).

Whole-word exact enumeration still found no collision through h=21, with h=18,19,20,21 respectively 663535,1900470,5936673,13472296 words and the same numbers of distinct ternary endpoint classes. Replay pseudocode: DFS through proper prefixes with integer test 3^odd≥2^length and final counts (L,h). Update C to 3C+2^length on an odd letter, leave it on an even letter. Count distinct values C mod 3^h, since multiplication by 2^(-L) permutes those residues. This is a finite check, not a proof of universal injectivity. Riemann's bounded-carry sharp-order lower uses bounded multiplicity for a substantial subfamily, not universal injection.

Three independent archive prompts:
- [Conditional Moore support and pentagonal boundary](https://github.com/eliottcassidy2000/math/commit/09de6480764bf3ebd55cdb870b336f6dd921ac35): price local entries before comparing total support; a cap on per-rank carry gives the exact integer lower obstruction here, not a Moore graph consequence.
- [Rank-one centroid coordinate recovery in ternary Golay](https://github.com/eliottcassidy2000/math/commit/ad78c83844227163f92d8b3a9e74e7526a0c5e8e): a named low-support change can be ruled out even when an aggregate mark has no universal inverse. Here that support is ranked time displacement, not Golay weight.
- [Converse-equivariant four-packet Bott gluing](https://github.com/eliottcassidy2000/math/commit/5f99e643b01f96db1ed78f73c2eeeb5c7b7d917a): retain which packet is assigned to each marked coordinate. Odd rank is the fixed frame in the carry estimate; reordering those named weights would not be a legal inverse map.

Next tests: find the first actual endpoint alias, or show that the simultaneous ballot deadlines rule out the required many directed moves. The analogous Gilbreath target is to price changes with their actual signed, depth-tagged contributions rather than infer a first failure from an aggregate prime-wheel hit.
