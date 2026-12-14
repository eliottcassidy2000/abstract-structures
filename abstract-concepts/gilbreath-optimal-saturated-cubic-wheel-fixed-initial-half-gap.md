# The optimal saturated cubic Pascal wheel at first half-gap one

The [minimal admissible cubic repair](https://github.com/eliottcassidy2000/math/blob/b676cde443969532b45abafbe7de3d952fb59983/research/hadamard_gilbreath_cubic_prime_wheel_pascal_marks_20261214.md) minimizes the integer marks, and its [split-prime conic count](https://github.com/eliottcassidy2000/math/blob/cdc20614b380cea65454bdc5bf33790e092bc906/research/hadamard_gilbreath_cubic_wheel_exact_fibers_20261214.md) counts surviving translations. Maximizing that count is a different task.

**Theorem.** Fix a finite squarefree wheel. Among integral Pascal half-gaps with two strict right layers then ties and initial half-gap one, the maximum surviving translation fraction for a prefix at least as long as the largest wheel prime is the product of the following factors, over primes included in the wheel:

| prime | exact optimum |
|---|---|
| 2 | 1/2 |
| 3 | 1/3 |
| p≥5, p=1 mod 3 | 2(p−1)/(3p) |
| p≥5, p=2 mod 3 | (p−1)/(2p) |

Every finite wheel optimum is attained by a pattern that stays admissible at *all* other primes. The length requirement matters: the local factors here are saturated, not bounds on a shorter prefix.

## Local upper bound

Let the prime-position offsets from the first label be F(j)=2j+2B·binom(j,2)+2C·binom(j,3), with B,C positive integers. At p≥5 this is a polynomial of degree at most 3 with F(0)=0,F(1)=2, so not constant. Linear polynomials leave no missing residues. Quadratics leave (p−1)/2. A nonzero leading coefficient gives, by affine changes of input and output, x³+ux. If u=0 the cube leaves 2(p−1)/3 missing residues at p=1 mod 3 and none at p=2 mod 3.

For u nonzero, ordered equal-output pairs off the diagonal obey x²+xy+y²=−u. By the nonzero-level conic count there are p−χ points before deleting its diagonal, where χ=(−3/p). If D is the number of diagonal points, then exactly D output fibers have size 2: a repeated root is critical, and these critical values are distinct when there are two. If N_i counts output fibers of size i, then 6N_3+2D=p−χ−D, and N_0=D+2N_3=(p−χ)/3. Comparing the three options proves the table (at p=5 the quadratic and the nondegenerate cubic tie). At 2 the even offsets give the factor 1/2, and at 3 the distinct first two offsets bound it by 1/3, even if the divided-power expression does not reduce as an ordinary polynomial.

## A common integer lift attaining all chosen optima

Use the family

    F_a(j)=j(j+1)(aj+1−a),   a a positive integer.

Its half-gap marks are (1,3a+1,3a). It is even, equals j²+j as a function modulo 3, and has F_a(0)=F_a(−1)=0 at every odd prime. In particular it never occupies all residue classes, including at primes not in the wheel.

At a wheel prime p=2 mod 3 with p≥5, impose a=0 mod p for the quadratic maximum. At p=1 mod 3 impose 3a²−3a+1=0 mod p. This equation has two solutions because its discriminant is −3, and neither is zero. For either solution the depressed linear coefficient is zero, so the cubic maximum is attained. CRT chooses one positive a satisfying all these conditions. The offsets mod 2 and 3 already attain the stated small-prime factors; CRT on the translation then multiplies all local factors.

For example, a=671 simultaneously optimizes the saturated factors at 5,7,11,13. It gives a factor of five more surviving residue classes than a=1 on that wheel, while preserving the first half-gap. This is a wheel-residue optimization only; the marks and span rise, and no statement about actual primes or consecutiveness follows. Exhaustive field evaluation checked 8,244 coefficient pairs with F(0)=0 and F(1)=2 at primes 5–43.

## Three archival comparisons

- [The moment manuscript's balanced face](https://github.com/eliottcassidy2000/math/blob/5f9adec5cf98cb6e490bbfedb753c534c7c11a00/04-paper/gmc2-nc2.tex) chooses the reduction prime only after retaining a nonzero face seed. The cubic optimum instead fixes the prime first and chooses the reduction type locally; choosing the type over ℚ and reducing it everywhere loses the mixed optimum.
- [Mandatory runner wedges](https://github.com/eliottcassidy2000/math/blob/591367f9208f9f96b0f9be997124a0e7e5e08108/05-knowledge/results/continuing15_20260909_lrc_mandatory_wedges.md) exhibit locally feasible ratios that cannot share a primitive depth. Here the single common lift is guaranteed by CRT and independently stays admissible thanks to F(0)=F(−1); the analogue fails if a bounded coefficient couples primes before CRT.
- [One-vertex tournament sources](https://github.com/eliottcassidy2000/math/blob/661a2a7e529812c0ddca823fcdb134da826774ae/01-canon/theorems/THM-5129-one-vertex-sources-finite-supply-complete-lists-permanent-exceptions-line-counts.md) retain the offset and slope separately under padding. The cubic family similarly freezes F(1)−F(0)=2 while trading larger curvature for a better wheel. It does not transfer tournament counts to primes.
