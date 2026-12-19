# A five- and seven-vertex shell synchronize exact p and 7p on the same core

Combine the [rooted seven-vertex observer census](https://github.com/eliottcassidy2000/math/blob/a5d5298d5d4ccd07fc1e666fa8da272eb73ada9b/research/erdos-chan-pak-circulant-shell-prime-observers.md) with a search for a smaller rooted shell whose *whole response*, rather than one evaluation, is its seventh part.

**Proved.** There are fixed strong rooted shells S and T of sizes five and seven such that replacing the root by any nonempty tournament U gives strong tournaments with full Hamiltonian path counts
```
H(S[U]) = P_U(1)+6P_U(2),
H(T[U]) = 7·(P_U(1)+6P_U(2)).
```
Here P_U(k) counts ordered k-path covers allowing empty paths. There is no restriction on the order or symmetry of U. This is a synchronization on the entire response rather than one selected prime or a residue clock.

## Certificates and a path-level sevenfold action

A shell is encoded by (n,m,v), where n is its total order, m encodes the edges of the deletion of the root in lexicographic order with bit 1 meaning i→j for i<j, and v lists the root's outneighbors. Use S=(5,4,4) and T=(7,344,8).

Enumerate permutations of the n−1 exterior vertices. In each permutation, a gap admits a visit to U when its existing predecessor points to the root and the root to its existing successor. A backward seam forces an admissible gap to be populated. Choice of any other admissible gaps is optional. Counting resulting layouts with k occupied gaps gives these exact vectors, listed starting at k=0:
```
S : (5,13,6)
T : (43,91,42).
```
The zero-slot coefficient is unused because U is nonempty. In each occupied gap there is one nonempty directed path, so if Q_U(2)=P_U(2)−2P_U(1) denotes ordered covers by two nonempty paths, the first count is 13P_U(1)+6Q_U(2), and the second is literally seven times both of these coefficients. This works over the integers for every U. One may label the upper shell's layouts for each k separately by the lower layouts times Z/7; advancing the second coordinate defines a free seven-cycle action on the upper Hamilton paths that fixes the whole ordered path cover in U. It need not come from an automorphism of the tournament: on the singleton core the upper shell has 91 paths and outdegree sequence (3,4,3,2,4,4,1), so its free action on paths permits automorphism order only 1 or 7 (a prime 13 cannot act on seven vertices); an order-seven vertex action would be transitive and force regularity. The upper shell is therefore rigid despite this path-level sevenfold action. Strong connectivity after substitution follows by lifting shell paths and, for two vertices of U, going around a directed shell cycle through the root.

## Exact prime examples and modular scope

For U transitive on d vertices the smaller count is 1+6·2^d; for d=1,4,5,7 this gives 13,97,193,769 and their sevenfold partners. In particular this does not just recover the dyadic-factor-three wrapper.

The same fixed shell pair gives prime examples in **all four odd classes modulo eight**. With core conventions as above and no marked vertex in the core, independent full-board subset DP gives:
| p mod 8 | (core order, core mask) | (P_U(1),P_U(2)) | Full pair |
|---:|---|---|---|
|1|(4,0)|(1,16)|97,679|
|3|(7,198656)|(11,400)|2411,16877|
|5|(1,0)|(1,2)|13,91|
|7|(6,8264)|(31,328)|1999,13993|

More generally this same synchronized pair reaches every desired odd **lower residue** modulo 2^s: choose a core with H(U) in that residue (the [common-tail dyadic clock](https://github.com/eliottcassidy2000/math/blob/b4e94f6e1bd067c4d84bf6f806d4fd3604f769dc/research/weil-chan-pak-one-marked-tail-exact-count-and-dyadic-clock.md) suffices), then append a transitive block of size s to U by an ordered join. Hamilton counts multiply under ordered joins, and ordered covers with k labeled slots multiply as well, since each slot reads its two components consecutively. Thus this only multiplies P_U(2) by 2^s. The smaller shell count is congruent to H(U), and the upper shell provides its exact sevenfold counterpart. This proves simultaneous residue coverage and an integer-valued synchronization, not exact coverage of all odd targets or infinitely many prime p.

For comparison, a second pair of shells S'=(5,4,5), T'=(7,280,6) has vectors (5,15,11,2) and (41,105,77,14); it also gives exact sevenfold synchronization for every core. But for odd U its lower read −P_U(1)+5P_U(2)+2P_U(3) is always a multiple of 3, using oddness of the path-cover polynomial and reduction mod 3. It does not provide the same prime flexibility.
