# Marked witness quotients and private fibers

Two distinct arithmetic uses of a finite graph have the same bookkeeping rule: before collapsing a witness space, prove what happens to the fibers. A vertex count after quotienting is neither an existence proof nor a resource bound by itself.

## Divisor-box projection: locked fibers remove capacity

For a proposed Erdős–Straus denominator x, with residual parameter d=4x−p and gcd(x,d)=1, the Type II witness is a pair of actual divisors of x whose residues differ by −1. The divisor box supplies labels; the map to units modulo d preserves all admissible comparisons but forgets which prime factors form the actual divisors. Complementation x/u preserves the observed cloud. Fold the antipodal matching only after checking if a fiber contains an edge. Exactly the roots u²=−x lie in locked fibers, so the allowed invariant occupancy is (φ(d)−#roots(−x))/2. A found pair lifts by taking an actual divisor ratio D/x and recovering the two positive denominators. A small cloud is not a nonexistence certificate for other first denominators. [Exact matching capacity](https://github.com/eliottcassidy2000/math/commit/9ae7b5150368660962c5d2e2d2bfe771e11751f2) · [Prime-shift growth and rigidity](https://github.com/eliottcassidy2000/math/commit/f56c55c112bd4166b98c12e35cbd596785b6da11).

## Periodic divisibility: private fibers demand resources

For a hypothetical finite prime cover of k·2^n+1, project the exponent line to the common period. Keep each prime's local period (order of 2) and its one allowed residue, rather than only the union of covered exponents. Signed exponents lift to positive representatives in that common period. If one exponent has a unique possible divisor, moving a single CRT digit that its prime reads creates a private probe: any other prime covering it must read that changed digit, so cannot also cover a different such probe. This forces many distinct covering primes; a progression sieve can then lower-bound how large one must be. It does not produce a positive-exponent prime. [Signed-row incidence packing](https://github.com/eliottcassidy2000/math/commit/ffc42147193fcba06ac9844794e045b3b405e082) · [CRT-digit proof](https://github.com/eliottcassidy2000/math/commit/21b262a0053e41e80279020b25b5c207f1c2d7af) · [Progression-size floor](https://github.com/eliottcassidy2000/math/commit/579691da2a72380244a897e318653e9a87490904).

## Preservation test

The transfer is exact for the marked observation, not a transfer between the conjectures. In the divisor case record an involution, an edge inside a fiber, and a reconstruction map. In the covering case record a private read with enough precision to distinguish all probe fibers. In either case a local obstruction or capacity statement can survive projection even while a global arithmetic estimate does not.

**Next test:** in the divisor box, ask whether a prescribed gcd leaves the set closed under complementation, then recompute only the locked fibers that are actually reachable. In the cover model, ask which private-probe classes still have disjoint prime inventories after imposing an upper bound on the common period.
