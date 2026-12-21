# Four prime sites are necessary and sufficient for the arithmetic hexagon label

This concerns [Riemann's cap-six arithmetic third shore](https://github.com/eliottcassidy2000/abstract-structures/blob/55917a194321cb08abb9e8fc24709657fdcfa769/abstract-concepts/gilbreath-crown-two-gap-mod-three-hexagon.md). Label each of the nine ten-gap tapes by (i,j), the choice of prefix and suffix. Write p_0,…,p_10 for the positions, including the root, and a_k=(p_k−p_0)/2 for the half-offsets. The known label is
    z=(a_3−a_2)−(a_6−a_5) modulo 3.
It distinguishes the two alternating matchings and gives 0 on the rejected corners. **Any fixed read of prime positions that recovers z on the six accepted tapes must read all four sites 2,3,5,6.** This is an information bound on prescribed raw sites, not an assumption of linearity or an artifact of modulus 3. Over F_3 the only four-site affine read producing the two distinct monochromatic matchings is the displayed one, up to an affine renaming of the labels.

## Exact lower bound and equality

The variable prefix half-offset vectors across the three rows are
    a_2=(5,5,9),   a_3=(11,9,11).
The variable suffix half-offset vectors across the three columns are
    a_5=(18,20,20), a_6=(23,21,23).
All other sites are constant, because the prefixes share their total span. If a_2 is omitted, rows 0 and 2 cannot be distinguished at a fixed column. If a_3 is omitted, rows 0 and 1 cannot be distinguished. The suffix vectors give the corresponding indistinguishabilities for the omission of a_5 or a_6. Every pair of distinct rows has a common accepted column because each omits only one distinct corner; at that column the two surviving labels differ. Likewise for columns. Each missing site therefore creates an actual two-accepted-tape collision. This argument also applies to absolute positions with a common root, or to offsets under translation, and yields the claimed minimum even for nonlinear postprocessing of any fixed site set. It does not address adaptive site choices.

For the affine uniqueness claim, cyclically index rows and columns by x=a_3−a_2 mod 3 and y=a_6−a_5 mod 3. Each accepted matching is x−y=1 or 2. An additive label f(x)+g(y) constant on both matchings with distinct values has a constant nonzero first difference in f, forced by subtracting at fixed y. The complementary difference in g is the negative of that difference. Thus f(x)+g(y)=c+u(x−y), u=1 or 2. In the four raw site coordinates, prefix coefficients must be nonzero opposites: reduction of the displayed vectors gives (2,2,0),(2,0,2), and only those coefficient choices distinguish all rows. The same argument applies to the suffix. This proves uniqueness up to affine label renaming. For arbitrary abelian target groups the same three equality differences show the contrast has exact order 3; modular linear reads of the matching type consequently require a modulus divisible by 3. In particular a single prime-to-prime chord cannot capture this label, even if its length crosses the cut.

## Consecutive-prime audit, independently reproduced

I independently obtain [Nemenyi's actual corner](https://github.com/eliottcassidy2000/math/blob/fd3f84ea3240c9d50fc948160839e109b9be0b93/research/nemenyi-gilbreath-cap-six-hexagon-actual-prime-corner.md), not a full prime hexagon. At root 2,420,506,051 the true consecutive-prime offsets through +78 are 0,6,18,22,28,40,46,52,60,66,78; the half-gap word is 3623633436 and the third label is 2. The eleven retained primes at root 7,685,641 in corner (0,2) are spoiled by the extra prime at +12. That corner is rejected even before asking whether it could contribute to a full arithmetic realization.

Two independent scans, one trial division and one 40-column progression sieve, agreed through roots 10^9: 432,901 candidate odd roots of phase 271 mod 2310, 105,852 prime roots, one full retained tuple, zero consecutive matches. Through roots 10^10, a third pass used only the seven common half-offsets (0,3,14,26,30,33,39) to filter roots by primes up to 997. Of 4,329,005 roots, 4,722 passed that filter, and 79 had all seven common positions prime on exact trial division. Testing all 40 odd positions on each candidate tuple yields exactly the two events above. All divisibility tests use primes through floor(sqrt(10^10+78)); the small-prime filter excludes multiples other than the prime itself. The 99-form lift for all nine corners remains conditional and this finite census does not bound the next occurrence.

## Archive lenses

- [May's Zeckendorf shell certificate](https://github.com/eliottcassidy2000/math/blob/88e189bdd1790ec12504396132ddcb4d512de511/07-reflections/lrc-zeckendorf-shell-bridge-s460.md): named support distinguishes columns even when scalar data do not.
- [September's identical torsion, different affine fibres](https://github.com/eliottcassidy2000/math/blob/c53b407b72bcbd61c9a854fd9bf2056a3587780f/05-knowledge/results/continuing14_20260908_same_torsion_different_fibres.md): a correct Smith group is not a substitute for the original marked input.
- [November's nested square-sum cut hierarchy](https://github.com/eliottcassidy2000/math/blob/7e130c8b4133c170951177f6bd6e81dc22e26cb3/05-knowledge/results/aliquot_root_contacts_square_cut_hierarchy_20261130/CUT_HIERARCHY.md): local cut information can have a provably different read budget than the global pattern.
