# An index-two factor absorbs whole short-hop orbit fibres

The [paired relative-phase packing](https://github.com/eliottcassidy2000/math/commit/439131ce0fa46113f08d05903863f2d19ac71a9f) leaves an antipodal reserve when the phase length is 1 modulo 3. That reserve absorbs the zero new-coordinate orbit in the *same old fiber*. It does not require any matching in the old modulus, and it works with noncoprime doubling orders.

## Prime absorber

Let g be odd, q∤g prime, and H=ord_q(2)=(q−1)/2 odd. Assume for every d|g with ord_d(2) odd (excluding d=1) that
[
c_d=\gcd(H,\operatorname{ord}_d(2))\equiv1\pmod3.
]
Then the sharp three- and four-hop upper bound is attained at terminal gcd gq. If a_d=φ(d)/ord_d(2), the number of odd orbits is
[
O(gq)=2+\sum_{d\mid g,\ d>1,\ \operatorname{ord}_d(2)\ {m odd}}a_d(1+2c_d).
]
The optimum is (m+1)/2−ceil(O(gq)/6). In the coprime case this specializes to O(gq)=3O(g)+2, so the deficit is O(g)/2+1. All the old odd orbits are absorbed, not only the leftovers of a successful old packing.

### Proof

Fix a nonzero odd orbit of residues modulo g, with representative a and length H_a. Under CRT, the orbits of the pairs with that first-coordinate orbit have a zero second-coordinate slot and two sheets of c=gcd(H_a,H) nonzero slots. Represent those slots by (a,±2^t), t mod c; returning the first coordinate to a acts on the second by powers of 2^H_a.

In a consecutive three-column block, put the center at its middle phase t. The literal relation
[
(a,2^t)+(a,-2^{t+1})=(2a,-2^t)
]
uses + at t, − at t+1, and − at t−1 (normalize the output first coordinate by a common inverse doubling). Negate just the second coordinates to get the other triple. The two relations cover all six slots. The last column is left alone because c=1 mod 3, and it joins the zero slot by
[
(a,2^u)+(a,-2^u)=(2a,0).
]
All fibres over nonzero odd old orbits thus pack perfectly. Fibres over even old orbits are even and irrelevant. Over zero in the old coordinate, ignore the all-zero vertex; only the two pure q orbits remain. The [short-hop upper and lower bounds](https://github.com/eliottcassidy2000/math/commit/5813ae3adf3ccc94f16ac886cf287054caeb969f) coincide.

## An absorber tower, still allowing common phases

Assume additionally that the q-order grows immediately with powers of q, and q is coprime to every odd H_a. Then c is constant across the positive q-valuation levels for each old fibre, and every such level has two c-slot sheets. Normalized reduction modulo q preserves these relative phases: it induces a surjection between two sets of the same cardinality 2c. Apply the six-slot blocks at each q level, reserving one arbitrary common phase on both signs. In a block of three levels, take each of the two lower reserves as an output and use the opposite pair from one higher level as the inputs. The first coordinates can be a,a,2a. After normalizing the higher level the lower output's second coordinate vanishes mod q; thus if the first upper input is X then the second is output−X and is in the exact opposite reserved phase. The lower output itself can be placed in either chosen reserve by selecting its representative at first coordinate 2a. This proves that three positive levels can be entirely packed, including their reserves.

For b≡1 mod 3, one level of q^b remains after those groups; its opposite pair absorbs the zero slot as in the prime case. The fibre above old zero is the pure q^b tower, where the [index-two reserve theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/e3a0606911ec13af8e59903cb9fe0a7828b433f6/matrix-tournament/schur-short-route-index-two-reserve-towers.md) leaves just two orbits. Hence the global bound is sharp for all such b, using
[
O(gq^b)=2b+\sum_d a_d(1+2bc_d)
]
with the same summation limits. The cases b not congruent to 1 are not asserted for arbitrary g.

**Noncoprime example.** Doubling orders at 71 and 239 are 35 and 119, respectively, and both grow immediately (2^35=72 mod 71² and 2^119=3108 mod 239²). Their gcd is 7, even though neither prime nor its mixed unit stratum is perfectly packable in the squarefree case. At g_total=239^a·71^b, b≡1 mod 3, O=2a+2b+28ab and the optimum is (m+1)/2−ceil(O/6). For a=b=1, the literal check gives 10 triples on 32 odd orbits. Literal checks also give 2 triples on 8 at 7×23, 8 on 26 at 7×89, and 2 on 8 at 23×47. This extends the independent-clock principle to a shared phase clock of length 7; no global arithmetic descent is used.
