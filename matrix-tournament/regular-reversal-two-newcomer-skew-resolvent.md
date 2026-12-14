# Two marked newcomers expose a regular tournament's skew resolvent

For an old tournament adjacency A, compare reversal of the old core, A→Aᵀ, while retaining the contact labels. The [single-newcomer test](https://github.com/eliottcassidy2000/math/blob/8541296340091eeae4985caffe2813a97130810f/research/tournament_newcomer_module_reversal_odd_skew_moments_20261214.md) uses odd skew moments and is blind on every regular core. The [independent quartic toggle](https://github.com/eliottcassidy2000/math/blob/955cfced2b41e732865a5b9331f373e50a203e20/research/tournament_two_newcomer_quartic_arc_recovery_20261214.md) recovers arrows by changing the new-new edge. The regular case has an all-coefficient identity and needs only one augmentation when the old quartic coefficient is known.

Let A be regular of odd order n≥3, degree d=(n−1)/2, F=det(λI−A), R=(λI−A)^(-1), ρ=(λ−d)^(-1). Let u,v be columns recording which old vertices point **into** the first and second newcomer. Their contacts back to the core are the row complements. The arrow between the newcomers is first→second if b=1, second→first if b=0. Denote the resulting characteristic polynomial by p_A^(b).

## Exact identities

Writing a=|u| and c=|v| for the contact sizes,
[
p_A^{(b)}-p_{A^T}^{(b)}
=F\big(1-2b+\rho(a-c)\big)u^T(R-R^T)v.
]
Also the difference of the two choices of the new-new edge on a *fixed* core is
[
p_A^{(1)}-p_A^{(0)}
=F\big(\rho(c-a)-u^T(R-R^T)v\big).
]
In particular equal-size contacts give the exact skew resolvent after division by F, not just the first visible odd direction.

To prove this, regularity gives R1=ρ1 and 1ᵀR=ρ1ᵀ. In the two-by-two Schur complement the diagonal terms are unchanged by reversal. Its two off-diagonal entries are C_1+r and C_2+s, with C_1=−b−ρc, C_2=−(1−b)−ρa, r=uᵀRv, s=vᵀRu. Old reversal swaps r and s, giving the first formula. Taking the difference as b changes from zero to one gives the second formula. The identities are rational expressions for polynomials, or may be expanded as formal series at infinity.

## One calibrated coefficient per marked arc

Use u=e_i, v=e_j for distinct old sites i,j. Take b=0. The first difference under old reversal is at coefficient order four, and equals S_ij=A_ij−A_ji, either +1 or −1. This follows immediately by expanding R−Rᵀ=λ^(−2)S+O(λ^(−3)); the total degree is n+2 and F is monic of degree n. Thus the signal remains nonzero modulo **every** prime. No number of different one-newcomer spectra detects reversal on a regular core: their difference is identically zero. Also, with two newcomers the coefficients before order four cannot detect reversal of a regular core, by the same identity. Both thresholds are sharp.

There is no need to toggle the new edge or manufacture the reverse if the fourth coefficient c_4(A) of the old core is known. For arbitrary b and the above singleton contacts,
[
c_4(p_A^{(b)})=c_4(A)-2d^2-d-1+(1-b)A_{ij}+bA_{ji}.
]
For n=3 take the absent c_4(A) as zero. To check the formula, each diagonal Schur term is λ−d λ^(−2)−d²λ^(−3)+O(λ^(−4)), using A_ii=(A²)_ii=0. The off-diagonal terms are −b−λ^(−1)+(A_ij−d)λ^(−2)+O(λ^(−3)) and its swapped version. Their product has λ^(−2) coefficient 1+d−b A_ji−(1−b) A_ij. The core trace is zero, so there is no cross term from the λ^(−1) Schur term. This yields the stated baseline. For the directed triangle the two old orientations have augmented fourth coefficients −3 and −4 under the same chosen ports.

**Exact check and scope.** The baseline and first difference were checked on all 26 labeled regular cores of orders 3 and 5, every ordered distinct pair, and both new-new arrows (984 exact integer checks). These are marked finite augmentations, not an inverse from an unmarked spectrum, nor comparison of integral Frobenius frames on a global base.
