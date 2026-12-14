# Size saturation needs the largest prime factor, not the extension degree

The [reflected semigroup support theorem](https://github.com/eliottcassidy2000/math/blob/a908a4162ca9cf5abd678e72a126de6f13ebf56a/research/projective_frobenius_near_saturation_exact_semigroup_support_20261214.md) holds with the weaker hypothesis q≥P, where P is the largest prime divisor of extension degree D. In particular this applies uniformly in the exponents of D. More strongly, for prime powers D=p^e it holds for every q≥2, even q<p. Use the same notation H_h and M: a size k occurs iff both k and M−k belong to H_h, and the least number of free rational sites eliminating all holes is still p_min−1 whenever that many sites are available.

## The divisor-order move

Let A_j be the number of Frobenius cycles of length j. For any j≥2,

    j A_j ≥ q^j − sum_{i=1}^{floor(j/2)} q^i ≥ q^j − 2 q^floor(j/2).

The first inequality overcounts the sites of smaller degree, which all lie in proper subfields with degree at most floor(j/2). Instead of demanding that the initial full interval swallow a coin as big as D, process divisors by increasing size. If d is composite, a largest proper divisor e=d/p_min(d) has already been processed. Its entire stock helps bridge the step to d, with d≤e P.

## At least two distinct prime factors

Take the two smallest prime factors a<b and c=(a−1)(b−1). Their two stocks give the full interval [c,a A_a+b A_b−c] by the original argument, since q≥P implies A_a,A_b≥P. Its width is at least P−1 because b≥3, c≤(P−1)², and even b A_b=q^b−q≥q³−q. Insert all remaining prime lengths first; each is at most P. Then add composite lengths in increasing order. If the preceding e is 2 or 3, the initial width already exceeds 3P−1. Indeed q≥P≥3 and q³−q−2(P−1)²≥3P−1. If e≥4, the width is at least e A_e−2c≥eP−1: use the displayed stock inequality, q≥P, and q^e−2q^floor(e/2)−2(q−1)² ≥ e q−1 for q≥3,e≥4. The latter follows at e=4 by expansion, and incrementing e increases the left side by at least q (bound floor(e/2) by e−2 and note increment growth). In either case [c,L−c] and its shift by d join. Process each coin of that length, accumulating width. Finally insert the h unit coins.

Below c, a representation from H_h uses fewer than P copies of each nonunit prime length: each is at least a, so their total number is < c/a < b≤P. Stocks suffice. Complement gives the upper edge. The p_min−1 rule follows as in the source.

## Prime-power degrees, with no field-size restriction

After dividing nonunit lengths by p, the A_p coins give [0,A_p]. Before adding length p^j (j≥2), the scaled stock of all earlier lengths is exactly (q^(p^{j−1})−q)/p. Their full interval absorbs the new step p^{j−1} whenever q^(p^{j−1})−q ≥ p^j−p. This holds for all q≥2: writing k=p^{j−1}, the left side is at least 2^k−2, and 2^k−2≥k²−k≥pk−p for k≥5. For k=2,3,4, the possible p are respectively 2,3,2 and the inequality follows directly. Thus all scaled lengths make a contiguous interval, and reinserting the h unit coins gives exactly the bands [jp,jp+h].

The key difference is ordering the moves by divisor size. A lower-degree orbit stock becomes the budget for the next move; the full extension degree need not be paid at the beginning.

## Every size gap and a compact actual-bank decoder

[Exact largest-gap theorem](https://github.com/eliottcassidy2000/math/blob/3514328ebeaed162d71a8c88b084209bda096afd/research/projective_frobenius_exact_max_gap_and_two_prime_support_all_fields_20261214.md) computes the required free rational sites for every field and degree. [One progression per largest-prime residue](https://github.com/eliottcassidy2000/math/blob/b06c74b1e4e14bca7c1f33c20e9a00970b93e34d/research/projective_frobenius_per_residue_interval_and_linear_stock_decoder_20261214.md) gives the complete support by one lower endpoint and reflection, with a linear cyclic minimum update per prime. Two endpoint anchors suffice to recover a concrete cycle-count witness, which can be converted to actual field addresses by the normal-basis reader.
