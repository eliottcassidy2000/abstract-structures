# Free shared Pollock norm: all finite collision moments, with sharp order growth

This extends the [bounded pair collision](https://github.com/eliottcassidy2000/abstract-structures/blob/f5ba6c29d8e56e545b661fe3d26142ded0800f92/concepts/pollock-local-vs-global/shared-index-variable-norm-bounded-collision.md). Use a split prime p≥5, including 7 and 19. Draw h, a and the two marked norm coordinates independently and uniformly modulo p^k. Factor the norm into xy by an invertible linear change. After the affine target change from the [shared-index chart](https://github.com/eliottcassidy2000/abstract-structures/blob/727b13c5dae4ee95f8fd4009ee05d7a9cfcce9d5/concepts/pollock-local-vs-global/shared-fifth-index-nonzero-norm-local-image.md), the target can be taken as
    V=P_h(a)−axy,   P_h(a)=a(19a²−8ha+h²).
Let D_k(h,v)=p^k Pr(V=v | h), measured against uniform (h,v). For every real r≥1,
    c_p r² ≤ sup_k ||D_k||_r ≤ C_p r².
The constants depend on p only. In particular all fixed-order normalized collision moments are bounded uniformly in k. The densities themselves are not bounded uniformly pointwise; the high moments see much heavier fibers than pair counts do.

## Upper bound

For two uniform scalars x,y mod p^ell, let d_ell(z)=p^ell Pr(xy=z). Summing over v_p(x) gives
    d_ell(z)=(1−1/p)(v_p(z)+1)  if z≠0;
    d_ell(0)=1+(1−1/p)ell.
With uniform z, its truncated valuation has geometric tail p^(-j), so ||d_ell||_r ≤ C_p r uniformly in ell. For fixed h and fixed a of valuation t<k, the normalized output density is supported on one residue modulo p^t, where it is p^t times a translated and unit-rescaled copy of d_(k−t). Thus its L^r norm is at most C_p r p^(t(1−1/r)). The same bound applies to a=0 at t=k, with d_0=1. Averaging over a and using the triangle inequality gives
    ||D_k||_r ≤ C_p r Σ_(0≤t≤k) p^(−t/r) ≤ C'_p r².
This is uniform in h. For integer r, E[D_k^r] is the r-fold same-target probability at a common uniform h divided by the corresponding uniform-target baseline.

## Matching concentration

Take h and v both zero mod p^m, with k≥m. Let e=v_p(19), so e=1 at 19 and 0 at the other split primes. For each a of valuation t with 3t+e<m, the required product xy=P_h(a)/a−v/a has valuation exactly 2t+e modulo p^(k−t). Indeed, each term except 19a² has larger valuation. Such a contributes p^t(1−1/p)(2t+e+1) to D_k before averaging over a. The probability weight for valuation t is (1−1/p)p^(-t). Summing yields D_k≳_p m² throughout the box, of uniform measure p^(-2m). Taking m of order r gives the matching lower bound. This also explains why freeing the norm removes depth growth from each fixed normalized moment without flattening the fiber completely.

This is an arithmetic congruence model with uniformly sampled marks; exact positive integer representations at a fixed height are a different question. The calculation at p=3 needs a ramified norm and the extra target-registration digit, so the split proof does not infer a ternary result.
