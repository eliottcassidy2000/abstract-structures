# Sharp polynomial-degree cutoff for the terminal spill guard

The [correlated carry calculation](https://github.com/eliottcassidy2000/math/blob/5e1ab8d054b4fd3053c61b1d035dcc75cab6f076/research/hardy-collatz-terminal-spill-square-guard-correlated-carry-density.md) has the terminal test W(t)=ut+9+32 f(t) being a square in Z₂, where u is odd and t is Haar-uniform. It proves density 1/6 for a carry with at most four bits of valuation loss and the relaxed lower bound 5/32 without regularity. Here we restrict f to a rational polynomial taking integer values on integers, hence mapping Z₂ to Z₂.

**Theorem.** Every such polynomial of degree at most 31 gives density 1/6. Degree 32 already attains the relaxed lower bound 5/32, for every odd integer u. If the coefficient of binom(t,32) in a polynomial of degree 32 is even, the density is still 1/6.

## Below degree 32

Use the Newton expansion with integral coefficients in binom(t,k) (the coefficients are iterated forward differences at zero). Vandermonde and binom(h,j)=(h/j)binom(h−1,j−1) give
`v₂(binom(t+h,k)−binom(t,k)) ≥ v₂(h)−floor(log₂ k)`
for k≥1. Prove first for integers and then extend by continuity. For k≤31 the loss is at most four. An even coefficient repairs the extra possible loss at k=32. Multiplication by 32 then makes the correction strictly higher order than u h, hence W is an isometric bijection on each finite dyadic quotient. The square measure is 1/6.

## First counterexample, attaining the lower bound

Use
`f(t)=binom(t,32)+A+B binom(t,16)`, with A,B in {0,1}.
By the binary Pascal parity rule the two binomial terms read bits 5 and 4 respectively. Write t=r+32z, 0≤r<32. In W mod 64 the contribution 32u z cancels the 32 times bit 5. The result is therefore constant in each low-five-bit class:
`W ≡ ur+9+32(A+B bit₄(r)) (mod 64)`.
The two optional square classes are the roots r₀,r₁₆ of ur+9≡0,16 (mod 32). They differ by a flip of bit 4, so A and B can independently arrange W to be 32 mod 64 on r₀ and 48 mod 64 on r₁₆. These are nonsquares: the first has odd valuation, and the second divided by 16 is 3 mod 4. The other five square residues mod 32 still always pass. This yields 5/32 and is sharp because those five classes cannot be changed.

An exact replay can loop over odd u mod 64: find r₀, set r₁₆=r₀ XOR 16, let c(r)=1−floor((ur+9)/32) mod 2, set B=c(r₀) XOR c(r₁₆), and A=c(r₀) XOR (B AND bit₄(r₀)). Check W on the 64 seed classes.

## Archive links

- [The two-zero Gilbreath return](https://github.com/eliottcassidy2000/abstract-structures/blob/544651da5f1b876280c41a357c575905136fe0a9/research/gilbreath-cap-five-sharp-ten-unit-infinite-return.md) realizes a shifted Pascal column in a periodic wheel tape. Here a single degree-32 Pascal column cancels the highest bit used by a finite square test.
- [The width-84 twelve-prime inventory](https://github.com/eliottcassidy2000/math/blob/c1705281826c40fcac877da2a4020b7332a8a309/research/collatz-width84-two-prefixes-sharp-12-prime-final-bank-selective-ternary.md) separates the arithmetic read from the branch address. Here two low addresses suffice to assign the first lost bit independently, but they do not recover the carry.
- [The order-16 skew-tower code](https://github.com/eliottcassidy2000/math/blob/8b5e43dd0ca7ce2b49c961506814727a0d66f2ff/05-knowledge/results/skew_tower_typeII_freshcheck_macmini.out) supplies a contrasting binary model: its dimension counts whole codewords, while the Newton degree controls the first address bit that can fold. No isomorphism is asserted.

Polynomial carries here are permitted inputs to the relaxed dyadic model. This does not produce such a carry from a prescribed integral Collatz tape, establish a third join, or prove descent.
