# Twisted projective cycle types over every quadratic binary field

The [F16 projective subset census](https://github.com/eliottcassidy2000/abstract-structures/blob/bee20fdc922602f497a8fcbe9da146d2be28f73a/cards/marked-ray-escape/frobenius-orbit-census.md) obtains four cycle types by enumeration. They follow from a uniform elementary count over F_(s²), s a power of two. The result extends the **projective subset question**, not the [five-phase isometry classification](https://github.com/eliottcassidy2000/math/blob/52b50d83ba163c3f7c6ac8aa76b6b85b732e7cd4/research/grassmann_five_phase_semilinear_rigidity_and_exact_six_phase_threshold_20261214.md): a moved orbit in a larger field is not automatically a five-phase alias.

Let Q=s², let G=PGL₂(F_Q), and let σ raise coordinates to the s-th power. For τ∈Gσ its square h is projective. If h is semisimple and nontrivial, let r be its eigenvalue ratio, up to inverse. Since τ centralizes h, h and its σ-conjugate are projectively conjugate; hence r^s is r or r^(-1). In particular r is in F_Q. A projective matrix nonsplit over F_Q would instead have r^Q=r^(-1), so in characteristic two r would be 1, contradiction. Thus a nontrivial semisimple h has two F_Q eigenpoints.

## Full cycle census without enumerating the group

- **h=1.** The involution τ fixes at least one point because Q+1 is odd. Move it to infinity and write τ(z)=a z^s+b. Squaring gives Norm(a)=1. A scaling makes a=1, since the norm-one elements are precisely the (s−1)-st powers. Then b+b^s=0; since the trace kernel is the image of z↦z^s+z, a translation makes b=0. Thus τ is conjugate to σ. Its type is 1^(s+1) 2^((Q−s)/2); the count is s(Q+1), either by the centralizer PGL₂(F_s) or by subtraction using the counts below.
- **h nontrivial unipotent.** Its unique eigenpoint is fixed by τ. Move it to infinity. The same affine normal form has a norm-one and a b^s+b≠0. For each a there are Q−s permitted b, as scaling reduces its kernel to the ordinary trace kernel. This gives (Q+1)(s+1)(Q−s) elements. Their type is one fixed point and Q/4 cycles of length four: τ² has no other fixed points.
- **h semisimple, τ fixes the two eigenpoints.** Move them to zero and infinity, so τ(z)=a z^s. For an odd d>1 dividing s−1, h has order d exactly when the norm a^(s+1) does. There are binom(Q+1,2)(s+1)φ(d) such τ. The two distinguished points are fixed. Every other τ-cycle has length d or 2d. Since τ^d is a semilinear involution with s+1 fixed points, there are (s−1)/d cycles of length d, and (Q−s)/(2d) cycles of length 2d.
- **h semisimple, τ exchanges the eigenpoints.** Now τ(z)=a/z^s. For odd d>1 dividing s+1, its square has order d exactly when a^(1−s) does. There are binom(Q+1,2)(s−1)φ(d) such τ. The two distinguished points form one 2-cycle. The other cycles are (s+1)/d of length d and (Q−s−2)/(2d) of length 2d, again reading the fixed count of τ^d. In both semisimple counts an arbitrary choice of order on the eigenpoint pair introduces no factor: the pair itself is unique.

Putting s=4 gives the four published coset counts 68, 1020, 1360, 1632. For any s, multiply (1+T^d) for every cycle, then average over the displayed counts to get the exact number of projective k-set orbits fixed by σ at every k, without enumerating either the subsets or the projective group.

## The first moved subset in larger fields already has size four

Let s=2^u and ε=1 for even u and 0 otherwise. Unordered four-set orbits are the anharmonic S₃-orbits on cross-ratios in F_Q minus {0,1}. Apart from the two roots of x²+x+1 (one S₃-orbit of size two), all such ratios have orbit size six: an anharmonic involution fixes only one point among {0,1,∞}. The total four-set orbit count is (Q+2)/6.

For the σ-fixed orbits average over the S₃ coset σ. The identity term fixes s−2 ratios. Each of the three involutions times σ is a semilinear involution with s+1 fixed projective points, exactly one in {0,1,∞}; so each contributes s ratios. Each of the two order-three terms can only fix the exceptional ratios (square the term), and fixes both of them exactly when ε=1. Thus the fixed-orbit count is (4s−2+4ε)/6, and σ exchanges exactly

    ((s−2)^2−4ε)/12

pairs of four-set orbits. For s=2 or 4 this is zero (consistent with the exceptional F16 census), while for every s≥8 it is positive; over F64 it is three. Every bank of size at most three is already one projective orbit, so four is minimal for all those larger fields. This does not put those fields into the separate five-phase exception.