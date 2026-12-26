# One hidden bit and a positive arithmetic attractor

**Exact construction**, [proof and replay](https://github.com/eliottcassidy2000/math/commit/990d8bc1227c8e75a69fa1961aee965800efaf27).

**Operation.** Erase the digit immediately after the first one in a 2-adic tape (D); insert a one there (S). DS=id; D preserves Haar, S maps it to the normalized measure on its section. Both commute with doubling. Instead of a bare bit shift, use C, the Collatz-type literal even branch and affine odd branch (3x+3)/2. Lift odd steps via SCD while keeping even steps literal.

**Arithmetic survival.** On odd x=1+2b+4u, y=(3x+9−6b)/4. The offset is 9−6b+2r(y), r(y)=2^v₂(y) off zero and r(0)=0. It is a continuous positive odd integer-valued function, unbounded, on all odd 2-adics; every positive integer stays positive. The extra constant removes even the exceptional negative offset at a zero-output fiber.

**Observer versus physical state.** DT=CD and TS=SC imply perfectly fair parity words at every depth (two lifts modulo one additional bit), but the output law is (μ+ν)/2, μ Haar and ν=S_*μ. Exactly (T^h)_*μ=2^(-h)μ+(1−2^(-h))ν. The physical total variation distance from Haar tends to 1/2 while every parity cylinder stays exactly balanced. An attracting marked section can be invisible to the fair observer.

**Boundary and past lenses.** [Finite L33 saturation and causal threshold](https://github.com/eliottcassidy2000/each-problem/commit/e96ca7aaa14563d6c9757c0560fa9331fd92a872) proves that bounded continuous integer offsets reduce to a finite table, and one-bit-per-step causality forces Haar invariance. [Projective first-digit gluing](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/direction-gluing-first-digit-projective-divisible-sets.md) and [Pell clock delayed lift](https://github.com/eliottcassidy2000/math/blob/8cbe801a47a75d4252a65e59696523b2e9b30c7c/research/collatz-pell-square-clock-prime-powers-and-delayed-lifts.md) distinguish a clean observer from a faithful state. [Moving-core readout precision](https://github.com/eliottcassidy2000/math/commit/6f196985853a9e0ad5efcee305caf9fa1edefd12) gives a different exact conditional-law collision; it does not supply a causal parity conjugacy for this construction.

**Next test.** Unbounded positive offsets can cause hidden-state attraction; can the offset have finite first moment, or be uniformly sublinear on positive integers? The simple upper section has a 1/L tail and cannot meet those requirements. Ordinary fixed-offset Collatz remains open.
