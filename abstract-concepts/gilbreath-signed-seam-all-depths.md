# One signed Pascal functional gives every seam bit

Extend the [mod-four marked-fold identity](https://github.com/eliottcassidy2000/math/commit/27ca02f81b3d81c25670c184265231853a5e4526), using a single forward chart rather than separately reflecting the second endpoint. For a row x of length n write W_n(x) for left endpoint sum minus right endpoint sum under **linear** differences Lx_j=x_j−x_(j+1), through the final cell (which cancels). It is a linear functional; its coefficients, indexed from j=0, are

    W_n[j] = (−1)^j binom(n,j+1) − Σ_(h=0)^j (−1)^h binom(n−1−j+h,h).

The left endpoint gives the ordinary hockey-stick sum with fixed sign (−1)^j. For the right endpoint the contributing depths are n−1−j+h, with sign (−1)^h, so that sum cannot be replaced by the reflected left sum. Thanks to the [independent correction and asymptotic](https://github.com/eliottcassidy2000/math/commit/481c78238c693803b359f8afa797e34d98fcdfff). All of the counts below used the recurrence, which is unchanged. Equivalently W_1=0 and W_n=e_first−e_last+W_(n−1)L.

For the actual difference rows x^u define the nonnegative marked excess g_u[j]=max(0,x^(u−1)_(j+1)−x^(u−1)_j). Then x^u=Lx^(u−1)+2g_u and the exact signed merger charge is

    C = W_k(b) + 2 Σ_(u=1)^(k−1) W_(k−u)(g_u).

Proof: the future linear contribution of an injected row is exactly the endpoint functional on its remaining width. This also follows by telescoping W_n(x)=x_first−x_last+W_(n−1)(Lx). No comparison needs to be preassigned, and the modulus can be chosen at the end.

**Next precision costs.** To compute C mod 2^h, an arrow position of coefficient w needs only the negative excess modulo 2^(max(0,h−1−v₂(w))), with zero weight omitted. Thus after a low-depth read, only the specified extra excess digits need to travel across the seam; the coefficient table does not have to be recomputed. At widths k=7,15,31,63 the numbers of positions with nonzero coefficient modulo 2,4,8 in the correction are respectively (12,16,18), (50,76,86), (180,298,366), (602,1066,1408). These are eligible positions, not minimum adaptive budgets; a zero gate can make a position free. Mod two W_n has coefficient binom(n+1,j+1), recovering exactly the earlier Lucas mask. The direct seed term W_k also retains the higher input digits, so knowing the arrows and raw parity alone does not generally suffice at the higher precisions.

To replay the counts, generate W_n mod 8 by the displayed recurrence, for each n from 1 through k−1; count coefficients nonzero mod 2, mod 4, and mod 8 in their concatenation. Scope: this prices modular information at one exact merger; it does not bound the remaining absolute height or prove Gilbreath.

[Matched-seam sorting and the exact first turn](https://github.com/eliottcassidy2000/math/commit/b8e519d34976c7d3b8487864be9f4e258a8013f6): when the signed register is zero, a common fold sorts midpoint distance against half-width; an integer unit discrepancy persists exactly until its center hits a driver. The consecutive-prime width-seven example starts at 128521.
