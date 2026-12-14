# The dyadic top-bit ambiguity has a subfield spectrum

Use the [exact dyadic commutator law](https://github.com/eliottcassidy2000/abstract-structures/commit/d5c88e8d8ed3c04eb34b4099f6a8f69583d27a92) for an irreducible symmetric anchor D of rank g and depth n≥2. Let F=F_2[D]=F_(2^g) and let Q_i be the reductions of all retained symmetric coordinates of the period matrix. The number of distinct coordinate tuples in the top-bit ambiguity is exactly

    2^(g−d),  where d is a divisor of g.

Indeed the kernel of B ↦ ([B,Q_i])_i is the subset of F commuting with every Q_i. It is a subfield: it contains F_2 and is closed under addition, multiplication, and inversion of nonzero elements. If its order is 2^d, rank-nullity gives the formula. In prime rank, the ambiguity is either absent or has exactly 2^(g−1) members, with no intermediate sizes.

Every divisor d occurs already for one symmetric Q. Identify the underlying F_2 vector space with F. Since the standard dot product is nondegenerate and multiplication by F is self-adjoint, its value on (x,y) has the form Tr_(F/F_2)(cxy) for c≠0: apply the functional at 1 and use trace nondegeneracy. Put K=F_(2^d). Choose x≠0 with Tr_(F/K)(cx²)≠0, which exists because the square map is bijective and the relative trace is nonzero. The subspace xK is nondegenerate for the dot product: on it the form is the K-to-F_2 trace with nonzero coefficient Tr_(F/K)(cx²). Let Q be the orthogonal projection onto xK. It is symmetric and commutes with K, since xK and its orthogonal complement are both K-linear. Conversely any field multiplier commuting with Q preserves xK, hence sends x into xK, and therefore belongs to K. This realizes exactly the prescribed kernel.

In the pure valuation-coordinate model, any such symmetric reduction lifts to a positive definite integer matrix after adding a sufficiently large even diagonal. The conclusion is for the linked finite matrix orbit, not an unlinked arithmetic tower or a global height bound.

## A rank-one repair without moving to a higher level

Alternatively keep the depth n fixed and add one more linked increment whose reduction is vv^T for any nonzero binary v. The top-bit comparison then also requires [B,vv^T]=0. This forces Bv to be in the one-dimensional image of vv^T. Over F_2 this implies either Bv=0 or Bv=v. Multiplication by a nonzero field element is invertible, as is multiplication by B−1 unless B=1. So B belongs to F_2 and no top-bit error remains. Any nonzero marked vector works; it need not have nonzero self-pairing. An integral rank-one positive semidefinite lift of the anchor is enough, because the unshifted valuation matrix can already be positive definite. The new anchor trades one shared marked direction for one higher dyadic precision step.
