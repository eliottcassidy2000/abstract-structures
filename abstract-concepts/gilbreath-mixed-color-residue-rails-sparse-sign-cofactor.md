# Both colors in the same residue rails of actual Gilbreath rows

**Unconditional, finite-band polynomial lower bound for sparse sign cofactors.** This strengthens the type of witness counted by [Erdős's two-color cofactor floor](https://github.com/eliottcassidy2000/math/blob/7d6c7c55f81dfee524c1322895082d73c237e913/research/gilbreath_twisted_template_hamming_weighted_polynomial_color_floor_20261214.md): it puts both colors in the *same* arithmetic progression of ranks, not merely somewhere within the same interval. The actual positive heights are still not read.

Let x_i be the mod-four sign bits of consecutive odd primes. Let Q be a nonzero binary polynomial dividing 1+z^D, C=(1+z^D)/Q, W=|supp C|. In a consecutive sign block I of M≥D ranks let y=Q(S)x, using only starts whose full stencil lies in I. Call a residue r modulo D mixed if the y-sites in that residue contain both bits. Let B be the set of mixed residues.

## A finite interval with an arbitrary twist on each rail

On each nonmixed residue, let t_r be its common color (use either color if empty). Choose t arbitrarily on B. For every comparison i,i+D in I with
```
i mod D not in B − supp(C),
```
the cofactor identity gives x_(i+D) XOR x_i = (C(S)t)_i, a constant depending on the residue i mod D, not on the block index. This is valid at the endpoints: deg(C)+deg(Q)=D, so all stencil starts in the identity are complete in I. A globally constant twist is not necessary. For each good residue, extend its first sign by its own fixed twist, giving an exactly 2D-periodic sign template on good residues. Fill the remaining residues arbitrarily with an ordinary 2D-periodic template. Its errors are supported in the contaminated rails, so
```
Hamming(x, template on I) ≤ ceil(M/D) · |B − supp(C)| ≤ ceil(M/D) · W · |B|.
```
The middle bound retains actual translated support and may be strictly sharper than the last: repeated errors along one bad rail never count as new contaminated rails. Contrapositively, even after erasing all output reads in fewer than the stated number of residue classes, some unerased class still has both colors.

## Actual prime signs

Fix 0≤u<v≤1, 0<δ<v−u and ε>0, and take integer D→∞ with N^u≤D≤N^(v−δ). Pick a fixed A>1 arbitrarily close to 1 subject to A(v−δ)<v. Use the actual sign block from rank ceil(N^u) through floor((2D)^A), inside the prescribed band; its left edge is at most D+1. By the [suffix-robust sign-template Hamming bound](https://github.com/eliottcassidy2000/math/blob/0698e03062b7d82aa249c658abf597ba2dd864b7/research/gilbreath_prime_sign_hamming_distance_from_periodic_templates_20261214.md), any period-2D template disagrees with this block on > (2D)^(Aβ−η) sites for fixed small η>0, where β is the mod-four zero supremum and β≥1/2. Combine with M/D=O(D^(A−1)) and choose A,η small enough relative to ε. The result is uniformly
```
|B − supp(C)| ≫ D^(β−ε),     |B| ≫ D^(β−ε)/W.
```
The same lower bounds hold in the whole band since enlarging an interval cannot destroy a mixed residue. No assertion that the two bits are on adjacent ranks, or regularly spaced within a rail, is made.

For the half-gap parity row h=D−1 at dyadic D, Q=1+z^D and W=1. Thus at least order D^(1/2−ε) different residues modulo D contain **both** even and odd sites of that very row. For h=D−1−2^j the same lower bound up to a fixed factor holds with W=2. The argument compares the actual consecutive-prime sign word to a periodic reconstruction, not to independently thinned primes. It does not convert parity into an integer toll on a particular wall path.

Under the attained-edge hypothesis the [fixed-ratio template theorem](https://github.com/eliottcassidy2000/math/blob/107536177798e07980a5313f349689808285cef7/research/gilbreath_off_anchor_logarithmic_mismatch_floor_attained_edge_20261214.md) also gives |B|≫max(1,DX^(β−1)/W) inside every eligible prime block [X,C_0 X], by the same argument. The mixed classes can differ between blocks; summing does not automatically count distinct classes.
