# The first Gilbreath phase fold has asymptotically maximal edit distance for long genuine-prime rank strips

**Unconditional, one-fold result.** Let the anchor x be a large odd prime, and let B be a dyadic width with B≤the number of earlier odd primes. For the aligned address a=0 (the first B orders of the backwards parity edge), the exact number of named mod-4 phase substitutions needed to make every output even is
    
    (B+1)/2 + O(x exp(−κ sqrt(log x)))
    
for some absolute κ>0. In particular, uniformly when B≥x exp(−(κ/2)sqrt(log x)), the distance is (1/2+o(1))B. This includes widths that are a vanishing fraction of the prime rank.

The [folded-walk lemma](https://github.com/eliottcassidy2000/math/blob/f8bca4f8ad2cc0d130ab15ba69a86d9e10458cea/research/fermat-gilbreath-dyadic-prime-phase-folds-fault-tolerant-rectangle.md) has only panel 0 at a=0. Its walk is literally the B+1 successive named prime phases back from x. The all-even condition is constancy of this walk, and the edit distance is the smaller of its two phase counts. If y is the first prime in the strip, the difference of those phase counts is
     
    [π(x;4,1)−π(x;4,3)] − [π(y−1;4,1)−π(y−1;4,3)].
     
The main terms cancel at each endpoint separately. The classical fixed-modulus prime number theorem with exponential error in sqrt(log x) bounds both remainders by O(x exp(−κ sqrt(log x))), by monotonicity of the envelope (and absorbing bounded y). See [Davenport, Multiplicative Number Theory, prime number theorem for arithmetic progressions](https://w3.impa.br/~goncalves/NotesDavenport.pdf#page=39). Exactly half the length is the largest possible edit threshold up to rounding for an unconstrained binary walk. 

The arithmetic here does not transfer to a>0: there the walk is an XOR across marked panels, not a difference of two ordinary progression counts. In particular, the [balanced Thue–Morse countermodel](https://github.com/eliottcassidy2000/abstract-structures/blob/bd38de3ef90ce490572a720ea08e23abafc8886f/concepts/exact-vs-noisy-traces/gilbreath-thue-morse-folded-pulse-addresses.md) separates near-optimal single-strip balance from a simultaneous folded pulse theorem. Nor does an early robust pulse imply reentry at a later forced wait or replace the opposite-boundary integer cap.
