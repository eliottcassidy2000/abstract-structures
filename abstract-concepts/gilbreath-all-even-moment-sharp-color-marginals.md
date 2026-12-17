# Sharp color-marginal thresholds for every even gap moment

The [seven-versus-eight obstruction for fourth moments](https://github.com/eliottcassidy2000/math/blob/9f0b556bfe233556bb181bffbf6c99da3aadaf14/research/gilbreath-seven-wise-prime-colors-sharp-fourth-moment-obstruction.md) extends to every even moment. For fixed r≥2, (4r)-wise fair colors give the iid 2r-th gap-sum moment. With only (4r−1)-wise fair colors, the sharp worst-case order is instead L^(r+1) in a length-L gap window, not L^r. This gap persists with uniform sliding starts.

Let c_i denote colors, Z_i=(−1)^i c_i c_(i+1), and S=Σ Z_i. Any product on k distinct gap edges is the product on the boundary color sites, up to a deterministic sign. On the integer path this boundary is nonempty and has size at most 2k. Therefore (4r)-wise fairness kills each nonconstant product of ≤2r distinct gap signs and gives exactly the iid moment. With (4r−1)-wise fairness, E S^(2r−2) is still the iid value O_r(L^(r−1)), giving E S^(2r) ≤ L² E S^(2r−2)=O_r(L^(r+1)).

## Put the hidden relation on separated gaps

Take m=2^d and label the even gaps by distinct u in F_m. Choose independent uniform coefficients A_1,…,A_(r−1) in F_m and a fair bit B. With Tr the field trace to F₂, put
```
U(u) = (−1)^[B+Tr(Σ_(j=1)^(r−1) A_j u^(2j−1))].
```
These are (2r−1)-wise fair. Indeed an odd product is killed by B. For an even selection of k≤2r−2 distinct labels, a nonzero odd power sum is killed by averaging its corresponding A_j, by nondegeneracy of the trace pairing. If all odd power sums through 2r−3 were zero, all power sums through k−1 would vanish: every even exponent follows by squaring a smaller exponent, and the constant sum is k=0 in the field. Then the k-by-k Vandermonde matrix on the distinct labels kills the nonzero all-ones column, impossible. Each nonempty character of any ≤2r−1 chosen signs thus vanishes.

Put independent fair signs on the odd gaps and integrate from an independent fair initial color. An odd-sized product of colors is killed by that initial color. Pair the increasing sites of an even product of size ≤4r−2, each pair forming an interval of gaps. Any odd gap used in the product kills it by independence. Otherwise all intervals are singleton even gaps, whose at most 2r−1 signs kill it by the preceding proof. Thus all the claimed color marginals are exactly fair.

The event all A_j=0 has probability m^(−(r−1)). On it every chosen even gap has one common sign; the odd gaps remain independent and centered. Conditional Jensen already gives lower bound m^(2r)·m^(−(r−1))=m^(r+1) on all 2m gaps. For sliding windows of m gaps in a concatenation of independent color blocks of length 2m+1, at least half the windows lie inside a block. Each such window has at least floor(m/2) coherent even gaps on the same event, giving the same order. Independence across blocks preserves the global marginal promise; sampling enough independent blocks also realizes the moment obstruction in sliding empirical averages.

The fourth-moment affine parallelogram is the r=2 instance; the higher construction uses consecutive odd powers and the Frobenius squaring relation to hold all the lower reads fixed. This is a limitation on marginal-only proofs of prime-gap moments, not a claim that actual prime colors realize the construction.
