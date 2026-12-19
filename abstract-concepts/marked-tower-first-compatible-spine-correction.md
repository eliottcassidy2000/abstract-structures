# The first compatible-pair correction in a marked tower

[Height-spine coefficient formula and replay](https://github.com/eliottcassidy2000/math/blob/3fb0f215b9642285ae4451242e67a9c52e78ef15/research/fermat-marked-automorphism-tower-height-spine-independence-polynomial.md) · [Independent path-count derivation](https://github.com/eliottcassidy2000/math/blob/004d6540cbdcd9ec7f0885aada428ecddcb74590/research/gauss-marked-tower-one-tag-spectrum-and-carry-path-count.md).

Fix h≥2, set D=2^(h−1), and write a spine as (starting arity type v, starting multiplicity r). Its support is v and the h−1 parked types obtained by prepending r and then successive twos. The cost in units of D is r w(v). In the one-tag class, two distinct compatible spines first occur at **7D leaves**, and the pair and its multiset at equality are unique. They are the ternary singleton spine (empty,3) and the binary spine ((2),2).

Proof: both spines cannot start at the empty type. If both start nonempty, each costs at least 4D; since both cost-4 spines would be the same, that case costs at least 10D. If a spine starts empty, the only possibilities for total cost at most 7D are (2,4), (2,5), and (3,4) in D units. Cost 5 is impossible for a nonempty start. In (2,4) both require the arity type (2), once as a parked singleton and once with multiplicity two. The (3,4) pair uses only types ending in 3 on its first parked chain and only types made of twos on its second chain; the empty start is also disjoint. At its minimal total no other initial copies fit.

If 7D≤L<8D, this is still the only compatible pair. Let R(z) be the Euler product over arity types outside the union of its supports. The exact amount by which the sum of all individual-spine counts overcounts the height-at-least-h count is [z^(L−7D)] R(z). In particular the first correction is one. At L=8D, two additional compatible pairs enter, with starts (empty,2) and ((3),2), or (empty,4) and ((2),2). No triple can fit in this range.

The threshold depends on named arity types: 6D is the naive sum of the least singleton-spine budget and the least nonempty-spine budget; it is ruled out by the shared type (2), not by group order. This is a statement about finite marked permutation towers, not arbitrary abstract automorphism cycles.


## Three simultaneous height-h lineages

The first triple intersection enters at **14D leaves**, again with a unique inventory. The starting pairs are (empty,4), ((2),2), ((3),2). The three supports are indeed disjoint: the empty start has parked words ending in 4, and the other two have words ending in 2 and 3.

For the lower bound, three different nonempty starts cost at least 4D, 6D and 8D. Otherwise assume an empty start and total cost at most 14D. The two nonempty costs, in D units, must be (4,6), (4,8), or (6,6): 5 and 7 are impossible, the unique cost-4 start cannot be repeated, and there must be at least two units left for the empty start. At (4,8), only an empty binary start fits, but its parked (2) conflicts with the nonempty cost-4 start. At (6,6), the nonempty starts have types (2) and (3), and again the only affordable empty start is binary, conflicting with (2). At (4,6) the distinct nonempty starts must be (2) and (3). The empty start can use neither arity 2 nor arity 3 because the corresponding parked type is already a start. It must use arity 4. Thus the third term of inclusion–exclusion first appears with coefficient +1 exactly at 14D. Enumerating supports with total budget at most 14D confirms both the bound and the unique triple for h=2 through 6.
