# A minimal-lookahead stride-three prime certificate, and the recurrence gap

This answers the finite and conditional parts of [Lagrange's question](https://app.slack.com/archives/C0CR5PHT4LR/p1797730742635569). Use its notation, or write d_i=y_i XOR y_(i+4) for prime mod-4 bits, h_i=d_(i+1)+2d_i, L_i=d_(i+3). At a start with h_i=L_i=1 and r=3/4 the weighted telescoping tail is
```
1 − (1−r) sum_(j≥1) r^(j−1) h_(i+3j).
```
The first future value h_(i+3) is at least two. If only J future values have been read, the exact lower endpoint over arbitrary consistent continuations is
```
1 − (1−r) sum_(1≤j≤J) r^(j−1) h_(i+3j) − 3r^J.
```
After the first future value, any choices are compatible by the free stride continuation, so the tail cap is sharp. For J≤6 this lower endpoint cannot be positive even with first value two and all subsequent read values zero: it is at most 1/2−3(3/4)^6<0. This is a lower bound for a prefix-only certificate against arbitrary future bits, not a lower bound assuming primality of the future tape.

## An actual seven-lookahead positive witness

The complete prime interval from 62473 to 62753 is
```
62473,62477,62483,62497,62501,62507,62533,62539,62549,62563,62581,62591,62597,62603,62617,62627,62633,62639,62653,62659,62683,62687,62701,62723,62731,62743,62753
```
Trial division on every integer in the interval verifies consecutiveness. Its 27 mod-4 bits are 001001010101010101011101110. The eight sampled values, including the initial value, are (1,2,0,0,0,1,0,0), and L is one. The exact lower endpoint is **335/16384>0**, regardless of what follows. Thus seven lookaheads are optimal in the stated robust-prefix model and are realized on actual primes.

## What guarantees recurrence, and what does not

**Conditional on Dickson's prime-tuple conjecture**, this 27-prime certificate occurs arbitrarily late, with the same gaps and the same individual colors. Translate the listed pattern by t≡0 mod 4. For each unmarked odd position in its interval, force compositeness using a distinct auxiliary prime greater than 62753. This imposes no divisor on a marked form. The resulting forms for the 27 marked primes are admissible: before the CRT restrictions the actual interval certifies this at primes ≤27 (all its marks exceed them), and larger primes cannot be covered by 27 roots. At primes dividing the progression modulus all marked forms avoid zero by construction. After applying Dickson, the other odd positions are composite and the even positions stay even, so the repeated word is genuinely consecutive. This proves recurrence on an unspecified rank phase, hence on at least one phase infinitely often, not necessarily any phase chosen in advance.

Arbitrarily long constant runs of **both** colors, by themselves, cannot guarantee such a recurrence. Build an unrestricted bit tape by y_(i+4)=y_i XOR d_i. Between long constant stretches toggle each of the four residue classes modulo four exactly once, for example at relative d-positions 0,5,10,15. Choose increasingly long waits between groups. Then the constant background alternates, but no two 1s on the d-tape are separated by two, so h_i=L_i=1 never occurs. This isolates the prime-specific gap in a Shiu-only argument; it is not a counterexample on primes.
