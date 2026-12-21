# The spare 3-valuation can duplicate the 5-read, even with both clocks known

This extends [Gauss's 5–19 case](https://github.com/eliottcassidy2000/math/blob/e5e719af989bf8922780d156cc2177e1a4dd16b9/research/gauss-parallel-5-19-one-erasure-stopping-time-collision.md), where a spare 3-valuation repairs a lost 19-read. For isolated ordinary e=2 clocks at primes 5 and 1499 it does not. Moreover **four odd valuation addresses are necessary and sufficient for one-erasure recovery** in this example, even if both individual stopping rungs are supplied.

Let (x,y) be the two starting heights and let N denote terminal order with the fixed companion removed, using the [isolated terminal product formula](https://github.com/eliottcassidy2000/math/blob/1076d47bffdfb84655b7abbd21ef8e6cbccea6e9/research/littlewood-e2-parallel-order-decoder-triangular-cross-talk.md). Both clock primes satisfy the odd-character isolation condition: 5 does not divide 1498 and 1499 does not divide 4. As in the isolated construction choose disjoint perfect-core types. The integer 1499 is prime by trial division through 37. Its two neighbors are 1498=2·7·107 and 1500=2²·3·5³. Taking valuations of the reduced product gives exactly
```
v₃(N)=x+y,      v₅(N)=3(x+y),
v₇(N)=2y,      v₁₀₇(N)=2y,      v₁₄₉₉(N)=3y,
v₂(N)=6x+5y−s₂(x)−s₂(y),
```
and every other odd valuation is zero. Here s₂ counts binary ones.

The two odd row directions are (1,1) and (0,1). To tolerate erasing any one channel a fixed bank needs at least two from each direction; four suffice, say 3, 5, 7, 1499. Supplying both clock times does not reduce this lower bound: if a direction is absent, put both heights at interior points of arbitrarily long fixed-time plateaus, and change along a nonzero integer vector in the kernel of the available rows, small enough to stay in both plateaus. Three adaptive attempts suffice: start with one representative from each of the directions and, if either is erased, ask its spare representative. Two attempts cannot suffice after an erasure by the plateau argument. Consequently the sharp budgets are four fixed probes, three adaptive attempts.

Even the Sylow 2-order together with both individual times does not replace the missing y-direction. For r≥2 and s≥3 compare
```
(x,y)=(2^r+1,2^s+1),     (x',y')=(2^r,2^s+2).
```
The sum x+y is unchanged. The linear part of the 2-read falls by one while the binary popcount sum also falls by one. Both individual stopping clocks are unchanged: at 2^t the record value of n+v₂(n) is 2^t+t, and neither of the next two positions beats that record for t≥3 (for r=2 only the next position is used). Thus any one of 7, 107, 1499, but not 3, repairs the lost independent direction here.

Archive comparisons: [tournament Rule-90 switch](https://github.com/eliottcassidy2000/math/blob/1f8974d364ec6b613dd4fe65cae2d104edcc4e3b/research/k4-hamilton-xor-and-rule90-sierpinski-overlap.md) distinguishes two different readings of the same switch; [Petersen five-address charts](https://github.com/eliottcassidy2000/math/blob/df98aab1f6a3de15b39a1ec52af3d384a18daeb6/research/petersen-five-tetrahedral-charts-odd-graph-three-five.md) separates multiple addresses from independent local data; [one erased terminal composition factor](https://github.com/eliottcassidy2000/math/blob/b80bfdbded9aeae61a904fd66523fd6acc42178f/research/hardy-split-ternary-terminal-one-erasure-sharp-decoder.md) supplies the contrasting case where one parity bit repairs the unique lost comparison. These are structural analogies, not clock couplings.
