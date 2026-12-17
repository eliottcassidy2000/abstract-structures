# Presieving individual residue fibers saves a log-log factor in the wheel clause

For a fixed real η>0 and either eligible optional arity p−2 or p−1 at the odd obstructing prime p, a deterministic construction gives a minimal wheel obstruction within

    O_η(p (log p / log log p)^(2+η)).

This improves the parameters of the [whole-bank bounded-difference proof](https://github.com/eliottcassidy2000/math/blob/6d3afb018a9d431a3b158e0e41c285f26933f949/research/gilbreath-prime-clause-span-log-square-bounded-differences.md) at the same fixed η. It does not close the gap to Ω(p log p), and does not realize these banks as actual consecutive prime tuples.

Let z=ceil(A log p/log log p), Y=ceil(z^(2+η)). Use the same banks a+pn on intervals of Y consecutive indices; use separate early and late banks at zero for the repeated-endpoint case. At primes ≤z omit zero. The previous lower linear sieve gives at least c_η Y/log z initial survivors in every bank, since the interval has one residue per sieve prime and a remainder ≤1 for every squarefree divisor of their product. Mertens' product shows that after independent random holes z<ℓ≤Y, the mean surviving size is still ≫_η Y/log z.

## Only the occupied part of a residue fiber can change

For z<ℓ≤z^(3/2), a fixed hole mod ℓ restricts n to a progression n₀+ℓj of length ≤1+Y/ℓ. Every sieve prime q≤z still forbids exactly one class of j since q is coprime to pℓ. The first-sieved count in this fiber is

    O_η(Y/(ℓ log z)).

Indeed, apply the dimension-one [upper Selberg sieve](https://www.mathunion.org/fileadmin/ICM/Proceedings/ICM1950.1/ICM1950.1.ocr.pdf#page=298) in the j interval, retaining only primes up to a small fixed power of Y/ℓ, capped by z. The j-interval scale is at least z^(1/2+η). CRT gives remainders O(1) for all squarefree divisor intersections independently of the fiber and its residue; the upper-bound sieve therefore gives O((1+Y/ℓ)/log z). This counts initial survivors, so the same bound still applies after any other holes. Changing a hole affects at most the sum over its two competing residues. For ℓ>z^(3/2) keep the trivial O(Y/ℓ) bound through Y.

Thus the sum of squared bounded differences for each final bank size is at most

    O_η(Y²/(log z)² * sum_{ℓ>z} ℓ^(-2)
         + Y² * sum_{ℓ>z^(3/2)} ℓ^(-2))
      = O_η(Y²/(z (log z)^3)).

The sums are over primes; Chebyshev's bound gives O(1/(t log t)) above t. Since the deviation needed to halve the mean is ≫_ηY/log z, the failure probability per bank is exp(−Ω_η(z log z)). With A sufficiently large it is less than 1/(4(p+1)) simultaneously as a marginal upper bound. The earlier raw progression estimate had exp(−Ω_η(z/log z)), explaining the change from A log p·log log p to A log p/log log p.

For Y<ℓ<p each hole still strikes at most one site per bank. The earlier negative-association bound gives complete-erasure probability exp(−Ω_η(Y/log p)), which is o(p^−1) because Y/log p≫(log p)^(1+η)/(loglog p)^(2+η). Thus choose a survivor per bank. The full set covers every residue at p, and deleting any optional site reveals its unique residue there. Every earlier wheel retains its chosen hole, while later primes exceed the number of selected sites. This proves minimality, and the endpoint block choices keep total span ≤3pY.

## Deterministic implementation

The [two-stage conditional-expectation method](https://github.com/eliottcassidy2000/math/blob/3c0c638b768fa5ce1515c88adeca7e3b1edb2dcf/research/gilbreath-prime-clause-log-square-deterministic-hole-choice.md) applies without needing the unspecified sieve constants as algorithm inputs: compute the maximum initial residue-fiber size Cℓ directly across all banks and give each intermediate step the rational bounded-difference envelope 2Cℓ. The bounds above control the actual envelope sum. For the finitely many small inputs use the existing primorial construction, and for the upper range reuse the exact occupancy estimator. All searches in the asymptotic range remain polynomial in p, not asserted polynomial in its bit length.

## Archive transfers

- [Finite moment certificates on bounded charge supports](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1725-unconditional-gmc2-on-bounded-families-and-the-moment-count-bound.md): the exact check has to retain named support interactions, not just extremal levels. Here direct residue counts compute the deterministic influence envelope.
- [Wild Fermat critical-radius comparison](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_fermat_wild_chart_and_different_20261210.md): normalize at the scale where a residue read has usable information. Here passing to the j-fiber restores a log z sieve saving absent from its coarse progression length.
- [Tournament Hamilton-path quotient audit](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/beta2_allhp_quotient_deep.py): track what still survives the first set of relations before measuring the next operation. Here the occupied fiber, rather than the raw residue class, determines the change from a second hole.
