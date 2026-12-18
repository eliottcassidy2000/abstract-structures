# Two hard points cost an exact affine-grid allocation

The [Fano one-hard-point law](https://github.com/eliottcassidy2000/abstract-structures/blob/81ec6282c8e581d87ca8d4e2aba17e026888d06a/concepts/exact-vs-noisy-traces/fano-one-harder-corner-multicover.md) and [one-point staircase in every plane](https://github.com/eliottcassidy2000/math/blob/6f46f9124a797bfb1a450bf52862993979fbec07/research/projective-plane-line-multicover-uniform-and-one-hard-point.md) price a single difficult label. For two hard points the useful geometry is the affine grid off their common line.

Take any finite projective plane of order q with two distinguished points P,Q, and allow repeated line tests. Their demands are h_P,h_Q≥b≥1; all other points demand b. For each integer 0≤a≤b put
```
T(a)=max(h_P+q(b−a), h_Q+qa),
w(a)=max(h_P−qa,h_Q−q(b−a)).
```
Every bank needs at least min_a T(a) lines. Equality holds if a minimizing split has w(a)≥b, in particular if max(h_P,h_Q)≥b+qb. In the equal-hard-demand case h_P=h_Q=h, this gives the exact answer
```
h + q ceil(b/2),     whenever h≥ b+q floor(b/2).
```
The term for odd b pays for an entire integer imbalance of a pencil, not just rounding the aggregate q b/2. The construction also starts with a minimum ordinary cover (a pencil), so the [clean-prefix penalty](https://github.com/eliottcassidy2000/abstract-structures/blob/f6ac22a21f0a2c0810bd7c7e0cadfe6d52b7db9b/abstract-concepts/marked-chart-clean-latency-multicover-frontier.md) vanishes in this regime.

## Lower bound, including arbitrary transversal lines

Let L=PQ. Record multiplicity w on L; x tests on the other P-lines; y on the other Q-lines; z on lines in neither pencil. The q-by-q array of points off L has P-rows and Q-columns. Choose a P-row whose line multiplicity is at most floor(x/q). Its q points need q b total hits. Each Q-test and each transversal test contributes exactly once on that row outside L. Thus
```
q floor(x/q)+y+z ≥ qb,
x+z+q floor(y/q) ≥ qb.
```
In particular, writing X=x+z and Y=y+z, the first inequality implies floor(X/q)+floor(Y/q)≥b: replace x by X and take the floor of the normalized inequality. Meanwhile the hard demands imply w+x≥h_P and w+y≥h_Q. Consequently the total is at least max(h_P+Y,h_Q+X). Since floor(X/q)+floor(Y/q)≥b, choose a between 0 and b with a≤floor(X/q), b−a≤floor(Y/q). Substituting proves the claimed lower bound. No assumptions about transversals being regularly distributed were made.

## Sharp pencil construction

Take a copies of the q nonshared P-lines, b−a copies of the q nonshared Q-lines, and w(a) copies of L. Every off-L point receives exactly b incidents, the other infinity points get w(a)≥b, and both hard demands are met. This costs qb+w(a)=T(a). Because b is positive, at least one pencil has all nonshared lines present, and L is present; put that full pencil first. No q lines can cover all q²+q+1 points, so this prefix is optimal.

For instance, at order 3 and ordinary demand 5, equal hard demand 11 costs 20 tests. The aggregate half-cost would suggest only eight extra tests beyond h, but nine are necessary. This is a restricted incidence-bank theorem, not a claim about prime-edge regeneration.
