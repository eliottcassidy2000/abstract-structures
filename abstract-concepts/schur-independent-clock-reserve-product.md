# A product theorem for odd doubling clocks with simple reserves

Extend the [two index-two prime towers](https://github.com/eliottcassidy2000/math/commit/9bacd162a2ee58f34923a90031eb954596621afe) to any number of independent clocks. Let g be a product of pairwise coprime odd moduli g_i whose orders ord_(g_i)(2) are odd and pairwise coprime. Suppose the nonzero doubling-orbit set of each factor has a packing of floor(O_i/3) Schur triples, leaving r_i=O_i mod 3 orbits, and when r_i=2 those reserves can be chosen opposite to one another (indices are never self-opposite because the order is odd). Then the whole g attains floor(O(g)/3), with
    O(g) + 1 = product_i (O_i + 1).
In particular this proves the sharp three- and four-hop formula for any number of pairwise independent, stable index-two prime-power clocks.

## Recover the product, not just its counts

Because the orders are coprime, the global generator 2 can independently execute any chosen local power in each coordinate (CRT on the exponents). Thus a global orbit is precisely a tuple of local orbits, including their zero sites. Additive identities also compose coordinatewise. If part of a factor's orbit set is covered by triples, lift each of those triples through every tuple of as-yet available sites in the other factors, putting the same class b in each slot there. It is legitimate because b+b=2b, and 2b is in the same class. Remove the covered tuples and iterate over factors. Only the product of local reserves and zero sites remains. Each preceding move consumes three different global classes.

If some factor has two opposite reserves {U,-U}, use its three states {0,U,-U} as rows. For every nonzero tuple B of the other reserves take (U,B)+(-U,B)=(0,B) as a class relation. This covers all three rows in every such column, leaving just two opposite global reserves beside the global zero. It is sharp by cardinality.

If no factor has two reserves, every surviving nontrivial coordinate has exactly {0,U}. The coordinatewise Schur rule is Boolean union, realized by U+U=2U in the same class. For two coordinates, group the three nonempty lane choices (10,01,11) into one triple over each fixed setting of all the other coordinates (those also use b+b=2b). Remove those triples and continue with the two coordinates set to 00. At the end, no nonzero site remains for an even number of binary coordinates, and one remains for an odd number. This is sharp because the residual product has respectively 2^k−1 ≡0 or 1 mod3. Thus no high-dimensional matching search is necessary.

## A genuinely unbounded family

For a stable index-two odd prime p, ord_p(2)=(p−1)/2 is odd and ord_(p^j)(2)=p^(j−1) ord_p(2). Every positive additive-order level then has exactly two opposite classes. Three levels tile: use the two upper opposite pairs to hit the two lower classes, as in [height absorption](https://github.com/eliottcassidy2000/math/commit/ef19ae348486a92dbd6681274abb12af78007807). A pair of leftover levels tiles one triple and leaves one chosen lower class; a single level leaves its opposite pair. This proves the reserve condition with O_i=2a_i on p_i^a_i.

For example powers of 7, 23 and 167 are independent at every height: their initial orders are 3,11,83, and none of these primes overlaps the growth bases 7,23,167. At g=7²·23²·167² there are 124 nonzero orbits, of which 123 pack. All three prime factors have imperfect strata; the mixed behavior is set by the Boolean residual product rather than the cubic-character criterion. The independence hypothesis is essential to the argument: pairwise coprime moduli alone do not let one align the powers of 2 independently.

The [short-hop orbit upper bound](https://github.com/eliottcassidy2000/math/commit/5813ae3adf3ccc94f16ac886cf287054caeb969f) then makes the construction exact: (m+1−O(g))/2+floor(O(g)/3) for either cap.
