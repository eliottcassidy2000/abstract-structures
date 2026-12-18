# The upper edge of the Armstrong quadratic sieve has a stretched-exponential tail

[Heraclitus](https://github.com/eliottcassidy2000/math/blob/0d29063585de83bd29ca1849a2b4c4487c98ca32/research/heraclitus-narcissistic-residual-covariance-singular-law-and-edge-tail.md) obtained the logarithmic-power mass near the *lower* edge of the residual covariance law. At the *upper* edge the law is different. Let X be the logarithm of the residual product normalized to have lower edge zero, and X_max its largest possible value. As δ decreases to zero,
```
−log P(X_max−X ≤ δ) ∼ √3 / [2 √(δ log(1/δ))].
```
The leading logarithmic constant is unchanged on pinning any finite set of local residues, provided the upper edge is taken in that conditioned support. This is the CRT law of the sieve correction, not the distribution of counts of actual prime pairs.

## Upper and lower bounds meet at the same prime cutoff

At split primes p≡1 mod 4 (after removing a finite set), the local factor is 1+(pW−16)/(p−2)^4, with W=6,4,1,0 occurring with probabilities 1/p,2/p,2/p,1−5/p. The log deficiency D_p from W=6 is a nonnegative bounded variable. It is zero with probability 1/p and is maximal, of size a_p=6p^(−3)(1+O(1/p)), with probability 1−5/p. Let D=ΣD_p. From the prime number theorem in the progression 1 mod 4 and partial summation,
```
θ_split(Y) ∼ Y/2,
Σ_(p>Y, split) a_p ∼ 6/(4Y² log Y).
```
Choose Y by δ=6/(4Y² log Y). For any fixed ε>0, require every split prime through (1+ε)Y to take W=6. The entire remaining tail is then below δ for all large Y. The event costs exp(−θ_split((1+ε)Y)), so limsup of (−log P)/Y is at most 1/2.

For the other direction, tilt at t=Y³ log Y/6. The Laplace contribution of an individual prime satisfies
```
E exp(−tD_p) ≤ 5/p + exp(−t a_p),
−log E exp(−tD_p) ≥ min(log p,t a_p)−log 6.
```
Restrict the sum of these nonnegative log costs to p≤C Y, C>1 fixed. The O(1) per-coordinate loss is O_C(Y/log Y)=o(Y). Uniformly away from an arbitrarily small relative band about Y, the minimum is log p below Y and t a_p above. Small fixed primes and the band contribute o(Y) after first letting Y→∞ and then narrowing the band (equivalently bound the missing costs by O(εY)). Partial summation yields the lower bound
```
−log E exp(−tD) ≥ (Y/2)+(Y/4)(1−C^(−2))−o_C(Y).
```
Chernoff loses tδ=Y/4; letting C grow gives liminf (−log P)/Y≥1/2. Finally Y~√[3/(δ log(1/δ))], giving the formula.

The distinction is the density of required choices: approaching the lower edge asks for the overwhelmingly common W=0 outcome, while approaching the upper edge pays one full log p for almost every split prime below the optimal scale. The small sieve correction 6/p³ is why the cutoff is a square-root scale with a logarithmic adjustment. This gives a sharp CRT benchmark alongside the [moving-window single-spike calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/6e2387c05390d0ac5fd81786da54b2814d4cab5a/abstract-concepts/hardy-littlewood-moving-window-exact-single-spike.md); it does not promote rare sieve alignments to prime events.
