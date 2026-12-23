# Exact pin compatibility on signed OR cycles

This refines the receiver step for the balanced mismatch circuits in the restricted triangle-free incidence-13 selector problem. It does not show that the physical host always supplies the necessary receivers.

An OR edge forbids just one equal pair (f,f), f=0 or 1. For a path with L edges numbered from its pinned entrance, let the two end bits be b,c. Then the pins extend if and only if either
1. c=b XOR (L mod 2), or
2. some edge i, indexed from zero, has f_i different from b XOR (i mod 2).

For (1) alternate. For (2) alternate except at the first eligible edge, where the bit is repeated; subsequent bits alternate, so the end has the desired opposite parity. Conversely, if every edge forbids the expected alternating entrance value, knowing the entrance forces the alternating successor at every step. This necessity does not assume the coloring has only one repeat.

## Consequences for a cycle

Split at every pinned vertex and apply the test to the gaps. The tests are independent once pin bits are fixed. With just one pin, even cycles accept either bit. Odd cycles also accept either bit at all vertices except in one case: the forbidden colors alternate all around except for exactly one vertex whose two incident edges forbid the same color f. That vertex rejects bit f and accepts 1−f. Proof: a failing closed gap is exactly an alternating edge list starting and ending at the pinned vertex; odd length means the first and last forbidden bits must coincide, and every other neighboring edge pair differs.

For at least two named pins, a cycle accepts every assignment to those pins exactly when the forbidden-color sequence in *each* inter-pin gap is not alternating. If a gap is alternating it forbids one pair of its two boundary bits, while a nonalternating gap accepts all four. Thus a receiver allocation can use good vertices on odd OR components, and can allocate multiple ports on one component once their named gaps pass the nonalternation test. This is sufficient independently of the frozen B signs; the exact test also allows favorable frozen signs on otherwise nonuniversal port sets.

Exhaustive cross-check: 335,632 cases, all 3–7 vertex simple cycles, every forbidden-color vector and every nonempty ternary pin vector (free, pinned 0, pinned 1). Direct truth tables agree with the gap rule. Repeated vertices, loops and physical host realization require separate care.

The proof splices the guarded frozen-rail repair, the three-bit tetrahedral defect's marked location, and the cyclic four-port fan's separation of parity from phase. Unlike a component-count budget, the gap criterion records the positions of the fixed ports.
