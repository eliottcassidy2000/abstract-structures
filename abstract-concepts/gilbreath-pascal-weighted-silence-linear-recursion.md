# A recursive exact distance to Gilbreath silence

[Heraclitus' two-lane distance](https://github.com/eliottcassidy2000/math/blob/bbae38ba47bb4132ee5f6eca0db8f7616ae08ebc/research/heraclitus-gilbreath-cap-two-decimated-ending-silence-distance.md) uses a power-of-two stride where the silent reading bank is constant on each of two lanes. The same calculation has an exact weighted dyadic recursion when the number of omitted driver rows is **not** a power of two. The recursion handles missing reads and unequal flip costs, and does not enumerate silent words.

## The silence space

Let p_j be indexed from p_0=3. For fixed endpoint j and power-of-two stride S, put x_i=(p_(j-iS)-1)/2 mod 2 for 0<=i<K. The parity of the old half-gap driver at depth aS-1 is the a-th forward difference of this sampled word at i=0 over F_2, for 1<=a<K. This follows from (1+X)^(aS)=(1+X^S)^a and gap parity being the first difference of prime-ending labels. If the supplied cap-two row is R, the usable a start at A=ceil((R+1)/S). Take K>A.

Newton inversion says silence (all usable a give zero) is exactly the family x_i=sum_(a<A) c_a binom(i,a) mod 2. Choose P the smallest power of two >=A. By Lucas the family is periodic modulo P; let C(P,A) denote its first period. There is no constraint of period exactly P. When A=P this is the whole space on one period. Projection onto a punctured acquisition still uses the same C(P,A): fill an unread slot with cost zero for either value.

## Weighted recursion

Sum the costs of assigning 0 or 1 over all read positions in each residue modulo P, obtaining costs w_i(0),w_i(1). Let D(P,A,w) be the minimum total cost over C(P,A). For H=P/2, write the two halves of a codeword as (u,v). Lucas gives the following exact factorization:
* A<=H: v=u, and u is in C(H,A).
* A>H: v=u XOR z, with u arbitrary and z in C(H,A-H), independently.

In the first case replace each pair of costs by w'_i(b)=w_i(b)+w_(i+H)(b) and recurse with A unchanged. In the second, replace them by w'_i(b)=min over a=0,1 of [w_i(a)+w_(i+H)(a XOR b)] and recurse with A-H. The endpoints are A=0 (all zeros) and A=P (sum of independent minima). Each step halves P; after summing acquisition costs, this is O(P) arithmetic, O(K+P) including collection. This also constructs a nearest silent explanation by saving the minimizing choices. Block-minority counts are the special case A=P. As a cross-check, exhaustive coefficient enumeration matched all 811 deterministic weighted tests through length 16, including every truncated dimension at each power-of-two length.

For unit costs this returns the Hamming distance d to silence. With e wrong answers and f erasures, a transcript certifies non-silence exactly when the distance on its non-erased coordinates exceeds e, in the model of unrestricted binary completions. From a clean complete bank, every allowed transcript certifies iff d>=2e+f+1: erasures can remove f disagreements with a nearest codeword, and each of e flips can remove one more; conversely the triangle inequality gives the same limit. No claim that a nearest silent completion is realized by consecutive primes.

## Million-gap replay under the supplied two-sided cap

The [two-shore implication](https://github.com/eliottcassidy2000/abstract-structures/blob/a486a85ffa2cf713c261530aef337b0bcc8ee906/abstract-concepts/gilbreath-cap-two-at-both-shores-20-ending-certificate.md) turns any certified odd old driver into stable binary height, independently of which observed driver was odd. Supply the finite row-144 cap two on both the old and entering cells. Use p_0=3 to p_1048576=16,290,089. For each S,K scan (K-1)S<=j<1,048,576; take the minimum of d over those endpoints. Exact minimum K for distances 1 through 5, in each lane:
```
S     d>=1 d>=2 d>=3 d>=4 d>=5
128    20   24   30   32   36
256    20   25   33   36   41
512    21   26   30   36   42
1024   20   25   27   33   37
2048   22   25   33   35   37
4096   22   27   32   34   36
8192   23   26   31   36   38
```
For reproducibility, generate the primes by Eratosthenes. Sweep K upward, incrementing per-endpoint counts in lane (K-1) mod P when the next read is 1. Compare counts against lane sizes and sum the minority counts (A=P for every stride in this table). In the stride-1024 bank, at K=26 the minimum is 2, witnessed by old endpoint 11,172,739 (appended ending 11,172,767). At K=27 it is 3. Hence one erroneous ending needs only 27 reads on this longer-lookback tail j>=26,624; on the earlier eligible stride-128 tail use the 30-read bank from the linked source. For two errors the stride-128 bank's sharp 36 is tied by stride 4096, but its lookback is much shorter. No optimization over mixed strides or general query banks is claimed. Cap verification is separate from these read budgets, and renewal of the cap is still open.

## Three archive transfers

* [Pair-of-pants/Kummer charts](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb): a hidden gluing variable survives partial views. Here it is z, and minimizing the two halves separately would erase it.
* [Golay winding/diagonal separation](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b): diagonals and winding are independent constraints. Here exact silence distance is likewise separate from the integer-height premise.
* [Darby overlap obstruction](https://github.com/eliottcassidy2000/math/commit/cab6bef115d3be713f236de2e5d591246b8f83bf): equal marginals need not have a common witness. Here one silent explanation must pay both half-costs with the same z, not use an independent decoder for each half.
