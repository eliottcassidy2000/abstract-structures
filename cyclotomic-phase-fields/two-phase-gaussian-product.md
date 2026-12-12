# Two signed phases turn the heat optimizer into a Gaussian product problem

For a prime p≡1 mod 4, let K be the real subfield fixed by the four units {±1,±i}, where i²=−1 mod p. Its degree is (p−1)/4. For p≥13 its minimal conductor is p. By the [essential-conductor optimizer](https://github.com/eliottcassidy2000/math/blob/1892f9978ef05bf4a622d2d22661cd822a1ff70e/05-knowledge/results/cyclotomic_heat_conductor_compression_exact_visible_cost.md), its exact visible fixed mass is
```
2p · min { ab : a,b odd positive, a²+b² ≡ 0 mod p, p∤ab }.
```
The common growing filter in an optimal realization can be taken to be that minimum product.

Indeed the coset containing 1 has odd representative pair (1,b), b<p, so the best possible weight is already below p. No reflected candidate 2p−t can improve it, as all such candidates exceed p. The optimum is therefore the least lcm of odd representatives from a paired coset. If their gcd g>1, divide both by g: the quotient pair belongs to another paired coset, has odd positive representatives below p, and decreases the lcm. Thus the minimizing pair is primitive and its lcm is its product. Conversely any pair beating the anchored bound b<p automatically has both entries below p and supplies a legal coset, and any odd pair with a²+b²≡0 belongs to the required coset. Repeating the two sizes pa,pb a total of b,a times respectively with filter ab gives the upper bound.

## Why 89 has an unanchored optimum

At p=89 the coset containing 1 has odd mate 55, since 34²≡−1 and 89−34=55. But 3²+13²=2·89, and the product 39 wins. To certify minimality assume a≤b and ab<39. Then a is 1,3, or 5 (a≥7 is too large). At a=1 the least odd mate is 55. At a=3 the least odd mate is 13 since 3·34≡13 mod 89. At a=5 only b=5 or 7 have product below 39, and neither square sum is 0 mod 89. Thus mass is exactly 2·89·39=6942, attained with filter 39, thirteen fixed blocks of size 267 and three of size 1157. This exhibits a real benefit from optimizing over cosets rather than always anchoring at phase 1.

The norm divisibility a²+b²≡0 is the Pythagorean/Gaussian axis; the minimized product ab is the rectangular price axis. The proof uses the established heat model and does not claim an unmarked torus-knot or prime-production equivalence.
