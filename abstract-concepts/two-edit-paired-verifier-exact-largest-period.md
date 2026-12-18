# Exact largest period of paired two-edit verifiers

For P≥32 probes, paired two-edit repeatable banks with a positive exact level have a largest least eventual period given by
```
P odd:     floor((P−2)^2/4)−1.
P = 0 mod 4: (P−2)^2/4−2.
P = 2 mod 4: (P−2)^2/4−5.
```
Every maximizer, after removing redundant comparisons, has two surviving equality components with opposite coprime imbalances and one minority probe each. This sharpens the [leading quadratic ceiling](two-edit-singleton-period-sharp-quadratic-ceiling.md); it does not assert the same finite formula for directed unpaired comparisons or for the onset.

Use [Gauss's equality-component quotient](https://github.com/eliottcassidy2000/math/blob/2c2713fe9ef8b3ca502a5ec2caad7b782a731ba2/research/singleton-verifiers-two-edits-tractable-quartic-onset.md). In a minimal nonzero balanced piece, write A≥B for the two extreme opposite imbalance magnitudes (exchange shores if necessary), C for the sum of common offsets of the distinct components used, and p0=A+B+2C. The leading bound's alternating partial sums give level ≤AB+AC ≤(p0−C)^2/4. If B=1, this instead gives A(1+C)≤(P+1)^2/8. A piece containing a zero imbalance is just one balanced component, of level ≤P/2.

If A,B≥2, both extreme components need a minority probe: a connected equality component with more than one probe necessarily spans both shores, since each equality joins opposite shores. Thus C≥2. If C≥3, or C=2 but p0≤P−1, every such piece has level ≤(P−3)^2/4. For P≥32, all the bounds in this paragraph and the previous one are strictly below floor((P−2)^2/4)−5. Since the least period divides each positive exact level, a bank reaching even that threshold can have none of these pieces. Pick any minimal balanced piece. It must have C=2 and p0=P, so its two extreme components use all probes and have exactly one minority probe each: any further component or unused probe would make p0<P, and any additional minority probe would make C>2.

For component counts (A+1,1) and (1,B+1), the exact-level monoid has single generator (AB+A+B)/gcd(A,B). At the candidate scale a gcd at least two is impossible, since then this is ≤(P−2)^2/8. It remains to choose coprime A,B with A+B=P−4 as close as possible. If P is odd, consecutive choices maximize the product. For even P write A=m−j, B=m+j, m=(P−4)/2. When m is even, j=1 gives gcd 1; when m is odd, j=1 has gcd 2 but j=2 gives gcd 1. The choice j=0 has gcd m in either case. Substitution gives the three displayed values. Bipartite spanning-tree comparisons on the two components attain them with linearly many supports.

Archive parallels: [marked tournament torsion](marked-tournament-torsion-addition-chain-vertex-budget.md) shows how relaxing comparison arity changes the scale; [binary Smith factors](binary-path-count-to-cyclic-smith-factor.md) isolate the modulus from support rank; [Ferrers carry components](ferrers-carry-exchange-induced-smith-loss.md) keep the integral information hidden by a pooled count.
