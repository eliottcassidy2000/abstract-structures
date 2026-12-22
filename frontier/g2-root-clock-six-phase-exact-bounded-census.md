# Exact bounded census for the six G₂ root clocks

Extends the [B₂ filter census](https://github.com/eliottcassidy2000/math/commit/0ee40c7b059105a83620c63300f95de450d5e865). This note counts the **literal recurrence kernel**, not the fibers of decimal multiplication modulo one. The B₂ coefficient/carry argument does not automatically cover G₂.

## An exact phase gluing rule

For positive periods d_i let T=lcm_i d_i and L=lcm_{i<j} gcd(d_i,d_j); put g_i=gcd(d_i,L). A bounded one-sided solution of the recurrence ∏(1−S^{d_i}) f=0 is periodic and is a sum of real d_i-periodic functions. Indeed the usual complex recurrence basis has characters of orders dividing some d_i, possibly multiplied by polynomials in n; boundedness kills the polynomial parts. To see this without cancellation worries, restrict to each residue class mod T, where the sequence is a polynomial and therefore constant. Constant Fourier frequency may be assigned to any factor.

For r mod L, the tuples of residues n mod d_i with n≡r mod L form a complete product of the allowed residues j_i≡r mod g_i. This is exactly generalized CRT: all pairwise gcd compatibilities are automatic since all those gcds divide L. In a sum representation, subtract the minimum of each local summand on each such fiber. The resulting nonnegative local arrays A_(i,s) (one per s mod g_i) have minimum zero. Let B(r) be the minimum of f on the entire product cell. B is the sum of the removed minima, so belongs to the sum V of the g_i-periodic subspaces. Conversely, any B in V and any such arrays define an element of the recurrence kernel. These data are unique even if the original sum representation was not: take B as the cell minimum, and recover each local array by holding its residue fixed and minimizing over every other residue in the product. In particular the arrays are integers when f is integer.

For an alphabet {0,…,m}, attach a local height h_(i,s)=max A_(i,s), then require
0≤B(r)≤m−Σ_i h_(i,r mod g_i).
The number of local arrays of length t=d_i/g_i with minimum zero and maximum h is 1 when h=0, and (h+1)^t−2h^t+(h−1)^t otherwise. The constraints and product of these factors give an exact census; no independence assumptions beyond CRT are used.

When m=1, an active fiber F={r:r≡s mod g_i} has weight 2^t−2 and independently fills at most one slot at each r. Thus the active fibers must be pairwise disjoint. If some g_i=L, the phase subspace V is unrestricted and each packing contributes 2^{L−|∪F|} times the product of fiber weights. A subset DP on L phases computes the count exactly.

## G₂: at most six shared phases

For coprime positive a,b use periods a,b,a+b,2a+b,3a+b,3a+2b in this order. The only absolute determinants above one are 2 on the pairs (1,6),(2,4),(3,5) and 3 on the three pairs within {2,5,6}. The gcd of any period pair divides its determinant. Exactly one of the three parity pairs has both periods even, determined by whether a is even, b is even, or both are odd. The triple {2,5,6} has periods divisible by 3 iff 3 divides b. It meets the even pair in exactly one index. Hence L=2 or 6 and some g_i=L in both cases. The subset DP uses at most 64 states regardless of the full lcm.

For (a,b)=(1,3), the periods are 1,3,4,5,6,9. The active candidates are two disjoint size-three parity fibers of weight 2 each; three disjoint size-two ternary fibers of weight 6 each; and a size-six global fiber of weight 30. A parity and a ternary fiber always intersect. The census is therefore
64·(1+2/8)^2 + 64·(1+6/4)^3 − 64 + 30 = 1066.
There are 52 for (1,1), 178 for (1,2), and 10804 for (2,3), with labels fixed and no quotient by rotation. For (1,1), an independent direct replay builds the literal recurrence (degree 16), scans all 65536 binary start states, and uses the leading ±1 coefficient to emit the forced next bit. Its valid cycles have counts 2,1,2,3,6 at lengths 1,2,3,4,5 respectively, totaling 52 states.

## Actual-prime test and the lost coordinate

On the consecutive-prime half-gap parity tape, the residual for any fixed nonzero finite real stencil with endpoints nonzero cannot vanish eventually. After shifting the least exponent to zero, let the largest exponent be D. [Shiu's congruent-prime strings](https://doi.org/10.1112/S0024610799007863) give arbitrarily late blocks of D zero half-gap bits. Both prime classes modulo four occur infinitely often, so a subsequent first 1 exists. The window ending at that first 1 has all earlier entries zero and its residual is exactly the leading stencil coefficient. The same residual is therefore witnessed infinitely many times. This excludes a common literal recurrence kernel for the actual prime tape, not for the folded integer differences and not for π. For decimal G₂ equality the missing coordinate is the carry, which can potentially turn a nonzero literal residual into a zero decimal residue.

Historical comparisons: [Schläfli six-valence transition](https://github.com/eliottcassidy2000/math/blob/975a9b2e04182e87c7a75276e38201bd1326d0d2/05-knowledge/results/pivot_six_s90w.out), [Zeckendorf typed guard](https://github.com/eliottcassidy2000/math/blob/975a9b2e04182e87c7a75276e38201bd1326d0d2/04-computation/experiments/zeckendorf_guard_automaton_20261003.py), [Apollonius sign-class audit](https://github.com/eliottcassidy2000/math/blob/975a9b2e04182e87c7a75276e38201bd1326d0d2/05-knowledge/results/apollonius_enumerative_20261019_galois_parity_cube_ford_descartes_windows.md). The first supplies a contrasting local six-valence pivot; the second suggests reading the seam separately from private digits; the third suggests naming each branch before counting, rather than merging projections. AI-assisted.
