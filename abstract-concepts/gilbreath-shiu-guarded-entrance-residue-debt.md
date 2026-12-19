# Arbitrarily long genuine prime runs with a shielded Gilbreath terminal

This is an unconditional single-rail advance over the [arbitrary lattice feed](https://github.com/eliottcassidy2000/abstract-structures/blob/140c29fa3dc5090dbe088ecabf5ab22041082b46/abstract-concepts/gilbreath-arbitrary-lattice-feed-and-prime-witness.md). The starting prime and the whole feed are genuine; an observation-equivalent mate is only synthetic. No claim is made about arbitrary off-run prime probes or a genuine pair of rails.

## Guard the entrance, not the feed

Given any integer D≥2, take distinct odd primes ℓ_j not dividing j for each j with 1≤|j|≤D−1. Put H=∏ℓ_j, and by CRT select the odd reduced class a modulo 2H satisfying a≡−2j mod ℓ_j. Every class a+2j with 1≤|j|<D is now prohibited for primes greater than max ℓ_j. Notice that only the entrance uses this guard; the future gap word is left completely unspecified.

[Shiu's theorem on strings of congruent primes](https://academic.oup.com/jlms/article-abstract/61/2/359/870705) furnishes arbitrarily late runs of any prescribed length of consecutive primes in class a. Take the beginning of a maximal such run and call its immediate predecessor P₋. Its residue differs from a and, once P₋ exceeds the guard primes, is not one of a±2,…,a±2(D−1). Thus the entrance half-gap g from P₋ to the first in-class prime has distance ≥D from HZ. The required runs can be taken with P₋ arbitrarily large: each class-a run is finite, since another reduced residue contains infinitely many primes by Dirichlet; an arbitrarily late run can be chosen beyond the next off-class prime after any specified cutoff.

Upon including the second in-class prime, the width-two frontier starting at P₋ is (h,|h−g|), where its leading half-gap h is in HZ and its terminal height has distance ≥D from HZ. Every subsequent true in-class half-gap is in HZ. As before, each update folds the terminal against a multiple of H, preserving its distance to HZ, while every common prefix entry remains in HZ. This works for arbitrarily many genuine consecutive-prime appends without Dickson and without specifying their individual sizes.

For any named modulus m≥1, take D≥m+2. At the start one may change the terminal by m without crossing a lattice endpoint, keeping it at distance at least two. The second state has a positive synthetic two-gap source (h+b,h) for terminal b. The states stay distinct and agree modulo m, with the same hot mask and the same first-cooling reports on all true in-run appends. This is not a second genuine prime rail. A single rail also has no terminal cooling on any probe at distance ≤D−2 from HZ.

## A necessary cost for the prime-2 wall

Write ρ(t)=dist(t,HZ). For all integers u,x,
```
ρ(|u−x|) ≥ ρ(u) − ρ(x).
```
This is the triangle inequality on Z/HZ with its cyclic distance. In the full right frontier of the half-gaps of odd primes starting at 3, the initial segment agrees exactly with the frontier starting at P₋ (both are indexed by fold depth from the newest end). During an in-class append, just after reading that suffix's terminal, the running output has residue distance at least D, since the previous output was a multiple of H. The remaining cells are the older stored half-gap entries from the full frontier. If the final half-gap apex belongs to {0,1}, these older cells must collectively have ρ-mass at least D−1.

Why this tests the anchor: the actual prime-2 wall update is |w−2t| where w is the previous odd leading difference and t is the new apex of the odd-prime half-gap front. If both consecutive walls are 1 then t∈{0,1}. Thus any successful pair of consecutive anchored steps through one of these runs requires the stated older-prefix residue budget. We do not bound that budget from above or prove it is correctly placed; the result isolates where any proof must account for cancellation.

## A small replay

For D=2 take a=23 mod 30 (the two guard primes are 3 and 5). The consecutive primes 3431891, 3431903, 3431933, 3431963, 3431993 give entrance half-gap 6, then initial frontier (15,9), followed by two actual feeds equal to 15. The terminal stays distance 6 from 15Z, and the synthetic terminal 7 is indistinguishable by named mod-2 and actual feed probes. Trial division verifies the complete interval.

## Archive cross-checks

- [Golomb–Rice tournament-compression snapshot](https://github.com/eliottcassidy2000/math/blob/19d6abe14eca2d1f12400d00ab121e7fdfb7a001/04-computation/tc.html): a quotient channel and a remainder channel are distinct; here the lattice quotient can change freely while the distance residue persists.
- [AMM entry-window certificates](https://github.com/eliottcassidy2000/math/blob/c14e392e8f64d80243c34354680f818fd4769503/05-knowledge/results/amm12592-entry-proof-boxeph.md): distinguish an arbitrary entry before a protected interval from the feed inside it. Shiu only supplies the latter; CRT guards the former.
- [Chan–Pak star inverse](https://github.com/eliottcassidy2000/math/blob/d4ed3e31d9bb3bbc420c7e0b50213cc65dcaf5c1/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/STAR_INVERSE_4096.md): retaining a finite core separately from a padding parameter prevents a finite certificate from being read as an unrestricted statement. Here the core is a genuine entrance gap and no assertion is made about the unrestricted anchored wall.
