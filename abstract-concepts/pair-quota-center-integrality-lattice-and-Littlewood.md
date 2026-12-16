# Pair-quota centers: three non-equivalent tests

[Proof, formula and replay](https://github.com/eliottcassidy2000/math/blob/daf136bfcd0a533c6c38df2a6156e974f3dc45c8/research/gilbreath-pair-quota-newton-lattice-and-littlewood-center.md).

The carrier consists of labelled arithmetic pairs {a+dj,a+dj+g}; select one site in each. The fractional center gives each site mass 1/2. Retain the first r binomial moments.

- Ambient integrality: in characteristic two, the doubled generating polynomial has order 2^v₂(g)+2^v₂(d)(2^v₂(n)−1) at one. It must exceed r.
- Complete quota lattice: the swap columns are triangularly equivalent to the ordinary binomial columns, with diagonal g d^(k−1). The center is in this affine lattice exactly when 2^v₂(n)>r.
- Distinct realization: the sign choice for each label is a coefficient ±1 of a length-n polynomial. It must vanish to order r at one. By the [primary length classification](https://arxiv.org/abs/1912.03491), degree six works at 48 pairs but fails at 56, where both weaker tests pass.

The smallest repair-slab counterexample in [the named-slabs theorem](https://github.com/eliottcassidy2000/math/blob/0729b65cb6d9d8c6ecef2e30ca34ac67bdd0408f/research/gilbreath-newton-saturation-with-named-slab-quotas.md) lives between the first two tests. The 56-pair example lives between the last two. Arbitrary integer combinations pass the lattice test but cannot substitute for distinct slot choices.
