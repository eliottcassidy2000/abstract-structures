# Cubic prime-wheel lifts: exact critical-fiber collision law

This is a local arithmetic refinement of the [integer cubic wheel classification](https://github.com/eliottcassidy2000/math/commit/f0b8b4630ae4564159f7078d930ec92e98b6ae66). It does not assert prime adjacency or any bound for the wall anchored at 2.

Let F(X)=aX³+bX²+cX+d and let p>3 be prime with p not dividing aD, D=b²−3ac. Write χ for the quadratic character mod p and s=1+χ(D). For independent uniform x,x' mod p^k, k≥1, the exact probability of F(x)=F(x') mod p^k is

    [2p−χ(−3)−s + s(k−1)(p−1)] / p^(k+1).

The all-lifts image statement misses the extra term: every occupied residue mod p still lifts, but a two-root class gets increasingly uneven inside its lifts. With s=0, there is no excess at any depth.

## Exact local fiber law

For a critical point r mod p lift F'(r)=0 to a p-adic root ρ; F''(ρ) is a unit since D is a unit. Set v=F(ρ), u=F''(ρ)/2, a unit. Then F(ρ+z)=v+u z²+a z³. On z in p Z_p, put w=z(1+(a/u)z)^(1/2), using the unique square root congruent to 1 mod p. This is a bijection at every p-power: the change is the identity mod p, and each successive digit is taken with unit derivative congruent to 1. In this branch F=v+u w². The other preimage branch on the same mod-p target class is simple, giving precisely one root per lift.

For y ≡ v mod p, put t=(y−v)/u mod p^k. The total number of preimages is 1+R:
- t=0: R=p^floor(k/2).
- t has valuation 2j<k, j≥1, and its unit part is a square mod p: R=2p^j. There are (p−1)p^(k−2j−1)/2 such targets.
- All other t: R=0.

Hence E R=1 because the branch domain and target class both have p^(k−1) residues. E R² equals p^(2floor(k/2)−k+1)+2(p−1)floor((k−1)/2)=1+(k−1)(p−1).

Every noncritical fiber lifts with its original size. Critical target classes are distinct when both exist and have mean square fiber size 4+(k−1)(p−1). The base ordered collision count is 2p−χ(−3)−s: there are p self-pairs, and all distinct pairs lie on the collision conic for the depressed cubic, which has p−χ(−3) points, s of them diagonal. Multiplying the base count by p^(k−1) and adding the critical contribution gives the displayed probability after division by p^(2k).

## Cross-checks and scope

- The [Hall polynomial wheel rule](https://github.com/eliottcassidy2000/math/commit/cf4fee25fe36aafd6eae810a37b53b2a22c0c20a) uses only support. Replacing support by the number of *available index residues* is different: the exact weights above decide how many, including the extra critical channels.
- The [six-prime span-170 witness](https://github.com/eliottcassidy2000/math/commit/820b9025856ecd51c00c2c10423015fac1ee5731) is about actual consecutive primes. This lifted count does not certify another such block.
- The [programmable late-apex construction](https://github.com/eliottcassidy2000/math/commit/5f3c96d735c6aad8beb16cf4e9f8619b112151bd) illustrates why stronger local weights should not be confused with a statement about the anchored wall.

Exact replay: enumerate every output of x³+u x for u=1,…,p−1, p=5,7,11,13,17,19,23, through k=4 for p≤11 and k=3 otherwise. All 284 coefficient/precision cases and 703,132 target cells passed the second-moment and critical histogram checks.
