# Odd multiplication-table returns can hide arbitrarily long Collatz ascents

Scope: a fixed odd multiplication table only receives residue labels of the marked integer orbit, or the derived multiplication entries. The statement does not discard the physical sizes of the variable-size signed pages (4x+ε); those are extra integer data.

Use the shortcut (T_s(x)=x/2) for even (x), and ((3x+s)/2) for odd (x), (s=±1).
An odd observer bank has combined modulus (M=lcm(m_1,…,m_h)).

## Exact stationary-shadow theorem

For (kge1), the following describe exactly the positive starts executing (k) blocks `110` and returning to the original residue at every block endpoint in every bank:
[
 x=8^k M u-5s,qquad u=1,2,ldots.
]
Indeed one block is (F_s(x)=(9x+5s)/8). A start executes the block precisely when (x+5s) is divisible by 8 (equivalently (xequiv -5smod8)); induction gives (8^kmid x+5s). The first endpoint discrepancy is ((x+5s)/8). Since 8 is invertible modulo (M), its vanishing is exactly (Mmid x+5s), which by the affine formula also suffices for every later block. Thus the same marked three-phase residue stream, not merely the endpoint, repeats: it is the residue stream of the signed three-step integer cycle starting at (-5s).

At block (j) the positive value is (9^j8^{k-j}Mu-5s). It strictly increases from block to block, and the two internal steps rise before the final halving. There is no first drop in those (3k) steps. Consequently under a positive start cap (X) the stationary shadow is excluded exactly when (X<8^k M-5s). This cutoff is sharp even for pairwise noncoprime odd table moduli. The same signed construction gives arbitrarily long ascents, not a single infinite positive ascent.

## Other words, bounded lifts, and what can break an alias

Fix any parity word of length (L), with (a) odd steps, and composition (F(x)=(3^a x+b)/2^L). The word picks one dyadic class modulo (2^L): extending a word by one bit selects one of its two lifts because the endpoints of those lifts differ by the odd integer (3^a). See [Lagarias, The 3x+1 problem and its generalizations](https://web.williams.edu/Mathematics/sjmiller/public_html/372Fa15/addcomments/Lagarias_3x%2B1AndItsGeneralizations.pdf) for the standard correspondence. One-block return modulo a fixed odd (M) is precisely the congruence ((3^a-2^L)x=-bmod M). Write (g=gcd(3^a-2^L,M)). If (g
mid b) there is no return; otherwise the simultaneous parity/return seeds form one class modulo (2^L M/g). If instead the entire exact starting residue mod (M) is supplied, the combined observation has fiber spacing (2^L M); later observed residues of this word are determined already. The least nonnegative pair of indistinguishable starts can differ by precisely that spacing, so uniqueness in intervals of smaller diameter is sharp as a uniform guarantee. This models reconstruction, not positivity or stopping outside the interval.

For example `1110` gives (F(x)=(27x+19)/16). It cannot return in one block modulo 11, even though `110` can give a stationary shadow at any fixed odd depth. For the plus sign, `110` starts (x=8^kMu-5) that instead cool immediately after the common prefix can be made in the same observer class: prescribe ℓ next even steps by selecting (u) so (9^k M uequiv5mod2^ℓ). For any ℓ with (2^ℓ 8^k>9^k), all sufficiently large such (u) drop by that cooling endpoint. Another subprogression (8^rmid u) extends the ascent by (r) blocks. The two futures have indistinguishable observed histories through the original prefix, not identical new parity bits afterward.

The exact carry is the integer quotient of the endpoint discrepancy by (M), not another multiplication entry. For the stationary family after one block it is (8^{k-1}u). An adaptive scheme asking only finitely many fixed-modulus and parity queries on a proposed finite transcript can similarly be replayed by a positive lift: take the lcm of its actual odd queries and enforce the required finite parity prefix. This does not cover observations of physical page sizes, comparisons of absolute integers, or an unbounded bank. This is the same finite-place versus common-height distinction as [Kaczynski's integral Artin tower](https://github.com/eliottcassidy2000/math/commit/074953e12af92c48919f491b8b41cc9956663a43), not an inference about Schanuel or an absolute shtuka.

## Archive splices

- [Actual signed-table overlap along arcs and the mod-19 seam](https://github.com/eliottcassidy2000/math/commit/d902da1e06afb9dd35bc995545dce4525fb8925d) is a variable-size square model. Our lemma is for the fixed-modulus sheaf of observations, and is not an obstruction to using actual square dimensions.
- [Six-state Zeckendorf readout for the 2/4/6/8 sandwich](https://github.com/eliottcassidy2000/math/commit/35f75aaf04890b51c85fe5006577b9fea3b184db): keep the carry state as a named coordinate, not as a count inferred from a residue.
- [Signed affine ADE domino counts](https://github.com/eliottcassidy2000/math/commit/b43f814491ccb2292e72cdf0672388af7aa23ed2): periodic phases and actual growth can coexist in a different spectral setting. The Collatz analogue is an exact scalar multiplication by (9/8) after centering, not a transfer of ADE classification.
- [Knight ring-transition ledger](https://github.com/eliottcassidy2000/math/commit/0fba6c30eeeec05e4c6f3ec5002349c8f9fa1bc3): distinguish a projected read from a realizing path. Here the projection can agree throughout, even though every positive checkpoint is a distinct integer.

Replay: 25,536 actual shortcut steps (odd (Mle151), (1le kle7), (1le ule4), plus rail) and 5,776 stationary phase checks. The proofs do not require the finite verification.
