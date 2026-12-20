# Admissible one-jump ramps at every integer deficit

For n≥2 and d≥1 let H>2(n+d), and take i to be a submask of n−1. The n+1 half-gaps

    H−i, H−i+1, …, H, d, d+1, …, d+n−i−1

have apex H−1−d and smaller endpoint distance min(i,d+n−i−1) from {0,H}. Every first difference is 1 except at index i, where it is H−d. Subtract their common 1; the remaining computation is a binary Rule 90 impulse multiplied by H−1−d. Lucas reads the impulse at the apex exactly when i is a submask. The optimal i within this chart is therefore an allowed submask closest to (n+d−1)/2.

This extends the [d=1 one-seam ramp](https://github.com/eliottcassidy2000/abstract-structures/blob/c5cc66a6f09b8bdb9d4d01975e13e70e71f3cc6f/abstract-concepts/gilbreath-cycle-ramp-only-mod5-obstruction.md) to any integral deficit from the top positive-gap cap H−1, without requiring a growing primorial. Mark the site just after H. The two arm offsets are j(j−1)/2−jH and j(j−1)/2+jd. Apply z=8·offset+(2d−1)²; their images lie in the squares and squares−D, where

    D=(2H+1)²−(2d−1)²=4(H−d+1)(H+d).

For odd prime q≥7 these two full images always miss at least one residue: for D≠0 the number of misses is (q−3+χ(D)+χ(−D))/4, and for D=0 it is (q−1)/2. The character sum calculation is the same as in the d=1 proof. Thus choosing H≡d−1 or −d modulo 15 suffices at 3 and 5, and all the other primes already pass. Such an H lies within 15 of the stated lower threshold. When the arms fill their respective quadratic images, the exact small-prime conditions are D=0 mod 3, and D=0 or square mod 5; truncating them can only relax these conditions.

For a nested version, fix B a power of two, choose H>2(2B+d) in either allowed residue class, and take i=B. Every depth B+1≤n≤2B then passes the same decoder and has score min(B,d+n−B−1). All prefixes use the *same marked legal start phases* for any finite wheel: take the common misses of the two full quadratic images, which do not depend on n. This gives the [nested dyadic ramp](https://github.com/eliottcassidy2000/math/blob/0efe1370c095259a69cad966dd1493d540bbc1f0/research/lagrange-gilbreath-primorial-nested-dyadic-ramps.md) for every d and with a cap only linear in B+d, rather than a primorial. At a dyadic depth n all i≤n−1 are available, and the maximum score in the chart is min(n−1,floor((n+d−1)/2)).

These are actual difference identities and all-prime-admissible templates, not a claim that the gaps occur on consecutive primes or that the ramp is optimal outside its chart.
## Exact minimum cap for the whole nested block

For B≥4 the smallest cap retaining every endpoint score of the large-cap nested chart is the first H≥2B+d−1 for which
```
    (H−d+1)(H+d)=0 mod 3,
    (H−d+1)(H+d) is 0 or a square mod 5.
```
The size threshold is necessary: the final right gap is d+B−1, and its distance to the far endpoint H must still be at least B. At and above that threshold the left endpoint has distance B, and the right endpoint at every earlier prefix has distance min(d+n−B−1,H−d−n+B+1), so all the stated scores hold. The Lucas calculation only needs H−d>1, which also follows. At the longest prefix both arms fill the quadratic images mod 3 and mod 5 because B≥4. Hence the two finite tests are necessary as well as sufficient, and that one admissible word covers all its prefixes.

The extra over 2B+d−1 is at most **8**, and this is sharp (d=11 mod 15 and B=8 mod 15). In column order B mod 15 = 1,2,4,8, the extras by d mod 15 are
```
 0   1 2 2 0
 1   0 1 1 1
 2   4 2 4 5
 3   1 0 1 0
 4   1 1 0 2
 5   1 2 7 2
 6   2 0 1 3
 7   0 1 3 1
 8   1 2 1 2
 9   1 0 1 2
10   1 1 0 2
11   7 5 1 8
12   4 2 2 0
13   0 1 0 1
14   1 5 1 2
```
For replay take the least nonnegative e such that H=2B+d−1+e passes the two displayed tests.
