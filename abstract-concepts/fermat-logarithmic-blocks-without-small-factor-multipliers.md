# Fermat prime-factor multipliers: an expanding rectangular exclusion

**Result (elementary).** Write F_m = 2^(2^m)+1. For K >= 2, put R = floor(log_2 K), D = lcm(1,...,K), L = 2^R D. On every positive rung n >= 2 with n = -1 mod L, none of the R Fermat numbers F_n,...,F_(n+R-1) has a prime divisor of the form 1+k*2^(m+2) with 1 <= k <= K. Equivalently, all their prime divisors exceed 1+K*2^(m+2). The same statement holds for any 1 <= R with 2^R <= K.

**Proof.** For 0 <= j < R and 1 <= k <= K, use the small comparison integer A = 1+k*2^(j+1). Pick its least prime factor p. If A is prime, p-1 = k*2^(j+1) divides L. If A is composite, p <= sqrt(A) <= sqrt(K^2+1) < K+1, so p-1 divides D. In both cases Fermat's little theorem gives 2^L = 1 mod p. Since n+j+2 = j+1 mod L, the actual candidate 1+k*2^(n+j+2) is divisible by p and strictly bigger than A >= p. Thus the actual candidate is composite, using one common L for the whole rectangle.

For m >= 2, a prime divisor q of F_m has ord_q(2) = 2^(m+1). Thus q = 1 mod 8 and 2 is a square mod q; its order therefore divides (q-1)/2. This gives q = 1 mod 2^(m+2), so the excluded candidates cover every prime divisor within the claimed height bound. See also [Keith Conrad's notes on Fermat divisors](https://kconrad.math.uconn.edu/blurbs/ugradnumthy/fermat-numbers-and-factors.pdf).

**Scale.** Take n = L-1 as K grows. From the prime number theorem, log D = psi(K) = (1+o(1))K, so K = (1+o(1)) log n and R = log_2 log n + O(1). Both the number of consecutive rungs and the multiplier cutoff grow together; using a separate period for each row would obscure this. The proof itself does not need the prime number theorem; only this asymptotic reparameterization does.

**Exact sample.** K=8 and R=3 already admit the smaller period 840 by using ord_p(2) instead of p-1. For k=1,...,8 the three rows of least comparison primes are:

```
3  5  7  3 11 13  3 17
5  3 13 17  3  5 29  3
3 17  5  3 41  7  3  5
```

The corresponding orders of 2 are:

```
2 4  3 2 10 12  2 8
4 2 12 8  2  4 28 2
2 8  4 2 20  3  2 4
```

Their lcm is 840. Thus rungs 839–841 and each subsequent translate by 840 reject all eight named multipliers.

**What this changes.** The [prior archive barrier](https://github.com/eliottcassidy2000/math/blob/b56b5a8a0add091cf353358417e0fb866a670692/01-canon/theorems/THM-4847-fermat-primes-barriers-to-proving-exactly-five-the-function-field-analogue-and-why-tournament-counts-are-blind-while-three-state-counts-are-pepin.md) rules out a fixed list of divisor primes by coprimality. This is different: each candidate in a fixed or slowly expanding *multiplier* list changes with the rung, and a single synchronization can still make all of them composite. The small primes divide the candidate numbers, not the Fermat numbers. The [shared Gaussian offset sieve](https://github.com/eliottcassidy2000/math/blob/b56b5a8a0add091cf353358417e0fb866a670692/research/fermat-shared-offset-multi-rung-power-sieve.md) tracks a different coordinate; a multiplier bound does not imply an offset bound. Neither argument gives compositeness or primality of even one rung in these blocks. A route to exactly five must force a proper divisor (or a primality-test failure) beyond this moving cutoff rather than assume a universal bounded multiplier.
