# Fixed priority scheduling as a minimum cycle mean

[Source proof and runnable span-six certificate](https://github.com/eliottcassidy2000/math/blob/ba1dea2eea9e9788ead4d6fe739d2b2656ffb08e/research/heraclitus_span_six_exact_optimum_compressed_priority_states_20261213.md).

For fair independent chord bits with shorter spans already processed, a fixed query order induces a walk in a finite graph. Its state remembers a total order on active starts and an insertion threshold for each expired start against its surviving neighbors. At span s=r+1 there are r!(r+1)! states; intersections of cut banks supply exact integer edge weights after scaling by a power of two.

The reverse map matters: put consecutive comparison windows together on a power of the path. Every clique is transitively oriented, and chordality makes a directed cycle impossible. A topological sort realizes every finite walk. Repeating a graph cycle, then sorting, need not produce a periodically repeating numeric priority list. Per-vertex cost in the bulk therefore equals the minimum cycle mean. An attaining cycle and a feasible integer potential certify it from opposite sides.

**What this keeps:** exact expected query cost for fixed priorities inside a span. **What it forgets:** what a bit-adaptive policy would learn during the span; nothing here determines the adaptive optimum. **Sharp check:** at span six the rate is 10065113011/(5·2^43).
