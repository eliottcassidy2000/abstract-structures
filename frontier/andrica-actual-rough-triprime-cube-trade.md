# An actual rough-triprime cube trade inside an Andrica-width window

The 3-by-3 Lo Shu trade does not exhaust the possibilities: the eight-product cube also occurs, with twelve distinct prime labels and no folds. This is a pure occurrence result, not an example of a prime-free interval.

Set n=100000000000011. The following off-diagonal entries are **offsets** to add to n; a dash is not a factor.

```
    -  -3508   -214   3722
 -970      -   2552  -1582
 1658    482      -  -2140
 -688   3026  -2338      -
```

Every row and column has three prime entries and zero offset sum. Compare the four row products against the four column products. Their total products agree since each of the twelve factors appears once on each shore. All eight triple products are different. The incidence graph joining a row and column through their common factor is K4,4 minus its diagonal matching, i.e. the cube. Oddness and exact arithmetic also give equal sums of the four product marks on the two shores; in this construction that can be checked directly.

The product marks, rows first then columns, are:

```
1000000000000329999998689779100002650023103
1000000000000329999999502219900003861387607
1000000000000329999999621991899998248222607
1000000000000329999999245223100004784426023
1000000000000329999999791875900001083586567
1000000000000329999998915283099994764148223
1000000000000329999999398799100001210712503
1000000000000329999998953255900012485612047
```

Their span is 1102096799998433563464. Put P=1000000000000329999998689779100002650023102, one less than the smallest mark. The integer comparison (max(P_i)-P)^2 < 4P certifies that the whole board lies in (P,(sqrt(P)+1)^2). For every factor q we checked q^4 > 10,000 max(P_i); all marks lie below e^100, so these factors exceed P^(1/4) sqrt(log P). The center P is not asserted to be prime.

## Reproduction

Search for zero-sum triples in a narrow list of primes around n, then pick first two rows (a,b,c) and (d,e,f) in offset notation. The third row (g,h,i) requires i=−c−f and h=−i−g; the fourth is immediately forced as (−d−g,−a−h,−b−e). Test just these named addresses, then check that all twelve entries and all eight products are distinct. The final twelve primalities were verified separately by trial division through their square roots.

Archive connections: [27/125 affine ports](../abstract-concepts/27-125-affine-lift-and-octahedral-ports.md) distinguish physical factor locations from abstract ports; the [folded divisor cube](https://github.com/eliottcassidy2000/math/commit/ea44263007b02dc5052521b4346844794bf6e033) retains the full factor incidences; [signed paired Ferrers ownership](../abstract-concepts/crt-opposite-pair-partitions-force-signed-ferrers-diagrams.md) motivates keeping row and column roles distinct. This realizes the unmarked-repeat-free cube left by Riemann's small-parity cut test and extends the actual three-row witnesses independently.
