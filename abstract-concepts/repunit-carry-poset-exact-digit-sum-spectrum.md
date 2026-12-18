# Exact digit-sum support on periodic wheels is a carry poset

Fix base b≥2, L≥2, R≥1, and modulus q=b^L−1. Let the variable word have exactly RL positions (leading zeros allowed). Any fixed prefix or suffix outside those positions simply changes the target by an invertible affine map modulo q. Here the constraint is the **digit sum**; for binary words this already fixes the whole histogram.

**Theorem.** Write a for the canonical residue in [0,q−1] and wt(a) for the sum of its L digits. For a≠0, the exact attainable digit sums are
```
wt(a), wt(a)+(b−1), ..., wt(a)+(R−1)L(b−1).
```
For a=0 they are the endpoints 0 and RL(b−1) together with the multiples of b−1 in the interval [L(b−1),(R−1)L(b−1)]. In particular a binary histogram attains every residue iff its number of ones lies in [L,(R−1)L]. Two blocks have exactly one full-support histogram; three blocks have an entire width-L interval. Periodic wheel coverage is not a frequency claim, let alone a prime-weighted estimate.

## Construction

Write c_i for the column sum of the R digits at phase i. Digit sums are preserved when passing from the word to the c_i, and each independent choice 0≤c_i≤R(b−1) can be realized in its column. Merging b units at i and putting one at i+1 (cyclically) lowers total sum by b−1. Continue until each c_i is at most b−1. This proves the lower bounds; the final sum for a nonzero residue is wt(a), and a nonempty input with residue zero reduces to the all-(b−1) word, not the empty word. Complementing all digits proves the upper bounds. The all-zero and all-maximal words realize both zero-residue endpoints. The R=1 claim follows at once.

For R≥2 construct the column sums from cyclic carries:
```
c_i = a_i + b t_(i+1) − t_i,     indices taken modulo L
```
The weighted sum telescopes modulo q and the total digit sum is wt(a)+(b−1) sum_i t_i. Use t_i=t+e_i with e_i∈{0,1}, for each t=0,…,R−2. Interior choices have no restrictions. At t=0 a zero a_i forbids a fall in e (requires e_i≤e_(i+1)). At t=R−2 a maximal a_i forbids a rise (requires e_i≥e_(i+1)). These are all restrictions, including when both apply at R=2. When 0<a<q, this directed subgraph of a cycle is acyclic: a full coherently directed circuit would force all a_i to be 0 or all to be maximal. Thus each cardinality 0,…,L occurs by taking upper sets of a topological ordering. The carry bands touch and give every asserted sum.

For a=0 use the constant carry 1 when R=2; when R≥3 take t=1,…,R−2, with all e patterns legal. This gives the full interior zero-residue interval. An exhaustive replay tested 150,287 residue/sum entries for bases 2–5 and words of up to one million possible values (L=2–5 and R=1–5, subject to that limit).

## Same support, unequal masses

At binary R=2 and weight L, residue zero has 2^L words by using complementary blocks. Residue q−1 has exactly 2^(L−2): its canonical representative has one 0 and otherwise all 1. Since its digit sum is L−1, the carries have sum one. To see their uniqueness, any actual nonzero-residue representation has nonnegative integral cyclic carries: the recurrence is obtained by adding the two blocks, or explicitly a carry is (rotated column value − rotated canonical residue)/q, with both terms nonnegative and the canonical term less than q. Their sum forces one carry equal to 1. It must rise at the unique zero, leaving two fixed columns and L−2 free mixed columns. This gives a factor four between two reachable residues at a typical histogram, consistent with the [same-suffix complement obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/290920d6a17c483d9b9136aedc2b5b0e6c239bff/abstract-concepts/fixed-digit-histogram-mersenne-complement-obstruction-twin-carries.md). The [three-block central asymptotic](https://github.com/eliottcassidy2000/math/blob/fdcd18ba523eaf96c59b147b6d93878e8e44812d/research/hardy-littlewood-mersenne-three-blocks-central-mixing-quartic-bias.md) is for one marked residue, not a pointwise law at every residue.

For [the nine admissible starts of the span-65 Gilbreath wheel](https://github.com/eliottcassidy2000/math/blob/2a5113782edfa2fc00830d4f7ad107955237a256/research/weil-hardy-littlewood-fixed-histogram-periodic-wheel-cube-and-mass.md), the same fixed suffix may therefore use three 12-bit blocks with **any** upper weight 12 through 24. It still fixes all sixteen histograms after the offsets, because they modify only the suffix. It does not supply consecutive-prime realizations.

## Three historical checks and the next read

- [March metagraph spectra and Kirchhoff census](https://github.com/eliottcassidy2000/math/blob/89ecde6f4d85dbcb71f2d7d3a2db5a2caced949a/05-knowledge/results/merged_metagraph_deep_s20co.out): connectivity of a quotient does not make its fibers equally large. Here the exact support calculation does not know the factor-four multiplicity imbalance.
- [July braid-arrangement missing regions](https://github.com/eliottcassidy2000/math/blob/c397be932819171ef4af5516be9d2abcef76630a/07-reflections/the-missing-region-law-is-a-braid-arrangement-and-the-vandermonde-is-its-defining-polynomial-boxeph-S208.md): the local wall signs decide which chambers remain. Here maximal/zero digits orient the constraints, and only the constant-sign cycle obstructs a linear extension. The test is to retain boundary carries before forgetting the chamber.
- [November toothpick extension contacts](https://github.com/eliottcassidy2000/math/blob/9fef90553e5c648af46adb87480d226adc2f9b4b/05-knowledge/results/toothpick_grammar_creators_20261116/TOOTHPICK.md): an existence tree hides unequal numbers of incoming contacts. The analogue is to count all compatible carry cycles with column multiplicities, rather than counting how many targets have a single constructive path.

Next: use a weighted cyclic transfer matrix to keep individual histogram counts for b>2, or cap the columns after pinning actual digits. Neither extends to the actual-prime triangle deficit without a new prime estimate.
