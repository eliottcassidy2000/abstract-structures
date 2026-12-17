# Exact four-gate density on the cubic lag, and one reflected defect in the binary collar

## The cubic lag: two versus four forbidden classes

[Riemann's sharp lag](https://github.com/eliottcassidy2000/math/blob/f52ae4813bb6e1a2de9ae081d19e504020ea3b4a/research/twin-chowla-balanced-root-sharp-cubic-short-lag.md) has h=2k(k+2), q=h(h²−1)/2 for odd k≥3. Put a=k(h+1), b=(k+2)(h−1), c=k(h−1), d=(k+2)(h+1). The pairwise coprime blocks k,k+2,h−1,h+1 give ab=cd=q, gcd(a,b)=gcd(c,d)=1. An odd start n in the root a|n, b|n+2 lies in one progression of step 2q. The translated start n+2h lies in the root c|n+2h, d|n+2h+2: k and k+2 divide h, and c,d use the congruences h=1 mod h−1 and h=−1 mod h+1. Write L for the four respective quotients, and call a start admitted if all four are squarefree.

The exact local numbers of forbidden residues of the progression parameter modulo p² are 0 at 2, exactly 2 at all primes p|q, and exactly 4 at all other odd primes. This does not require squarefree q.

* At 2 all quotients are odd. At odd p not dividing q, the slopes are units. The four numerator offsets 0,2,2h,2h+2 are already distinct modulo p, since q contains the full odd part of h(h−1)(h+1).
* At p^e exactly dividing q, exactly one quotient at each start takes out p^e and has slope a p-unit. The other quotient is a p-unit everywhere. The two relevant numerators differ by 2h, 2(h−1), or 2(h+1), according to which of h,h−1,h+1 is divisible by p. In each case the difference has valuation exactly e. Thus the two bad classes modulo p² are even distinct modulo p: both relevant numerators cannot vanish modulo p^(e+1) at the same parameter.

Consequently the density is exactly
```
D(q) = product_{p|q}(1−2/p²) · product_{p>2, p∤q}(1−4/p²).
```
It depends only on rad(q) and is at least the absolute positive constant product_{p>2}(1−4/p²). In particular a repeated prime factor of q changes neither whether the local gate is open nor the local number of forbidden parameter residues.

## Exact asymptotic in growing octaves

In an octave keep both n and n+2h in (X,2X]. Let T be the number of possible starts and B=C sqrt(X/sqrt(q)), with a large absolute constant C, since each L is bounded by O(X/sqrt(q)). For X≫q, T is comparable to X/q. Truncate the prime square tests at z=c₀ log T. The CRT period exp(O(z)) is at most sqrt(T) for sufficiently small c₀. The omitted density is O(1/z). Sum the upper bound 4(T/p²+1) over z<p≤B for the tail (at most two classes when p|q); the resulting error is O(T/z+B/log(2+B)). Thus the observed density is
```
D(q) + O(1/log T + 1/sqrt(T) + B/(T log(2+B))).
```
This tends uniformly to D(q) when q≤X^(2/3)(log X)^(4/3−ε), for any fixed ε>0. In particular the error tends to zero right at X=q^(3/2). Below a small absolute constant times the logarithmic endpoint one still has a positive uniform lower bound. Compare [Hardy's squarefree family](https://github.com/eliottcassidy2000/math/blob/90bfff2c428b1316ce375cf0c68c81504cebf100/research/hardy-twin-chowla-squarefree-sharp-lag-with-primitive-gates.md), [the uniform positive-proportion sieve](https://github.com/eliottcassidy2000/math/blob/48982a91cd4d77966855374798aa420f7e254822/research/twin-chowla-sharp-lag-uniform-primitive-gate-range.md), and [the concurrent endpoint improvement](https://github.com/eliottcassidy2000/math/blob/a5e1be003b80ef5b495f9711833cdd91298437e2/research/twin-chowla-primitive-sharp-lag-uniform-squarefree-density.md). The exact Euler factors and the same asymptotic for repeated prime powers are the distinctions here.

Direct CRT and trial-square replay gave respectively 2175/3708, 174/292, 29/50 and 8/13 admitted at X=10^8 for k=3,5,7,9 (moduli 13485,171465,1000125,3881097). These ratios are finite illustrations, not sign tests. The proof counts nonzero Möbius reads but never their signs; no triangle deficit or twin-prime asymptotic follows. The sign-sector work on [private prime coordinates](https://github.com/eliottcassidy2000/math/blob/d60c221be73a733d72064df6f9d150336ba534bc/research/twin-chowla-pooled-random-prime-coordinate-splitting.md) does not automatically address these rows: all four allocated divisors exceed one, hence all the marked numerators are composite in a late octave.

## Gilbreath: exact disagreement count for one reflected defect

For a binary interior of length K=2^m, form its ordinary absolute-difference triangle. Compare the left and right boundary bits at depths s=0,…,K−1. Suppose exactly one reflected pair of positions i,j=K−1−i disagrees. Over F₂ the difference of those boundary bits is binom(s,i)+binom(s,j), since absolute difference of bits is XOR and reversal just exchanges the boundaries. The binomial is odd exactly when the binary digits of s contain those of the bottom argument. The supermask sets of i and j intersect only at K−1. Their symmetric difference therefore has exact size
```
W(i) = 2^(m−popcount(i)) + 2^(m−popcount(j)) − 2.
```
The difference of sums of the two boundary traces has magnitude at most W(i). For even m, the minimum disagreement count is 2 sqrt(K)−2, attained at middle Hamming weight, not necessarily in the middle of the strip by address. At the extreme positions the count is K−1. Exhaustive XOR replay checked 2, 8, 64 and 2048 one-defect strips of lengths 2, 4, 8 and 16 respectively. This refines the binary part of [Euclid's collision test](https://github.com/eliottcassidy2000/abstract-structures/blob/832f3aa5c14d5379080398e73e704ec3802fda3e/research/gilbreath-two-pintz-collars-exact-collision-and-pascal-parity.md) and [Cauchy's directed branch](https://github.com/eliottcassidy2000/math/blob/c39c766205942598ad1d79bdbf807cee9436d0c9/research/gilbreath-two-pintz-collar-collision-and-dyadic-branch.md), conditional on a binary interior, not a forward bound on prime gaps.

## Three archive transfers

1. [Square-sum reflection matchings](https://github.com/eliottcassidy2000/math/blob/e34a31e05585719a17565c1ab8acc35c44db7054/01-canon/theorems/THM-4510-sum-graphs-as-reflection-orbits-pythagorean-zigzags.md): two reflections compose to a translation, but allowed endpoints still matter. The cubic lag gives that translation here; the count of compatible endpoints requires the four quotient tests.
2. [Staircase partition moves](https://github.com/eliottcassidy2000/math/blob/87706e843081a0c924398e7f65a86f9cf5e53d0e/07-reflections/four-wild-constructs-lagrange-deformation-staircase-partitions-opus-S408.md): compare a small change in a Ferrers boundary with a single reflected defect. In the binary triangle the proper cost of the defect is the pair's opposite Hamming weights, not its horizontal distance from the edge.
3. [Ternary voltage Pfaffian](https://github.com/eliottcassidy2000/math/blob/cbfd67e528a0c0260473651eea1010450cfe865b/05-knowledge/results/lovasz_ternary_voltage_pfaffian_fourier_and_orientation_obstruction_20261210.md): a product description can retain support while missing the orientation signs. Likewise the four-gate Euler product counts nonzero terms, with no information about the deterministic signed sum.
