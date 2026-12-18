# One projective orbit of six-mark forest-proxy maximizers

The [exact maximization and census](https://github.com/eliottcassidy2000/math/blob/a5063f3b37220d3d552ea8aa238b9358741b49d2/research/split-witt-six-mark-global-forest-proxy-maximum.md) gives sixty maximizing normalized triples with ∞, 0, 1 fixed and the other three coordinates unordered. Those sixty triples are all charts of **one** unlabelled rational configuration:
```
S = {∞,0,1,1/2,2,4/5}.
```
No new global maximization of the Haar integral is asserted.

## Stabilizer and orbit

The nonidentity projective symmetry is
```
J(x) = (4x−2)/(5x−4).
```
It swaps (∞,4/5), (0,1/2), and (1,2). The trace-zero matrix squares to 6I, hence defines an involution. To see that it is the whole stabilizer, the reduced tree at p=5 has exactly one internal edge, the split with two-name side {∞,4/5}: these two are congruent at depth one as projective residues and no other pair is congruent. The named reduced tree is projectively invariant. Any stabilizer preserving the bank must therefore preserve this two-name set. An element fixing both is affine because it fixes ∞. If its real slope is positive, it preserves the order of the finite marks and fixes them individually. If negative, it swaps the least and greatest finite marks, 0 and 2, so is x↦2−x; this does not fix 4/5. If an element swaps the distinguished pair, compose it with J to reduce to the fixed-pair case. Thus Aut(S) has order two.

Choosing three *ordered* members as the preimages of ∞,0,1 gives 6·5·4=120 charts. Two charts give the same normalized unordered set iff their ordered triples are related by an automorphism. The action on ordered triples is free, so there are sixty distinct normalized sets, all retaining the invariant maximum. By the independently replayed census these exhaust the list. An additional exact check directly normalized all 120 ordered choices using the bracket formula
```
x ↦ [x b][c a] / ([x a][c b]).
```
It gave sixty distinct primitive-pair sets and precisely two stabilizer elements. If ordering *all six* labels instead, the number of labelled projective configurations is 6!/2=360.

## The marked involution

In the coordinate z=5x−4 the symmetry is z↦6/z, pairing 0 with ∞, 1 with 6, and −4 with −3/2. Its fixed points require √6; none is rational. At a good odd prime p not dividing 6 there are two fixed points in the residue projective line exactly when 6 is a square modulo p. This character concerns the automorphism, not the Euler proxy or the existence of a global shtuka.

Three archive lenses: [the horned-sphere tournament filtration](https://github.com/eliottcassidy2000/math/blob/b00d6e04f77ae45b3a2cbff7639cb98a222c4e0e/research/hadamard_horned_sphere_metagraph_20261213.md) shows why a single coarse fiber does not itself establish one orbit; [the Paley–Golay group replay](https://github.com/eliottcassidy2000/math/blob/b00d6e04f77ae45b3a2cbff7639cb98a222c4e0e/04-computation/experiments/m24_paley_golay_eta_20261018.py) suggests recording the actual permutation cycle type rather than its order alone; [the pinned Apéry audit](https://github.com/eliottcassidy2000/math/blob/b00d6e04f77ae45b3a2cbff7639cb98a222c4e0e/.scratch/padic_repo_audit_20260825/REPORT.md) supplies the calibration distinction between exact computation, the claimed theorem it feeds, and conclusions outside its scope.
