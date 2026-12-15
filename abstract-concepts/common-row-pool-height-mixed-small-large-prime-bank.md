# Shared coefficient pools: small-prime filters without the prime-product cost

The [two-row sharp threshold](https://github.com/eliottcassidy2000/math/blob/f46ce21afdbb506ddd7068fc09a0a4277e2deb0e/research/chowla_same_source_two_row_pool_large_prime_sharp_height_20261215.md) and the [higher-rank cover theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96d33ce974978836270ba3f9d5534561d8e490d4/research/three-row-common-pool-large-prime-height.md#addendum-all-fixed-ranks) identify the large-prime problem with rational hyperplane covering, of order H^(r/(r−1)) by [Bárány–Harcos–Pach–Tardos](https://arxiv.org/abs/math/0102030). The additional result here is that a growing bank of genuinely small primes can be imposed without changing that exponent in a specified mixed regime.

**Setup.** At each marked prime a nonzero row in (mathbb F_p^r) forbids its orthogonal hyperplane. One vector of coefficients in ([-H,H]^r) must avoid every forbidden hyperplane. For the small bank write (W=prod p) and (ho=prod(1-1/p)); all other marked primes exceed (r^{r/2}H^r). For fixed (r≥2) and (W≤H), at least (gg_r(ho H)^{r/(r-1)}) large marks are required to block *all* survivors of the small marks. More sharply, for (r≥3), if
`
W ≤ ρ H^((r−2)/(r−1)),
`
then (gg_r H^{r/(r-1)}) large marks are required, without a loss from (ho). The usual O(H^(r/(r−1))) large places can still block all choices regardless of the small bank. This is about a single common local generator at the prescribed places, not the global Bézout problem or the Chowla theorem's comparison estimate.

## Geometry with a small-prime guard

There are (gg_r ho H^r) vectors avoiding the small marks: each complete W-box has exactly (ho W^r) allowed residues by CRT, and (W≤H) allows enough complete boxes. If the zero vector is included in the count when the small bank is empty, removing it does not change the bound. Primitivity need not be imposed in counting: scaling preserves membership in rational hyperplanes, and dividing a successful vector by its gcd preserves all prime-wise nonvanishing.

The determinant bound takes the subset killed at each large prime into a rational hyperplane. For a rational hyperplane with primitive normal u, its integer lattice (Lambda) has determinant (|u|): a lattice complement vector with pairing one, available by primitivity, has perpendicular height (1/|u|) and completes a unimodular basis. Its unguarded box count is (O_r(H^{r-1}/|u| + H^{r-2})). Indeed, if the short points span less than the full hyperplane, pack disjoint balls of radius 1/2 in their span. If they span, their full-rank independent subset gives covering radius O(H), so lattice Voronoi cells give the determinant bound. For N distinct normals, (sum |u|^{-1}ll_r N^{1-1/r}), by counting integer normals of norm at most T. Comparing the resulting union bound with (ho H^r) gives the first lower bound.

The sharper regime uses guarded counting *inside* each short-normal hyperplane. Put (T=H^{1/(r-1)}/ho). For (|u|≤T), (Lambda) has (r-1) independent vectors of length O_r(|u|): take (u_j e_i-u_i e_j) for a fixed nonzero pivot (u_j) and all (i≠j). Therefore (WLambda) has covering radius O_r(WT)=O_r(H). If any small mark vanishes on all of (Lambda) this hyperplane contains no survivors. Otherwise each removes exactly a fraction (1/p) of the classes in (Lambda/pLambda). CRT in a basis of (Lambda) leaves exactly (ho W^{r-1}) cosets of (WLambda). For each such coset the Voronoi bound gives (O_r(H^{r-1}/(W^{r-1}|u|))) points. Thus the surviving count on short-normal hyperplanes is (O_r(ho H^{r-1}/|u|)), with the **same density factor** as the full coefficient box.

The N large marks now cover at most
`
O_r(ρ H^(r−1) N^(1−1/r) + N (H^(r−1)/T + H^(r−2))).
`
If (N≤c_r H^{r/(r-1)}) with a small constant, the first two terms are small fractions of (ho H^r). The final term is also smaller: the elementary Mertens product estimate gives (hogg 1/loglog(3W)) (split the primes at log(3W)), and (r/(r-1)<2). This proves the sharper claim. In particular for any fixed ε>0 the same sharp mark exponent holds if (W≤H^{(r−2)/(r−1)-epsilon}). The transition for larger small-bank products is not determined here.

## Archive draws

- [The SF/SCSF census](https://github.com/eliottcassidy2000/math/blob/37ca61604276281685e81c6faa0a72e85aa8d370/05-knowledge/results/sf_n8_verification.out): separate the admissible set from the test selecting a smaller class. The coefficient box count is after, not before, the small-prime guard.
- [The central Keller extinction gate](https://github.com/eliottcassidy2000/math/blob/5bc89fd9894ca8608169213b7bd6c1962b3a738a/01-canon/theorems/THM-4294-lambda-zero-central-keller-extinction.md): a local marked component can lose all degree without the general problem being decided. A small mark vanishing on an entire hyperplane deletes that hyperplane's contribution exactly.
- [Edge-rooted Moore grids](https://github.com/eliottcassidy2000/math/blob/2542f88bd086b6bd642179191708468968a30f29/05-knowledge/results/moore_fixed_order_spectra_20261124/EDGE-ROOTED-GRID-AND-NATIVE-WINDOW.md): keep the two incident coordinate marks to obtain the correct window; here normal length and residue product are separate scales. No degree-57 Moore graph is assumed in this bound.
