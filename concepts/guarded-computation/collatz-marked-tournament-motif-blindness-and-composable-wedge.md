# Bounded marked tournament motifs cannot certify finite-horizon Collatz descent

The [inverse-tree tournament](https://github.com/eliottcassidy2000/math/blob/7e9440a45a0f837f73a1f33a9299fcc9011edffd/05-knowledge/results/collatz_tree_tournament_sink_hex_20261116/COLLATZ_TOURNAMENT.md) encodes ancestry once the tree is known. The [count-neutral packet construction](https://github.com/eliottcassidy2000/math/blob/6d2840e5d5f99be1e1adb20120737f586f0268e0/05-knowledge/results/collatz_count_neutral_tournament_packets_20261209.md) instead stores a finite parity cylinder and its affine endpoint. Here is a test of what can be thrown away from that packet, and a different geometric representation of what must survive.

## All triangles and pentagons can agree while descent disagrees

Use shortcut Collatz E(x)=x/2 and O(x)=(3x+1)/2. A parity word defines a cylinder, one residue modulo 2^length. Both bits can always be appended: the active output progression has odd stride, so increasing the source by the current modulus flips the output parity.

Fix m≥2, r=m−1. Put a=r+1, A=1^r 0^a 1^r and B=1^(4a), where 1 is odd and 0 even. Define U_1=AB, V_1=BA and U_(j+1)=U_j V_j, V_(j+1)=V_j U_j. The words U_m,V_m have all of the following:

1. Same length, and the same prefix and suffix of length m−1. Same counts of each consecutive binary window of length at most m, even cyclically. The two macroblocks agree on their first and last r bits, so every seam produces the same short windows, and the multiset of macroblocks is equal.
2. Same counts of *all scattered binary subwords* of length at most m. For an alphabet-valued word W let F(W)=∏(1+X_(W_i)), using noncommuting X_0,X_1. Coefficients are scattered subword counts. F(U_1) and F(V_1) agree through degree one. If F(U_j)−F(V_j) has degree at least j+1, then their product commutator is [F(U_j)−F(V_j), F(V_j)−1], of degree at least j+2. Thus if the word is encoded as a tournament whose arrows go forward in time and whose vertices are marked even/odd, the two boards have identical counts of every marked induced subtournament through size m. This is stronger than a comparison of unmarked triangle and pentagon totals, but does not cover arbitrary other encodings or queries that name exact time addresses.
3. Opposite descent answers. Every positive seed on U_m's cylinder drops strictly below its initial value inside its first A. After 1^r 0^a its value is (3^r n+3^r−2^r)/2^(r+a), which is below n because a=r+1. No positive seed on V_m's cylinder drops by the common horizon. V_m starts with B and the macro words never have three consecutive As: they are concatenations of AB or BA. Each B has slope (3/2)^(4a)>2^(2a), enough for any two As, even if we count only their even steps. Consequently every prefix of V_m has slope ≥1, and the affine intercepts are nonnegative.

For a smaller consecutive-window-only illustration, the words 1111000111111 and 1111110001111 have the same windows through length five (permutation of two loops at the state 1111). They have least positive seeds 4751 and 2111 respectively. The first gives 4751→3007 after seven shortcut steps; the second never drops below 2111 in its 13 steps because all its prefix slopes are ≥1. No claim that their scattered counts agree. The [degree-two odd Moore / cubic Petersen comparison](https://github.com/eliottcassidy2000/math/blob/94af7e68c1dc069ab0f8cd8166984bd8fc9665f4/05-knowledge/results/pentagonal_moore_collatz_tournament_20261209/README.md) explains why the triangle and pentagon are geometrically distinct clocks, but changing the finite motif radius from three to five cannot cure this loss of *order*.

## A different wedge: keep the descent facet and glue it

For each word W keep its parity cylinder, its increasing affine endpoint F_W(n), and the threshold
```
D_W = min over contracting prefixes i of B_i / (2^i − 3^o_i),
T^i(n) = (3^o_i n + B_i) / 2^i.
```
Take +∞ if no prefix contracts. The exact verdict inside the cylinder is n>D_W. This follows by intersecting each line with the diagonal; noncontracting lines lie on or above the diagonal for n>0. It is a signed, ordered wedge rather than a wedge of unsigned residues. A modular multiplication chart may verify the numerator and stride locally but must preserve the line order (or carry an exact integer bound to resolve it).

On composable cylinders the rule is
```
F_(UV) = F_V ∘ F_U,
D_(UV) = min(D_U, F_U^(-1)(D_V)).
```
Here the affine inverse acts on thresholds, not on points outside the parity cylinder. In the cylinder component one must still impose the next word's parity residue using the odd output stride, as in the earlier packet note. The threshold law follows by pulling the second packet's inequality back through the increasing first endpoint. It is associative and permits a check to retain a single threshold per packet rather than all prefix heights. For n assigned to the tournament of size n, the check is “does the cylinder containing n carry a facet below n?”, not “does size n have enough local motifs?”. Finding such a packet for *every* n>1 is still the open step; the representation is an exact finite certificate, not a uniform descent theorem.

## Archive transfers

- [Ancestor–interloper triangles](https://github.com/eliottcassidy2000/math/blob/7e9440a45a0f837f73a1f33a9299fcc9011edffd/05-knowledge/results/collatz_tree_tournament_sink_hex_20261116/COLLATZ_TOURNAMENT.md): named first/last contacts and chronological order matter. Summing motif counts discards a different order datum than the ancestry comparison.
- [Pentagonal quarter-turn](https://github.com/eliottcassidy2000/math/blob/94af7e68c1dc069ab0f8cd8166984bd8fc9665f4/05-knowledge/results/pentagonal_moore_collatz_tournament_20261209/README.md): contracting Petersen spokes exposes two signed rails. The new wedge similarly retains a sign, here diagonal height comparison, rather than identifying different slopes by their residue silhouettes.
- [Count-neutral modules](https://github.com/eliottcassidy2000/math/blob/6d2840e5d5f99be1e1adb20120737f586f0268e0/05-knowledge/results/collatz_count_neutral_tournament_packets_20261209.md): the affine packet is invisible to some external Hamiltonian probes. The parity-word examples make the blindness simultaneous for every time-ordered marked motif through any fixed size.
