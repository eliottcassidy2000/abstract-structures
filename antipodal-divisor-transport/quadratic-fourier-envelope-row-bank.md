# A quadratic Fourier envelope for a larger growing Erdős–Straus bank

The [phase-weighted thinning proof](https://github.com/eliottcassidy2000/abstract-structures/blob/1ada6b878dbaa29d87f472f667c5220fc71d855c/antipodal-divisor-transport/weighted-fourier-thinning-growing-rows.md) gave a bank through (log x)^(1/12). The following change gives the unconditional density-one bank
[
R=(\log x)^{5/24}/\log\log x.
]
More precisely with L=log log x, among primes P≤x in any fixed reduced progression implying P=1 mod 4, all but a relative O(L^(−3/5)) satisfy, simultaneously for 3≤r≤R with r=3 mod 4,
[
F(P,r)=\frac{\tau((PX)^2)}{2\varphi(r)}(1+O(L^{-1/2})),\qquad X=(P+r)/4.
]
In particular the smaller cutoff (log x)^(1/5) works. This remains an almost-all-primes statement for a row count, not a pointwise solution.

## A pointwise envelope, independent of the divisor exponent

Let z have modulus one and c=Re z. For every block of at least three consecutive powers of z its normalized sum in absolute value is at most
[
K(c)=(3+2c+c^2)/6=7/12+(1/3)\cos\theta+(1/12)\cos(2\theta).
]
Split the block into lengths 3, 4, 5 and use the triangle inequality; all integers at least 3 are sums of these lengths. For length 3 the check is |1+2c|/3≤K(c): the two differences after clearing denominators are (1−c)^2 and (c+1)(c+5). For length 4 the magnitude is |c|√((1+c)/2); for c≥0 it is at most c≤K(c), and for c≤0 it is at most √(2/27)<1/3≤K(c). For length 5 the magnitude is |4c²+2c−1|/5. The two differences after clearing denominators are (1−c)(19c+21) and 29c²+22c+9, both nonnegative. In particular the normalized centered divisor factor at exponent e≥1 is at most K.

Use w=1−K. For a quadratic character K=(2+Re χ)/3 on units and w=(1−Re χ)/3. For all other nonprincipal characters, both χ and χ² are nonprincipal and w=5/12−Re χ/3−Re χ²/12. The distinction matters: the quadratic family is thin enough not to set the bank cutoff.

## Prime harmonic input without a fixed-modulus approximation

Put Z=x^(1/(200L)). Uniformly for nonprincipal χ modulo r≤R,
[
\sum_{q\le Z}\frac{\Re\chi(q)}q\le\log\log(2r)+O(1).
]
Indeed at σ=1+1/log Z the Euler product gives the prime sum at s=σ as log|L(σ,χ)|+O(1). The change to the displayed truncated sum costs O(1): below Z use 1−q^(−1/log Z)≤log q/log Z; above Z use the prime upper bound and partial summation. Since complete periods sum to zero, splitting the Dirichlet series of L(σ,χ) at r and using partial summation yields the uniform upper bound |L(σ,χ)|≤log(2r)+O(1). No lower bound on this L-value or uniform lower bound on primes in individual reduced classes is needed.

Use all primes q≤Z excluding divisors of r and the fixed progression modulus (which may include 4). Those dividing r remove at most log log log(2r)+O(1) from the harmonic mass, by splitting at log(2r) and bounding the number above that threshold by log r/log log(2r). Also log log Z=L−log L+O(1). Therefore the mean retention sum μ=Σw(χ(q))/(q−1) has lower bounds
[
\mu\ge
\begin{cases}
L/3-(2/3)\log L-O(\log\log L),& \chi^2=1,\\
(5/12)L-(5/6)\log L-O(\log\log L),& \chi^2\ne1.
\end{cases}
]
Replacing q by q−1 in denominators only changes bounded harmonic estimates by O(1).

## Thinning and the whole bank

For each included q dividing X, independently keep it with probability w(χ(q)). The probability of keeping none bounds the normalized Fourier coefficient in absolute value, by the product formula for divisors and the block envelope. Truncate even Bonferroni at J=2 ceil(10L). Subsets correspond uniquely to squarefree d≤Z^J, and d|X asks for P=−r mod d with a reduced residue because the bad primes were removed. The fixed progression then gives one class modulo a fixed multiple of d. The [Bombieri–Vinogradov input](https://doi.org/10.1112/S0025579300005313), in its standard prime-counting form, gives a total relative O_A((log x)^(-A)) averaged progression error; the weights are in [0,1] and each such modulus occurs at most once. In the independent comparison model the truncated inclusion–exclusion probability is ≤exp(−μ)+O(exp(−2L)), since the remainder is bounded by μ^(J+1)/(J+1)! and μ≤(1+o(1))L. Normalizing by the number of primes in the fixed progression incurs only an arbitrarily small power-log error. Consequently the mean absolute Fourier coefficient is at most exp(−μ)+O((log x)^(-2)).

There are O(R²) nonprincipal characters in total, but only O(R log(2R)) quadratic ones: for odd r their number is at most 2^ω(r)≤τ(r). Summing the preceding bound, the nonquadratic contribution is O(L^(−7/6)(log L)^C) for some fixed C; the quadratic contribution is exponentially smaller in L, since 5/24<1/3. Markov at threshold L^(−1/2) gives the stated exceptional measure. Fourier inversion at −1 gives the asserted relative error for ordered divisor hits, and fixed-point-free divisor inversion divides by two. Omit P≤R, which costs a negligible proportion. No uniform pointwise or all-input claim follows.

**What moved:** the harmonic mean loss is 5/12 on the large character family and 1/3 on the thin quadratic family. Improving just the worst uniform loss would not yield this cutoff.
