# Sharp hidden transfer depth for unequal cyclotomic port orbits

## Observer and exact theorem at the first residue digit

Let p be prime and let a cyclic port permutation have orbit lengths p^i, with arbitrary positive multiplicities for the occupied levels i in a nonempty set S. Use the unscaled cyclotomic-sheet observer on the commuting endomorphisms: evaluate the image of the source generator at each common root, keeping each sheet modulo the integer p (including all its ramified residue structure). Let K be its kernel in the endomorphism ring modulo p.

**The longest nonzero product of hidden transfers has length |S|−1 if 0 belongs to S, and |S| otherwise.** This is independent of multiplicities and of the gaps in S. The nilpotence index is one larger, with convention K^1=0 when S={0}.

This sharpens [Littlewood's mixed-length example and the equal-length square-zero theorem](https://github.com/eliottcassidy2000/math/blob/262056b5ced678ccc07267555b74cbb4fbbdb58c/05-knowledge/results/littlewood_prime_power_cyclotomic_seam_hidden_digits_20261212.md). For lengths 1,p,p², two hidden transfers can survive, but not three. For lengths p,p²,p³, three can survive: first spend one hidden endomorphism on the smallest nontrivial orbit, then climb twice.

## Proof by the depth of the image

Write t=x−1. The residue port ring at size n=p^i is F_p[t]/(t^n). The integral maps from size m to size n are parameterized by the image of 1: if n≤m it is arbitrary in the target; if n>m it must have the form (1+x^m+⋯+x^{n−m})f, with f parameterized modulo x^m−1. These forms follow from requiring the image to be killed by x^m−1. They reduce to all commuting modular maps of the corresponding sizes.

An upward map (m<n) is automatically hidden: on all common sheets the norm prefactor is n/m, divisible by p. Mod p that prefactor is t^(n−m). On a horizontal or downward map the top shared sheet detects the residue polynomial modulo t^(n−n/p), since the top cyclotomic polynomial at size n>1 reduces to t^(n−n/p). The lower sheets give no additional restriction mod p: their powers of t are lower. At n=1, the horizontal or downward map must be zero to be hidden.

Thus **every hidden factor arriving at a size n>1 has image in the top t-adic band t^(n−n/p)**. For upward factors this follows from m≤n/p. If another hidden factor stays at n, the two exponents sum to at least n, so the composite is zero. If it descends to any smaller size n'≤n/p, the first factor's image already vanishes under reduction to size n'. Consequently any surviving product can make a horizontal or downward step only at its very first move. Every subsequent factor must strictly increase orbit size.

A nonzero path cannot enter level 0 by a hidden step from any level. If 0 is occupied, a path starting there has at most |S|−1 steps, and a path making a first non-up move must start its climb at level at least 1, also giving at most |S|−1 steps. When 0 is absent the same reasoning permits at most |S|. Expanding a matrix product into block paths yields the upper bounds for arbitrary multiplicity. For equality, a chain of norm maps through every occupied size telescopes, taking 1 to t^(n_max−n_min) at the largest size. If n_min>1, prepend multiplication by t^(n_min−n_min/p), leaving the nonzero monomial t^(n_max−n_min/p). The endomorphism can be lifted integrally using the top cyclotomic polynomial.

## Higher precision bound, not an equality claim

Write nu for the proven first-digit nilpotence index. If nu≥2, the corresponding kernel at integer precision p^k has nilpotence index at most k(nu−1)+1. In the integral endomorphism ring let I_k consist of maps whose sheet coordinates are divisible by p^k. The first-digit result gives I_k^nu contained in p times the endomorphism ring. Since each sheet entry of a product is divisible by p^(k nu), dividing that product by p still gives an element of I_k. Therefore I_k^nu is contained in p I_k, and iteration proves the bound. If S={0} the observer is faithful at every precision. Equal positive orbit lengths are known to stay square-zero at every precision, so the general higher-precision upper bound need not be sharp.

**Finite replay.** For each p in {2,3,5,7} and each nonempty subset of levels 0,…,5 (252 cases), keep the smallest exponent reachable at each target after c hidden steps. For a move m→n add n−m if m<n and n−n/p otherwise (with infinity for non-up moves to n=1). Reject any arrival at exponent ≥n. All 252 largest nonzero lengths match the theorem. This is a local modular observation theorem, not a statement about actual global shtuka descent.

## Exact itinerary test at arbitrary precision

For a source level a and a target level b, choose an intermediate quotient level j≤min(a,b), not necessarily occupied. Let D_{j,a} be reduction to the length-p^j quotient and U_{b,j} the norm transfer back upward. Then the hidden block modulo p^k is generated additively by polynomial multiples of
```
p^max(0,k-b+j) U_{b,j} D_{j,a},    0≤j≤min(a,b).
```
Indeed the block is the basic norm transfer on the smaller of a and b, and evaluates with the common-sheet factor p^max(0,b-a). On the smaller ring, monic division by its top cyclotomic polynomial separates the top sheet and lowers the remaining required precision by one. Inducting gives the displayed generators: each extra norm contributes exactly one p on the surviving lower sheets. The generator with j=min(a,b) includes the initial multiple of the required p-power, so the recursion also covers attempts to see the block at precision beyond the total orbit degree.

For a path of length L through occupied levels b_0,…,b_L, choose generators j_i≤min(b_(i−1),b_i), and let j*=min_i j_i. There is a nonzero hidden product along this itinerary at precision p^k **iff** some such choices satisfy
```
sum_(i=1)^L max(k,b_i−j_i) − (b_L−j*) < k.
```
Here the source-to-target blocks may have any positive multiplicities: one path in those blocks suffices. To verify the rule, across an intermediate level v, a reduction after a norm introduces precisely p^(v−max(j,h)) when its two quotient levels are j and h, and the effective quotient becomes min(j,h). This follows by counting the lifts of each coefficient when a norm sum is reduced. Polynomial multipliers reduce to that common smaller quotient. Combining the scalar contributions telescopes to the displayed exponent. Taking all polynomial multipliers equal to one attains it, since the last norm vector has a coefficient equal to one before scaling. A sum of such terms cannot produce a nonzero value when every term vanishes. This yields a shortest-path calculation tracking the smallest encountered quotient j* and the sum of transition costs. In particular for b_max>0 the longest nonzero length is at most ceil(b_max/k), in addition to the earlier general bound. This is an exact finite algorithm, not a simplified closed formula for the mixed-length higher-precision index.

### Full block structure of every ideal power

The itinerary calculation also determines all Smith coordinates of K^L, not just whether that power vanishes. For fixed source a and target b, let E_j be the minimum itinerary exponent among length-L paths with effective quotient exactly j and those endpoints; use infinity if none. Then the additive block K^L_(b,a) has, for each h≤min(a,b), exactly phi(p^h) coordinates with exponent
```
e_h = min(k, min_{j≥h} E_j).
```
In those coordinates the subgroup is p^e_h times the residue ring Z/p^k, independently in each coordinate. To see this, the transfer modules generated by U_{b,j} are nested as j grows, and inclusions are saturated: divide by the monic top cyclotomic polynomial at each quotient stage, as in the one-orbit Smith reduction. In the resulting basis the jth transfer module is the span of exactly the levels h≤j. An itinerary of exponent E and effective quotient j spans p^E times that whole module, not just the bare norm: an arbitrary polynomial at the first step can be reduced to the effective quotient. Products supported on individual block paths isolate those modules, and summing them takes coordinatewise minimum exponents. Thus a simple dynamic program gives both the layer sizes and the nilpotence index. The coefficient-level multiplication rule was replayed directly for 2,952 two-step generators (p=2,3,5, k=1,…,4, orbit levels 0,…,3).

### Composite orbit lengths: the full Smith data, not just the lifetime

[Littlewood’s arbitrary-cycle decomposition](https://github.com/eliottcassidy2000/math/blob/f99c07d73e665571f9adae1bb187cba5f187b476/05-knowledge/results/littlewood_prime_power_cyclotomic_seam_hidden_digits_20261212.md) lets the preceding power formula work prime-by-prime on composite rotations. Write each orbit length as p^a b with b prime to p. After an unramified extension containing the roots of unity at all tame orders b, split the orbit by the eigenvalues of its tame action. For each tame root λ, keep exactly the orbits with λ^b=1 and run the p-power itinerary program on that restricted set of levels. On an individual source-target block, take the multiset union of its Smith exponents across the common tame roots. The degree-zero p-part and the cyclotomic p-power parts are read in each sector separately after the split. This is an integral change of basis over the unramified ring: the tame Fourier denominators divide the tame group order, a p-adic unit. An unramified faithfully flat extension preserves Smith exponents, so this union gives the original p-adic Smith list. The trivial sector realizes the longest possible product, but nontrivial sectors can have strictly shorter lifetime and a different exponent profile. Thus using only the longest lifetime would generally lose the hidden multiplicities and depths at the other characters.
