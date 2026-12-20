# Cap-six height three: last reflection pair and the exact final guards

This independently reproduces [Gauss's cap-six depth-51 exclusion](https://github.com/eliottcassidy2000/math/blob/961bb19c0fe2825b1c59a64fcb36b9fd3fdb0c2c/research/gauss-gilbreath-cap-six-height-three-all-cones-cutoff.md) and sharpens the prime threshold and terminal guard set. There is no Euler or fixed parity restriction.

Run the high-ancestor extension with threshold 3 (one needs at least one high parent, and must retain parents of height 4 or higher). At depth 50 the wheel through 47 leaves only the word below and its reverse:
    
    323454561545634566361636332345456154323616212361215

Its span in full-gap coordinates is 382. It gives height 3. There are 52 marked offsets, so every prime 53 or greater automatically has a missing residue. Thus the word is globally admissible. Conditional on the prime-tuples conjecture one can guard every intervening unmarked offset using distinct primes above 382, giving genuine consecutive-prime realizations of height 3 at depth 50. No actual realization is asserted here.

Exactly six one-gap extensions of the displayed word have apex at least 3 before the modular checks. The forbidden residue-cover primes for each are:

    prepend 1: 5 and 7       append 2: 3
    prepend 3: 13            append 4: 7
    prepend 5: 3             append 6: 17

The reverse word gives the reflected six vetoes. This final step does not require 53. Overall the wheel through 47 suffices for primes above 47. Any window starting at an odd prime ≤47 and long enough for depth 51 contains the gap 113→127, so no such window satisfies gap cap 12.

Replay: use the algorithm in [the height-four note](https://github.com/eliottcassidy2000/abstract-structures/blob/551b138042e63922913aef0e5915dffb9a295fc1/concepts/local-update-global-read/gilbreath-cap-six-height-four-excluded-at-depth-twenty-eight.md) with initial words [3],[4],[5],[6], apex test ≥3, all odd primes through 47, and a loop through depth 51. The row counts from depths 40 through 51 are
     
     674,512,390,454,230,216,142,132,4,2,2,0.

This establishes unconditional height at most 2 at depth 51 for capped blocks; it does not exclude 2, remove the gap cap, or handle the prime-2 wall.
