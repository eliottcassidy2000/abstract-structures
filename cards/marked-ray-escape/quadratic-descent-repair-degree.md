# The repair degree is the least 2-part of a stabilizing lift

Let F=F_(q²), and consider a projective subset B with at least three sites whose class is stable under σ:x↦x^q. A **repair of relative degree e** is a projectivity over F_(q^(2e)) putting B into a chart whose bank is fixed by the same q-power Frobenius. Use the named lifts T=gσ preserving B on the original line. The exact minimum repair degree is

    min_T ord(T²)_(2),

where n_(2) denotes the largest power of two dividing n. In fact an extension repairs iff its relative degree is divisible by this minimum. This generalizes the [even-field degree-two repair](quadratic-descent-obstruction.md): in odd fields the degree can be four, or any fixed power of two, not just two.

## Exact criterion

If P gives a repair, the conjugate P⁻¹σP has linear part defined over F because it sends three distinct old sites to old sites. Its restriction is one of the lifts T and its order divides 2e, hence ord(T²) divides e. Conversely suppose such a T exists. Interpret its linear part over the bigger field L. Its 2e-th power is projectively the identity, so T is a projective descent datum. For an elementary proof, lift its matrix to GL₂(L). The matrix-semilinear 2e-th power is a scalar c, and c lies in F_q because it commutes with T. Multiply the matrix by a scalar with norm c⁻¹; surjectivity of the finite-field norm then makes the 2e-th power literally the identity. A semilinear map of that order has a fixed basis: the trace sum over its powers takes fixed values, and applying it to a scalar multiple of a nonzero vector is not identically zero (in a nonzero coordinate its polynomial in that scalar has degree at most q^(2e−1)<|L|). Repeat in the quotient by the span of fixed vectors to prove that span is the whole space. A fixed basis conjugates T to pure Frobenius, giving the repair.

If ord(T²)=2^v u with u odd, the odd power T^u still preserves B and lifts the same Frobenius over F; its square has order 2^v. Thus the feasible degrees are precisely the multiples of the smallest such power. In particular an odd-degree extension cannot repair a genuinely obstructed bank.

## Every fixed 2-power occurs in odd characteristic

Fix d=2^v≥2 and let q grow through odd prime powers with d dividing q−1. The [quadratic coset index](https://github.com/eliottcassidy2000/math/blob/8e8dc747f0a547afff07898e8a53aab2653e2462/research/pgl2_quadratic_frobenius_coset_cycle_index_all_fields_20261214.md) supplies a split lift T with ord(T²)=d; it fixes its two eigenpoints and has cycles of length 2d elsewhere. Write t=T². A uniformly chosen union of T-cycles has linear stabilizer exactly <t> with probability tending to one. To see this, for g outside <t> compare g(x)=T^j(x) for 0≤j<2d. Each even j gives at most two solutions, and each odd j at most q+1 (normalize any three fixed sites to see that the semilinear projectivity must then be pure Frobenius). For fixed d this accounts for only O_d(q) sites. Thus all but O_d(q) of the (q²−1)/(2d) long-cycle bits are in nontrivial components of the graph of constraints imposed by g. Independence costs at least half that many fair bits; the union bound over fewer than q⁶ choices still tends to zero. Together with the exact mark t this gives the claimed stabilizer.

Every stabilizing lift of such a bank lies in T<t> and is an odd power of T, so the square of each has order d. Its minimum relative repair degree is therefore exactly d. In particular the minimal chart field can be F_(q⁸) in the first higher case d=4. The proof does not claim every fixed bank has large repair degree; it exhibits typical banks *conditioned on this lift*. The distinction is complementary to the [leading order-four obstruction counts](odd-quadratic-obstructions.md).
