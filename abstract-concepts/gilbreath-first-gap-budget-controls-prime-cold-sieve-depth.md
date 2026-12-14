# The first-gap budget sets the useful cold-run sieve depth

This refines the [uniform actual-prime cold-run upper tail](./gilbreath-uniform-cold-run-stretched-exponential-prime-tail.md) by retaining the first gap as a size parameter. Compare the [dimension-one fifth-ramp sieve](https://github.com/eliottcassidy2000/math/blob/e1e4dc1a042d3834efc3a34015e6c16c6f03760f/research/ramanujan_gilbreath_fifth_ramp_dimension_one_quarter_power.md): that is a lower bound on admissible shapes, whereas this is an upper bound on actual consecutive-prime starts.

**One useful form.** For any fixed A>0, the number of primes P in [X,2X] that have first gap at most (log X)^A and start at least floor((log X)^(4/5)) successive full-gap changes of magnitude exactly two is

    O_A(X exp(−c (log X)^(4/5)))

for some c>0. The same conclusion holds under the much wider allowance g≤exp((log X)^(1/100)), with a possibly different c. This is a restriction only on the first actual gap, not an assumption about all prime gaps. All subsequent gaps in the observed run are within 2k of it by the cold rule.

**General bound.** Let L=log X, k the number of observed labels (so k−2 cold comparisons), G the first-gap cutoff, and take some fixed 0<b<100/123. Suppose k→∞, k=O(L^a), and that

    k log(k(G+k)) = o(L^b log L).

Then the number with g≤G is

    O(X G exp[−(log(1/(1.230b))−o(1))k]).

The statement is useful in particular when log G=o(k), or is a sufficiently small fixed multiple of k. Without a first-gap restriction, one may add X/G+1, by disjointness of consecutive-prime intervals. The cutoff-dependent estimate is not an improvement on the preceding unrestricted count for every choice of G.

**Proof.** The [one-step integer sign weights](https://github.com/eliottcassidy2000/math/blob/deae40c54336f82e2c48aaebe9594b39d7a1551f/research/gilbreath_cold_sign_wheel_integer_weights_20261214.md) give O(1.230^k) candidate signs for actual labels above 11. For each sign word and g≤G, the distinct offsets h_i=ig+c_i have span O(k(G+k)); any word that makes a gap nonpositive is discarded. The pair-product D therefore satisfies log D=O(k² log(k(G+k))). Sift the base prime by primes L^b<p≤L/10: the finite product modulus is ≤X, and all actual labels exceed the sieve primes. Mertens' theorem gives reciprocal mass log(1/b)+o(1); charge the lost local classes to actual pairs to get exceptional mass at most

    log D/(L^b log(L^b)) = o(k).

The survivor count for this fixed word and g is consequently O(X exp[−(log(1/b)−o(1))k]). Sum over the sign menu and g. To obtain the two examples take k≈L^(4/5), and b=13/16, which exceeds both 4/5 and 4/5+1/100 while 1.230b<1. In both examples log G=o(k). More generally any power a<100/123 works with a first gap bounded by a fixed power of log X.

This estimate cannot certify occurrence of a particular pattern or exclude exceptional starts. Its additional information is where a genuinely large first gap must be charged if a proof tries to infer rarity from the cold sign grammar.
