# Isolated gap ten: the deepest wheel survivor has one economical prime guard

The [eighteenth-fold reset](https://github.com/eliottcassidy2000/abstract-structures/blob/4024c366c630f8f9cd3add0dc72006ed387947ba/abstract-concepts/gilbreath-single-gap-ten-eighteen-fold-binary-reset.md) gives exactly two depth-17 nonbinary words in the one-ten case, related by reversal. In ordinary prime offsets the first word is

    A = 0,2,6,8,18,26,32,36,42,48,56,62,68,72,78,86,92,98,102.

## Unique guard through 23

A guard is a congruence on the starting value which avoids every marked point and covers all 84 unmarked integer points in the span. Using primes at most 19, every one of the 12 permitted CRT phases leaves offset 30 unblocked. At cap 23 exactly one phase covers everything, namely

    primes: 2,3,5,7,11,13,17,19,23
    phases: 1,2,1,4, 6, 1, 1,18,16
    start = 157055861 (mod 223092870).

For the reversed word the class is the image n -> -n-102, namely 66036907 mod 223092870. Within this maximal-prime cap all nine primes are needed: in the unique phase the offsets (11,22,14,66,60,12,50,20,30) are covered only by their corresponding primes. Uniqueness includes proofs that allow dropping primes: dropping any primes from a cover and then restoring them with any legal choices cannot destroy that cover, so every cover lies under the unique complete phase. This is not a claim about minimum guard count at larger prime caps.

To verify the phase count, list each prime's residues r such that (r+a)%p is nonzero for all a in A. The allowed residues are (1),(2),(1),(4),(6),(1),(1,5,14),(5,7,10,18),(2,3,8,9,11,12,16,18,19,22). Take their Cartesian product and keep a vector iff each unmarked integer has a zero at some coordinate. For p>23 the nineteen linear forms still cannot cover a whole modulus. After the CRT substitution, the forms 223092870·k+157055861+a are therefore admissible at every prime. The simultaneous-prime-values form of Dickson's conjecture would yield infinitely many actual consecutive windows with apex 2 at depth 17, and the reflected class works identically. No actual realization follows just from the guard.

## Finite exclusion on both orientations

Even without enforcing the interloper guard, no start from 20 to 9,699,690,000,000 exclusive makes either orientation all prime. Split the starts into the 12 classes modulo 9,699,690 allowed by the marked points through 19. For every class and every marked offset, sieve its k parameter by primes from 23 through 1597. Keep exceptions where a marked value is equal to the sieving prime rather than composite. Exact counts after selected prime caps:

| cap | forward | reverse |
|---:|---:|---:|
| 29 | 1,799,107 | 1,799,103 |
| 113 | 1,487 | 1,459 |
| 397 | 27 | 23 |
| 797 | 3 | 3 |
| 1597 | 0 | 0 |

Reproduction rule (ranges are half-open): for each orientation B and its corresponding residue vector up to 19, CRT-combine to t in [0,M), M=9699690. Initialize an unmarked array of length 10^6; for each prime p>19 through the desired cap and each a in B, mark k beginning at `(-(t+a)*pow(M,-1,p)) % p` and repeating with step p, except if `t+M*k+a==p`. Count unmarked entries. For the reverse form use B=sorted(102−a for a in A) and replace each phase r modulo p with (-r-102)%p. The ordinary wheel survivor therefore does not occur near the tested prime-2 prefix. The conclusion is a finite exclusion, not a proof against a later prime occurrence.

## Three archive cues

- [April reference-path tilings](https://github.com/eliottcassidy2000/math/blob/3a5a993ae67be7d3c9f200a37c21310a0f067d7e/03-artifacts/explainers/08-tiling-picture.md#fixing-a-reference-path): fixing a path leaves a set of free square bits. Fixing the marked actual prime offsets similarly leaves possible starting phases, but enforcing the open slots to be *nonprime* is an extra test that changes 12 possible phases to 1 with the extra guard.
- [July reciprocal Hurwitz certificate](https://github.com/eliottcassidy2000/math/blob/83e1c6493d6239d3057ff313492490d0cfc11258/01-canon/theorems/THM-2994-first-gap-hurwitz-hermite-biehler-prefix.md#2-exact-reciprocal-routh-certificate): a transformation must preserve the tested predicate, not just its input size. Our reflection preserves congruence coverage by sending n to −n−102; it does not establish that positive starts realize the other orientation, so we sieve it separately.
- [August matching-character firewall](https://github.com/eliottcassidy2000/math/blob/b78f1fb590bc5825ec71419d5b82460ee726d213/01-canon/theorems/THM-4084-even-graph-matching-character-profile-and-d5-firewall.md): a certified exclusion of a structured class lets a search concentrate on the remainder. Here the nine private interlopers certify nine indispensable guards at cap 23, without extrapolating that certificate to arbitrary caps.
