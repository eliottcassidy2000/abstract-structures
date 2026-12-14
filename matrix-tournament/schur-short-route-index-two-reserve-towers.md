# Index-two Schur packing: delayed prime-power towers and mixed gains

The [mixed lift](https://github.com/eliottcassidy2000/math/blob/1ab02759b9397772385581746e1c7b3b43b4f0b2b/research/satake_mixed_prime_schur_orbit_lift_and_delayed_doubling_20261214.md) starts from a perfect matching at a prime. That cannot work at a prime with just two doubling orbits. One can still attain the [sharp short-hop upper bound](https://github.com/eliottcassidy2000/math/blob/5813ae3adf3ccc94f16ac886cf287054caeb969f/research/satake_short_route_three_label_gains_and_schur_orbits_20261214.md) at all powers by holding two named reserves per layer and letting them interact across valuations.

## Theorem

Let p be an odd prime with h=ord_p(2)=(p−1)/2 odd and s=v_p(2^h−1). Assume either s=1 or p≡1 mod 3. For terminal gcd p^b, put
[
W=\sum_{j=1}^{b}p^{\min(j-1,s-1)}.
]
There are O=2W odd orbits of nonzero residues and floor(O/3) disjoint Schur triples of their classes. Thus the exact optimum at either a three- or four-hop cap is (m+1)/2−ceil(W/3) for every eligible odd clock size m. It also attains the parity upper bound when p^b is multiplied by a coprime factor all of whose odd-order prime divisors are good primes in the sense of the mixed-lift theorem. In that case use the full orbit count O(g) and subtract ceil(O(g)/6).

## Two freely chosen reserves per layer

In exact additive order p^j, write ℓ=min(j,s). The order of 2 is h·p^max(0,j−s), so reduction to p^ℓ is a bijection on the doubling-orbit sets. At depth ℓ, the doubling subgroup has order h and projects bijectively to the squares modulo p. The two Legendre signs therefore give two phase fibers. Fix one representative a modulo p for either sign. Every class in that fiber has a unique representative modulo p^ℓ of the form a(1+p x) with x in Z/p^(ℓ−1), by using the unique doubling element that brings the residue to a.

Within one such fiber, x,x+2,x+1 are Schur classes: take representatives a(1+p x), a(1+p(x+2)), and 2a(1+p(x+1)). Consequently consecutive triples of phase coordinates tile all but a freely prescribed coordinate whenever the phase size is 1 modulo 3. This holds here by assumption, including the size-one case. The relation is literal in the p^j unit stratum by choosing the same three expressions there; its classes are certified at p^ℓ. Hence each stratum can reserve any one positive and any one negative orbit, independently, while packing all others internally.

## Join the reserves across valuations

Group successive additive-order layers in blocks of three, from low to high. Choose one lower reserve c in each of its two signs. For a higher layer choose a representative u in its positive sign, then v=c−u has exactly the same additive order as u and opposite leading sign, since c has strictly smaller additive order and −1 is a nonsquare. Designate the classes of u,v as the two upper reserves. One higher layer supplies the pair for each lower reserve. A last block of two layers yields one triple; a last block of one yields none. Thus the reserves give exactly floor(2b/3) new triples. The internal count is Σ_j 2(p^min(j−1,s−1)−1)/3, so the total is floor(O/3), as claimed. No simultaneous choice of unrelated lift representatives is needed.

## Examples and replay

- At p=7 or 23, s=1, so the deficit is ceil(b/3), and g=31^a·7^b has exact deficit a+2ab+ceil(b/3) by the mixed-lift count.
- At p=3511 the order modulo p is 1755: the powers with exponents 1755,585,351,135 are respectively 1,756,1578,88 there. Modulo p³, 2^1755 is 1+1781p², so s=2. The [Wieferich context](https://www.reed.edu/physics/faculty/crandall/papers/S0025-5718-97-00791-6.pdf) does not replace this local order calculation. Here W=1+3511(b−1), and g=3511^b has exact deficit ceil(W/3). There is no perfect base matching at 3511.
- At g=31^a·3511^b with b≥1, the local orders in a mixed stratum have gcd 5 (31 is coprime to 1755·3511). Mixed orbit counts are 60 times the phase size of the 3511 layer. Thus O=6a+2W+60aW and the exact deficit is a+10aW+ceil(W/3). This combines genuine mixed losses, the delayed order, and cross-valuation reserve exchange.

The literal orbit replay verified powers 1–9 for 7 and 23 and powers 1–5 for 3511. Its triple counts for the latter are 0,2341,4682,7022,9363. This is a finite reflection-clock packing theorem, not a distribution result, Satake realization, or an absolute descent construction.
