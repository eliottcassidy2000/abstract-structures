# Two-terminal recursion for the split-Witt forest factor

[The graphic Witt count](https://github.com/eliottcassidy2000/math/blob/83e8d0d23d3a3e9aeafce7fd9994f8dafe110a14/research/frobenius-witt-graphic-forest-factor-uniform-euler-upper.md) identifies the critical lattice count with the weighted unrooted forest sum of the cyclic clade chords. The laminar tree gives a linear-size exact arithmetic circuit, including the proper correction at the cyclic seam. It retains a second quantity which cannot be recovered from the forest sum alone.

## Open the seam

For a proper clade lay out its leaf boundaries on an interval, with distinct left and right terminals. Let T be the total forest weight and C the weight of forests connecting its terminals; edges have weight equal to the clade length. A gap with no chord has (T,C)=(1,0). Include uncovered gaps between maximal proper subclades and at the ends. Disjoint interiors of children ensure that consecutive networks in this list meet only at a single terminal. There is no inter-child cycle, and terminal connectivity requires every component in the chain to connect. Thus their series union has A=∏T_i and B=∏C_i.

If the enclosing chord has weight w, adding it is legal exactly in forests of the chain that do not already connect the terminals. The two output registers are
```
T = A + w(A−B)
C = B + w(A−B).
```
Use w=0 for a clade that carries no weighted chord. The root has no enclosing chord: identifying its two terminal vertices kills exactly the subsets that contain a path between them. Its cyclic forest factor is A−B. This also handles parallel chords that arise only after closing the seam. The one-level necklace formula is the case (T_i,C_i)=(1+c_i,c_i). Compress each nonempty gap to one disconnected piece, so there are O(g) operations for a g-leaf laminar hierarchy after the interval tree is formed. This is an arithmetic-operation count, not a bit complexity claim.

## Exactly what one register loses

Consider six consecutive leaves. One network has two consecutive triple chords of weight one; it has (T,C)=(4,1). Another network has only the six-leaf chord, of weight three; it has (T,C)=(4,3). Add a weight-one complement triple, then close the root on nine leaves. The factors become 7 and 5. In general, a complementary chord of weight v closes the seam with total (1+v)T−vC. The open total plus this one marked closure, for any known v>0, recovers both registers. Hence equality of the two registers is necessary and sufficient for substitution into any surrounding clade tree, whereas equality of the open count is insufficient.

For nonnegative weights, r=C/T is the connection probability under weighted forest sampling. At each node with s=∏r_i, the exact correction to independent multiplication is T=(1+w)A·(1−[w/(1+w)]s). At the root it is 1−∏r_i. This gives depth-by-depth prices with no enumeration of forest subsets and an explicit place to insert one marked connectivity query. It does not establish descent between different primes or strengthen the normalized Euler bound on its own.

Exact replay compared both open and closed counts against direct weighted subset enumeration: 2,304 checks on generated laminar interval instances with up to nine leaves. The formulas above are independent of the replay.

## Three archive lenses

* [Cusp passports](https://github.com/eliottcassidy2000/math/blob/4ad683b984bec9f05d72b25921e6b4e765be041b/04-computation/planar_jc48_sep06_cusp_passport.py): inertia can preserve labels that do not survive a named transport. Here equal open totals similarly lose the two named terminals, and one marked closure is an exact recovery probe.
* [Two-sided Steiner shadows](https://github.com/eliottcassidy2000/math/blob/4ad683b984bec9f05d72b25921e6b4e765be041b/research/gilbreath-crown-two-sided-shadow-capacity-steiner-equality.md): combined chain budgets can hide incidence. Here there is a minimal explicit example: equal total mass 4 gives different seam deductions 1 and 3.
* [Egyptian-fraction endpoint debt](https://github.com/eliottcassidy2000/math/blob/4ad683b984bec9f05d72b25921e6b4e765be041b/07-reflections/lrc-egyptian-q-bridge-s397.md): a factorization can turn a global condition into a residual one. Here the exact residual is multiplicative: series multiplies C/T, and a closing chord charges its product with w/(1+w). This is an analogy, not a claim about runner coverage.
