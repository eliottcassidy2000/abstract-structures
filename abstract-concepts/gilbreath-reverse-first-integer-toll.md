# Reverse parity lift: price the first nonzero subtraction

Start with [the marked K4 contact chart](https://github.com/eliottcassidy2000/abstract-structures/commit/0c59c9e61adfce42316ed7e0636cd5f4bceefa4e). Reversing the absolute-difference rule gives A+B or A−B when A≥B. Both have the same XOR, but the second loses 2B. Price a toll at (j,i) by its binomial number of paths to the queried right-hand cell. The first nonzero toll cannot be refunded by any later toll.

[Proof and replay on math/main](https://github.com/eliottcassidy2000/math/commit/a485bd3330807df4fc9d35677b91022bba0829df). The maximum determines the entire inverse cone; the second-largest endpoint comes from the cheapest single legal toll on the all-addition cone. It is valid without a cap. Additional interior integer reads can constrain the same reverse recursion. Passing a one-cell feasibility test is not a wall certificate for the actual primes.
