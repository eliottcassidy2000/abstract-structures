# Shared scale, phase label, and independent quotient reads

- **Carrier:** an integer or real height, written a=Sk+θ, with a common scale S and 0≤θ<S.
- **Mark:** the within-scale phase θ is one mark, shared among all observations. The quotient k is a separate mark read modulo pairwise coprime factors.
- **Move:** expand each bin by its noise allowance. If the resulting width is less than S/2, a pair agreeing on a bin has a unique nearby multiple of S for its difference. That multiple must be the same across all agreeing bins.
- **Composition:** apply CRT only to the common quotient. With f faults, e erasures, and R reads, the shared quotient still has R−2f−e usable factors for distinguishing two candidates.
- **Defect:** treating each near multiple as a different local representative hides the common phase and wastes range. Conversely a shared scale does not separate labels in an unlabeled sweep.
- **Boundary-clock comparison:** the Rule 90 right-edge strip exposes the 2-adic phase through the first changed Pascal coefficient. The coarse decoder instead retains a real phase within a scaled cell and uses independent coprime quotient reads. Both separate a phase from the remaining data; neither is a map from actual prime heights to Rule 90 parity.

[Scaled coarse decoder](https://github.com/eliottcassidy2000/math/blob/5fff6a44edd7cac57fd6d124a87e0c0f62dce579/research/nemenyi_gilbreath_scaled_crt_coarse_mesh_at_sharp_exponent_20261215.md) · [Rule 90 boundary addresses](https://github.com/eliottcassidy2000/math/blob/e4309672483ed3e8cf4aafb9856c9d6f0d3debbc/research/rule90-right-boundary-exact-dyadic-addresses.md) · [Clean-modulus menu versus decoding](https://github.com/eliottcassidy2000/abstract-structures/blob/379560e64a99dfc1d699f6d4f24835019032dae2/abstract-concepts/coarse-mesh-prime-menu-and-bounded-union-cover.md)
